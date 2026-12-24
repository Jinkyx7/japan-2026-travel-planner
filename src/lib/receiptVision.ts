import { requireSupabase } from "../services/supabase";
import type { ReceiptFields } from "./receipt";

// Decode and re-encode to strip EXIF and bound network payload; keep fine print legible.
async function prepareImage(file: File, signal: AbortSignal) {
  const url = URL.createObjectURL(file);
  try {
    const photo = new Image();
    photo.src = url;
    await photo.decode();
    signal.throwIfAborted();
    const scale = Math.min(
      1,
      2000 / Math.max(photo.naturalWidth, photo.naturalHeight),
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(photo.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(photo.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("decode");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(photo, 0, 0, canvas.width, canvas.height);
    let data = canvas.toDataURL("image/jpeg", 0.88);
    if (data.length > 2_000_000) data = canvas.toDataURL("image/jpeg", 0.72);
    if (data.length > 2_000_000 || !data.startsWith("data:image/jpeg;base64,"))
      throw new Error("image");
    return data;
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
  if (error || !session) throw new Error("cloud");
  const image = await prepareImage(file, signal);
  signal.throwIfAborted();
  const response = await fetch("/api/receipt", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({ image }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(28_000)]),
  });
  if (!response.ok) throw new Error("cloud");
  const { fields } = await response.json();
  if (!fields || typeof fields !== "object") throw new Error("cloud");
  return fields;
}
