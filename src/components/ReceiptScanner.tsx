import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Camera, Check, LoaderCircle } from "lucide-react";
import { useApp } from "./AppContext";
import { recogniseWithVision, ReceiptScanError, type ReceiptScanFailure } from "../lib/receiptVision";
import type { ReceiptFields } from "../lib/receipt";

export function ReceiptScanner({
  onResult,
  onScanning,
  disabled,
}: {
  onResult: (fields: ReceiptFields) => void;
  onScanning: (scanning: boolean) => void;
  disabled: boolean;
}) {
  const { t } = useApp();
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const scan = useRef<AbortController | undefined>(undefined);
  const source = useRef<File | undefined>(undefined);
  const preview = useRef<string | undefined>(undefined);
  const [photo, setPhoto] = useState("");
  const [phase, setPhase] = useState<"idle" | "scanning" | "done" | "error">(
    "idle",
  );
  const [notice, setNotice] = useState<
    ReceiptScanFailure | "partial" | "currency" | "pending" | "failed" | ""
  >("");
  useEffect(
    () => () => {
      scan.current?.abort();
      if (preview.current) URL.revokeObjectURL(preview.current);
    },
    [],
  );

  useEffect(() => {
    // File-input cancel bubbles in browsers that implement the picker cancel
    // event. It is not a request to dismiss the enclosing expense dialog.
    const inputs = [camera.current, gallery.current];
    const ignorePickerCancel = (event: Event) => event.stopPropagation();
    inputs.forEach((input) => input?.addEventListener("cancel", ignorePickerCancel));
    return () => inputs.forEach((input) =>
      input?.removeEventListener("cancel", ignorePickerCancel),
    );
  }, []);

  async function read(file: File) {
    scan.current?.abort();
    const controller = new AbortController();
    scan.current = controller;
    source.current = file;
    if (preview.current) URL.revokeObjectURL(preview.current);
    preview.current = URL.createObjectURL(file);
    setPhoto(preview.current);
    setNotice("");
    onScanning(true);
    if (
      file.size > 25 * 1024 * 1024 ||
      (file.type && !file.type.startsWith("image/"))
    ) {
      setPhase("error");
      setNotice("image");
      onScanning(false);
      return;
    }
    setPhase("scanning");
    try {
      if (controller.signal.aborted) return;
      const fields = await recogniseWithVision(file, controller.signal);
      if (controller.signal.aborted) return;
      if (!fields.description && !fields.amount && !fields.date) {
        setPhase("error");
        setNotice("failed");
      } else {
        onResult(fields);
        setPhase("done");
        setNotice(
          fields.currencyWarning
            ? "currency"
            : !fields.amount || !fields.description || !fields.date
              ? "partial"
              : fields.pendingPayment
                ? "pending"
                : "",
        );
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setPhase("error");
        setNotice(error instanceof ReceiptScanError ? error.code : "cloud");
      }
    } finally {
      if (scan.current === controller && !controller.signal.aborted)
        onScanning(false);
    }
  }
  function select(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) void read(file);
  }
  const busy = phase === "scanning";
  const errorText =
    notice === "cloud"
      ? t("AI scan unavailable. Try again.", "AI 识别暂时不可用，请重试。")
      : notice === "provider_busy"
        ? t("AI service is busy. Try again shortly.", "AI 服务繁忙，请稍后重试。")
      : notice === "provider_response"
        ? t("AI returned an incomplete result. Scan again.", "AI 返回的信息不完整，请重新识别。")
      : notice === "refund"
        ? t("This appears to be a refund or reversal, not a new expense.", "这是一笔退款或撤销交易，不是新支出。")
      : notice === "unpaid"
        ? t("This appears to be an unpaid request or invoice.", "这是一笔尚未支付的账单或付款请求。")
      : notice === "failed_payment"
        ? t("This payment appears to have failed or been cancelled.", "该笔付款失败或已取消。")
      : notice === "not_purchase"
        ? t("No valid purchase found in this image.", "图片没有显示有效的消费交易。")
      : notice === "uncertain_payment"
        ? t("Couldn't confirm the payment status. Check the transaction details.", "无法确认付款状态，请核对交易详情。")
      : notice === "unreadable"
        ? t("Couldn't read purchase details. Use a clear, complete screenshot.", "无法读取消费信息，请使用清晰完整的截图。")
      : notice === "auth"
        ? t("Sign in again before scanning.", "登录状态已失效，请重新登录后识别。")
      : notice === "network"
        ? t("Upload failed. Check your connection and retry.", "图片上传失败，请检查网络后重试。")
      : notice === "timeout"
        ? t("AI scan timed out. Try again.", "AI 识别超时，请重试。")
      : notice === "limit"
        ? t("Scan limit reached. Try again later.", "识别次数已达上限，请稍后重试。")
      : notice === "currency"
        ? t(
            "Check the amount and currency.",
            "币种不明或暂不支持，请核对金额与币种。",
          )
        : notice === "pending"
          ? t("Payment pending. Check the original purchase amount before saving.", "付款待入账，请核对原币金额后保存。")
        : notice === "partial"
          ? t("Complete the missing fields.", "请补全未识别的信息。")
          : notice === "image"
            ? t("Choose a readable photo under 25 MB.", "照片无法读取，请换一张小于25MB的图片。")
            : notice === "failed"
              ? t(
                  "Couldn't read this image. Try another photo.",
                  "图片中未读取到商家、金额或日期，请更换清晰完整的截图。",
                )
              : "";
  return (
    <div className="receipt-scanner">
      <input
        ref={camera}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={select}
        aria-label={t("Take receipt photo", "拍摄小票照片")}
      />
      <input
        ref={gallery}
        type="file"
        accept="image/*"
        hidden
        onChange={select}
        aria-label={t("Choose receipt image", "从相册选择小票")}
      />
      <div className={`receipt-toolbar${phase !== "idle" ? " receipt-toolbar-preview" : ""}`}>
        {phase === "idle" ? (
          <button
            className="receipt-camera"
            type="button"
            onClick={() => camera.current?.click()}
            disabled={disabled}
            title={t(
              "Images are sent for AI recognition",
              "图片将上传至 AI 服务识别",
            )}
          >
            <Camera size={20} strokeWidth={1.6} aria-hidden />
            <span>
              <strong>{t("AI receipt scan", "AI 拍小票")}</strong>
            </span>
          </button>
        ) : (
          <div className="receipt-status" role="status" aria-live="polite">
            {photo && (
              <img
                className="receipt-thumbnail"
                src={photo}
                alt={t("Receipt preview", "小票预览")}
              />
            )}
            <span>
              <strong>
                {busy ? (
                  <>
                    <LoaderCircle
                      className="receipt-spin"
                      size={15}
                      aria-hidden
                    />
                    {t("Reading image…", "AI 识别中…")}
                  </>
                ) : phase === "done" ? (
                  <>
                    <Check size={15} aria-hidden />
                    {notice && notice !== "pending"
                      ? t("Partially filled", "已填写部分信息")
                      : t("Auto-filled", "已自动填写")}
                  </>
                ) : (
                  t("Check receipt", "检查小票")
                )}
              </strong>
              <small>
                {busy
                  ? t("AI recognition", "智能识别")
                  : t("Review before saving", "核对后保存")}
              </small>
            </span>
          </div>
        )}
        <div className="receipt-actions">
          {phase !== "idle" && !busy && (
            <button
              className="receipt-link"
              type="button"
              disabled={disabled}
              onClick={() => camera.current?.click()}
            >
              {t("Retake photo", "重新拍照")}
            </button>
          )}
          <button
            className="receipt-link"
            type="button"
            disabled={busy || disabled}
            aria-label={
              phase !== "idle"
                ? t("Choose another photo", "更换相册照片")
                : undefined
            }
            onClick={() => gallery.current?.click()}
            title={t(
              "Images are sent for AI recognition",
              "图片将上传至 AI 服务识别",
            )}
          >
            {t("Choose photo", "从相册选择")}
          </button>
        </div>
      </div>
      {errorText && (
        <p className="receipt-message" role="status">
          {errorText}
        </p>
      )}
      {phase !== "idle" && !busy && (
        <div className="receipt-options">
          {source.current && (
            <button
              type="button"
              className="receipt-option-link"
              onClick={() => {
                if (source.current) void read(source.current);
              }}
              disabled={disabled}
            >
              {t("Scan again", "重新识别")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
