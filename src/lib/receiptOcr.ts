// The worker is initialized only after an image is selected. OCR runs in a
// browser worker; receipt images and recognised text never leave the device.
import { createWorker, OEM, PSM, type Worker } from "tesseract.js";
import workerPath from "tesseract.js/dist/worker.min.js?url";
import { parseReceipt, type ReceiptLanguage } from "./receipt";

const localModels = new Set(["jpn", "eng", "chi_sim", "chi_tra"]);

// Keep exactly one recently used OCR worker in page memory, so consecutive
// receipts don't repeatedly initialize the same language models. Only public
// traineddata files are cached persistently; no receipt image or text is saved.
type WorkerCallbacks = {
  progress?: (progress: number | null) => void;
  error?: () => void;
};
type WorkerHandle = {
  worker: Worker;
  language: ReceiptLanguage;
  callbacks: WorkerCallbacks;
};
let idle:
  { handle: WorkerHandle; timer: ReturnType<typeof setTimeout> } | undefined;
function disposeIdle() {
  if (!idle) return;
  const { handle, timer } = idle;
  idle = undefined;
  clearTimeout(timer);
  void handle.worker.terminate().catch(() => {});
}
function takeIdle(language: ReceiptLanguage) {
  if (!idle) return undefined;
  if (idle.handle.language !== language) {
    disposeIdle();
    return undefined;
  }
  const { handle, timer } = idle;
  clearTimeout(timer);
  idle = undefined;
  return handle;
}
function release(handle: WorkerHandle) {
  disposeIdle();
  handle.callbacks.progress = undefined;
  handle.callbacks.error = () => {
    if (idle?.handle === handle) disposeIdle();
  };
  idle = { handle, timer: setTimeout(disposeIdle, 45000) };
}
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", disposeIdle);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") disposeIdle();
  });
}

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
  let handle: WorkerHandle | undefined;
  let succeeded = false;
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
      handle = takeIdle(language);
      const callbacks = handle?.callbacks ?? {};
      callbacks.error = interrupt;
      callbacks.progress = (p) => {
        if (!controller.signal.aborted) onProgress(p);
      };
      if (handle) {
        worker = handle.worker;
      } else {
        worker = await createWorker(language, OEM.LSTM_ONLY, {
          workerPath,
          // Directory rather than a fixed core file lets Tesseract auto-select SIMD.
          corePath: new URL("/assets/ocr/core-6.1.2/", location.href).href,
          workerBlobURL: false,
          // Tesseract stores only public language models in IndexedDB. A storage
          // failure falls back to fetching from the model URL.
          cacheMethod: "write",
          cachePath: "receipt-best-int-v1",
          ...(useLocal
            ? { langPath: new URL("/assets/ocr/", location.href).href }
            : {}),
          errorHandler: () => callbacks.error?.(),
          logger: (message) => {
            if (message.status === "recognizing text")
              callbacks.progress?.(Math.round(message.progress * 100));
          },
        });
        handle = { worker, language, callbacks };
      }
      if (controller.signal.aborted) {
        stop();
        check();
      }
      stage = "recognition";
      // Automatic page segmentation handles screenshots with maps, large total
      // cards and multiple sections. Fall back to receipt-style single block
      // only when key fields weren't recovered.
      async function pass(mode: PSM, rotateAuto: boolean) {
        await worker!.setParameters({
          tessedit_pageseg_mode: mode,
          preserve_interword_spaces: "1",
        });
        const { data } = await worker!.recognize(canvas, { rotateAuto });
        check();
        return { text: data.text, confidence: data.confidence };
      }
      // PNG screenshots are already upright. Avoid the extra image/angle pass.
      // If the result is incomplete, the fallback still includes auto rotation.
      const first = await pass(PSM.AUTO, file.type !== "image/png");
      const fields = parseReceipt(first.text, language);
      if (
        fields.amount &&
        fields.description &&
        fields.date &&
        first.confidence >= 65
      )
        return first;
      const second = await pass(PSM.SINGLE_BLOCK, true);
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
    const result = await Promise.race([task(), interrupted]);
    succeeded = true;
    return result;
  } catch {
    throw new ReceiptOcrError(timedOut ? "timeout" : stage);
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", interrupt);
    controller.signal.removeEventListener("abort", stop);
    if (
      succeeded &&
      handle &&
      !controller.signal.aborted &&
      document.visibilityState === "visible"
    )
      release(handle);
    else stop();
  }
}
