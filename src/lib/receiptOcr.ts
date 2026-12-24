// The worker is initialized only after an image is selected. OCR runs in a
// browser worker; receipt images and recognised text never leave the device.
import { createWorker, OEM, PSM, type Worker } from "tesseract.js";
import workerPath from "tesseract.js/dist/worker.min.js?url";
import corePath from "tesseract.js-core/tesseract-core-lstm.wasm.js?url";
import { parseReceipt, type ReceiptLanguage } from "./receipt";

const localModels = new Set(["jpn", "eng", "chi_sim", "chi_tra"]);

async function prepareImage(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("The image could not be decoded."));
      img.src = url;
    });
    if (!img.naturalWidth || !img.naturalHeight)
      throw new Error("Empty image.");
    const scale = Math.min(
      1,
      2000 / img.naturalWidth,
      3600 / img.naturalHeight,
      Math.sqrt(5e6 / (img.naturalWidth * img.naturalHeight)),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare photo.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export class ReceiptOcrError extends Error {
  constructor(public kind: "decode" | "startup" | "timeout" | "recognition") {
    super(kind);
  }
}
export async function recogniseReceipt(
  file: File,
  language: ReceiptLanguage,
  signal: AbortSignal,
  onProgress: (progress: number | null) => void,
) {
  let worker: Worker | undefined;
  let stage: "decode" | "startup" | "recognition" = "decode";
  let timedOut = false;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const controller = new AbortController();
  const interrupt = () => controller.abort();
  if (signal.aborted) interrupt();
  signal.addEventListener("abort", interrupt, { once: true });
  timeout = setTimeout(() => {
    timedOut = true;
    interrupt();
  }, 120_000);
  const stop = () => {
    void worker?.terminate().catch(() => {});
  };
  controller.signal.addEventListener("abort", stop, { once: true });
  const check = () => {
    if (controller.signal.aborted)
      throw new Error("Receipt recognition interrupted.");
  };
  const interrupted = new Promise<never>((_, reject) => {
    controller.signal.addEventListener(
      "abort",
      () => reject(new Error("Receipt recognition interrupted.")),
      { once: true },
    );
  });
  try {
    check();
    // Japanese, English and both Chinese models are bundled. Additional languages
    // download public model bytes, never the private image or OCR result.
    const task = async () => {
      const canvas = await prepareImage(file);
      check();
      // The main languages are served from this website. Other languages
      // retrieve public model files from Tesseract's CDN. No picture is uploaded.
      const useLocal = language
        .split("+")
        .every((code) => localModels.has(code));
      stage = "startup";
      worker = await createWorker(language, OEM.LSTM_ONLY, {
        workerPath,
        corePath,
        workerBlobURL: false,
        cacheMethod: "none",
        ...(useLocal
          ? { langPath: new URL("/assets/ocr/", location.href).href }
          : {}),
        errorHandler: () => controller.abort(),
        logger: (message) => {
          if (
            !controller.signal.aborted &&
            message.status === "recognizing text"
          )
            onProgress(Math.round(message.progress * 100));
        },
      });
      if (controller.signal.aborted) {
        stop();
        check();
      }
      stage = "recognition";
      // Automatic page segmentation handles screenshots with maps, large total
      // cards and multiple sections. Fall back to receipt-style single block
      // only when key fields weren't recovered.
      async function pass(mode: PSM) {
        await worker!.setParameters({
          tessedit_pageseg_mode: mode,
          preserve_interword_spaces: "1",
        });
        const { data } = await worker!.recognize(canvas, { rotateAuto: true });
        check();
        return { text: data.text, confidence: data.confidence };
      }
      const first = await pass(PSM.AUTO);
      const fields = parseReceipt(first.text, language);
      if (
        fields.amount &&
        fields.description &&
        fields.date &&
        first.confidence >= 65
      )
        return first;
      const second = await pass(PSM.SINGLE_BLOCK);
      const alternative = parseReceipt(second.text, language);
      // Don't replace a confidently parsed total with a contradictory number.
      if (
        fields.amount &&
        alternative.amount &&
        fields.amount !== alternative.amount
      )
        return first;
      const score = (f: ReturnType<typeof parseReceipt>, confidence: number) =>
        (f.amount ? 5 : 0) +
        (f.description ? 2 : 0) +
        (f.date ? 2 : 0) +
        confidence / 100;
      return score(alternative, second.confidence) >
        score(fields, first.confidence)
        ? second
        : first;
    };
    return await Promise.race([task(), interrupted]);
  } catch {
    throw new ReceiptOcrError(timedOut ? "timeout" : stage);
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", interrupt);
    controller.signal.removeEventListener("abort", stop);
    stop();
  }
}
