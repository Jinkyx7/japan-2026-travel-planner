// This module is only imported when a person selects a photo. OCR runs in a
// browser worker; receipt images and recognised text never leave the device.
import { createWorker, OEM, PSM, type Worker } from "tesseract.js";
import workerPath from "tesseract.js/dist/worker.min.js?url";
import corePath from "tesseract.js-core/tesseract-core-lstm.wasm.js?url";
import type { ReceiptLanguage } from "./receipt";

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

export async function recogniseReceipt(
  file: File,
  language: ReceiptLanguage,
  signal: AbortSignal,
  onProgress: (progress: number | null) => void,
) {
  let worker: Worker | undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const controller = new AbortController();
  const interrupt = () => controller.abort();
  if (signal.aborted) interrupt();
  signal.addEventListener("abort", interrupt, { once: true });
  timeout = setTimeout(interrupt, 120_000);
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
      await worker.setParameters({
        tessedit_pageseg_mode: PSM.SINGLE_BLOCK,
        preserve_interword_spaces: "1",
      });
      const { data } = await worker.recognize(canvas, { rotateAuto: true });
      check();
      return { text: data.text, confidence: data.confidence };
    };
    return await Promise.race([task(), interrupted]);
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", interrupt);
    controller.signal.removeEventListener("abort", stop);
    stop();
  }
}
