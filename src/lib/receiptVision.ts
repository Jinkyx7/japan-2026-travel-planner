import { requireSupabase } from "../services/supabase";
import type { ReceiptFields } from "./receipt";

export type ReceiptScanFailure = "cloud" | "auth" | "network" | "timeout" | "limit" | "image" | "provider_busy" | "provider_response" | "refund" | "unpaid" | "failed_payment" | "not_purchase" | "unreadable" | "uncertain_payment";

export class ReceiptScanError extends Error {
  constructor(readonly code: ReceiptScanFailure) {
    super(code);
    this.name = "ReceiptScanError";
  }
}

function checkAbort(signal: AbortSignal) {
  if (signal.aborted) throw new DOMException("Scan cancelled", "AbortError");
}

// Use the image load event rather than newer HTMLImageElement.decode APIs.
function loadPhoto(url: string, signal: AbortSignal) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const photo = new Image();
    const finish = (error?: Error) => {
      signal.removeEventListener("abort", cancel);
      photo.onload = photo.onerror = null;
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(photo);
    };
    const cancel = () => finish(new DOMException("Scan cancelled", "AbortError"));
    const timer = setTimeout(() => finish(new ReceiptScanError("image")), 10_000);
    photo.onload = () => finish();
    photo.onerror = () => finish(new ReceiptScanError("image"));
    signal.addEventListener("abort", cancel, { once: true });
    if (signal.aborted) cancel();
    else photo.src = url;
  });
}

// Decode and re-encode to strip EXIF and bound network payload; keep fine print legible.
async function prepareImage(file: File, signal: AbortSignal) {
  const url = URL.createObjectURL(file);
  try {
    const photo = await loadPhoto(url, signal);
    checkAbort(signal);
    if (!photo.naturalWidth || !photo.naturalHeight)
      throw new ReceiptScanError("image");
    const scale = Math.min(
      1,
      2000 / Math.max(photo.naturalWidth, photo.naturalHeight),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(photo.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(photo.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new ReceiptScanError("image");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(photo, 0, 0, canvas.width, canvas.height);
    let data = canvas.toDataURL("image/jpeg", 0.88);
    if (data.length > 2_000_000) data = canvas.toDataURL("image/jpeg", 0.72);
    if (data.length > 2_000_000 || !data.startsWith("data:image/jpeg;base64,"))
      throw new ReceiptScanError("image");
    return data;
  } catch (error) {
    checkAbort(signal);
    if (error instanceof ReceiptScanError) throw error;
    throw new ReceiptScanError("image");
  } finally {
    URL.revokeObjectURL(url);
  }
}
export async function recogniseWithVision(
  file: File,
  signal: AbortSignal,
): Promise<ReceiptFields> {
  const {
    data: { session },
    error,
  } = await requireSupabase().auth.getSession();
  if (error || !session) throw new ReceiptScanError("auth");
  const image = await prepareImage(file, signal);
  checkAbort(signal);

  // AbortSignal.any/timeout/throwIfAborted are absent in older mobile Edge/WebViews.
  // A plain AbortController provides the same cancellation and timeout semantics.
  const requestController = new AbortController();
  const cancel = () => requestController.abort();
  let timedOut = false;
  signal.addEventListener("abort", cancel, { once: true });
  if (signal.aborted) cancel();
  const timer = setTimeout(() => {
    timedOut = true;
    requestController.abort();
  }, 28_000);
  try {
    const response = await fetch("/api/receipt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ image }),
      signal: requestController.signal,
    });
    if (!response.ok) {
      if (response.status === 401 || response.status === 403)
        throw new ReceiptScanError("auth");
      if (response.status === 429) throw new ReceiptScanError("limit");
      if (response.status === 400 || response.status === 413)
        throw new ReceiptScanError("image");
      const { error: reason } = await response.json().catch(() => ({}));
      if (reason === "timeout" || reason === "provider_busy" || reason === "provider_response")
        throw new ReceiptScanError(reason);
      throw new ReceiptScanError("cloud");
    }
    const { fields, issue } = await response.json();
    if (issue === "refund" || issue === "unpaid" || issue === "failed_payment" ||
        issue === "not_purchase" || issue === "unreadable" || issue === "uncertain_payment")
      throw new ReceiptScanError(issue);
    if (!fields || typeof fields !== "object")
      throw new ReceiptScanError("cloud");
    return fields;
  } catch (err) {
    checkAbort(signal);
    if (timedOut) throw new ReceiptScanError("timeout");
    if (err instanceof ReceiptScanError) throw err;
    throw new ReceiptScanError("network");
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", cancel);
  }
}
