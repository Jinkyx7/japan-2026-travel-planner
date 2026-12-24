import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Camera, ImagePlus, Check, LoaderCircle } from "lucide-react";
import { useApp } from "./AppContext";
import { recogniseWithVision } from "../lib/receiptVision";
import { recogniseReceipt, ReceiptOcrError } from "../lib/receiptOcr";
import {
  parseReceipt,
  type ReceiptFields,
  type ReceiptLanguage,
} from "../lib/receipt";

const languages: { code: ReceiptLanguage; en: string; zh: string }[] = [
  { code: "jpn+eng", en: "Japanese + English", zh: "日语 + 英语" },
  { code: "eng", en: "English", zh: "英语" },
  {
    code: "chi_sim+eng",
    en: "Simplified Chinese + English",
    zh: "简体中文 + 英语",
  },
  {
    code: "chi_tra+eng",
    en: "Traditional Chinese + English",
    zh: "繁体中文 + 英语",
  },
  { code: "kor+eng", en: "Korean + English", zh: "韩语 + 英语" },
  { code: "fra+eng", en: "French + English", zh: "法语 + 英语" },
  { code: "deu+eng", en: "German + English", zh: "德语 + 英语" },
  { code: "spa+eng", en: "Spanish + English", zh: "西班牙语 + 英语" },
  { code: "ita+eng", en: "Italian + English", zh: "意大利语 + 英语" },
  { code: "tha+eng", en: "Thai + English", zh: "泰语 + 英语" },
  { code: "vie+eng", en: "Vietnamese + English", zh: "越南语 + 英语" },
];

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
  const [mode, setMode] = useState<"cloud" | "local">(() =>
    sessionStorage.getItem("receipt-ai-opt-in") === "1" ? "cloud" : "local",
  );
  const [language, setLanguage] = useState<ReceiptLanguage>("jpn+eng");
  const [showLanguage, setShowLanguage] = useState(false);
  const [phase, setPhase] = useState<"idle" | "scanning" | "done" | "error">(
    "idle",
  );
  const [progress, setProgress] = useState<number | null>(null);
  const [notice, setNotice] = useState<
    | "cloud"
    | "partial"
    | "currency"
    | "image"
    | "failed"
    | "lowConfidence"
    | "decode"
    | "startup"
    | "timeout"
    | ""
  >("");
  useEffect(
    () => () => {
      scan.current?.abort();
      if (preview.current) URL.revokeObjectURL(preview.current);
    },
    [],
  );

  async function read(file: File, selected = language, engine = mode) {
    scan.current?.abort();
    const controller = new AbortController();
    scan.current = controller;
    source.current = file;
    if (preview.current) URL.revokeObjectURL(preview.current);
    preview.current = URL.createObjectURL(file);
    setPhoto(preview.current);
    setNotice("");
    setShowLanguage(false);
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
    setProgress(null);
    try {
      if (controller.signal.aborted) return;
      let confidence = 100;
      let fields: ReceiptFields;
      if (engine === "cloud") {
        fields = await recogniseWithVision(file, controller.signal);
      } else {
        const result = await recogniseReceipt(
          file,
          selected,
          controller.signal,
          (p) => {
            if (!controller.signal.aborted) setProgress(p);
          },
        );
        confidence = result.confidence;
        fields = parseReceipt(result.text, selected);
      }
      if (controller.signal.aborted) return;
      if (
        confidence < 35 ||
        (!fields.description && !fields.amount && !fields.date)
      ) {
        setPhase("error");
        setNotice("failed");
      } else {
        onResult(fields);
        setPhase("done");
        setNotice(
          fields.currencyWarning
            ? "currency"
            : confidence < 65
              ? "lowConfidence"
              : !fields.amount || !fields.description || !fields.date
                ? "partial"
                : "",
        );
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setPhase("error");
        const kind =
          error instanceof ReceiptOcrError ? error.kind : "recognition";
        setNotice(
          engine === "cloud"
            ? "cloud"
            : kind === "recognition"
              ? "failed"
              : kind,
        );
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
      ? t(
          "AI scan unavailable. Retry or use on-device recognition.",
          "AI 识别暂时不可用，可以重试或改用本机识别。",
        )
      : notice === "startup"
        ? t(
            "Couldn't start recognition. Check the connection or refresh to the latest version, then retry.",
            "识别模块启动失败。请检查网络或更新到最新版后重试。",
          )
        : notice === "decode"
          ? t(
              "Couldn't open this image. Try a JPG or PNG screenshot.",
              "无法打开图片，请尝试 JPG 或 PNG 截图。",
            )
          : notice === "timeout"
            ? t(
                "Recognition timed out. Please retry when the connection is stable.",
                "识别超时，请在网络稳定时重试。",
              )
            : notice === "currency"
              ? t(
                  "Currency uncertain or unsupported. Enter the amount and currency yourself.",
                  "币种不明或暂不支持，请手动填写金额与币种。",
                )
              : notice === "partial"
                ? t(
                    "Some details were not found. Complete the missing fields.",
                    "部分信息未识别，请补全空白字段。",
                  )
                : notice === "lowConfidence"
                  ? t(
                      "The image was difficult to read. Check all suggested values.",
                      "部分文字识别置信度较低，请核对填写结果。",
                    )
                  : notice === "image"
                    ? t(
                        "Choose an image under 25 MB.",
                        "请选择小于25MB的图片。",
                      )
                    : notice === "failed"
                      ? t(
                          "Couldn't read this image. Try another photo or change language.",
                          "未能识别图片，可重拍或切换语言。",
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
      <div
        className="receipt-mode"
        aria-label={t("Recognition method", "识别方式")}
      >
        <button
          type="button"
          className="receipt-mode-button"
          aria-pressed={mode === "cloud"}
          disabled={busy || disabled}
          onClick={() => {
            setMode("cloud");
            sessionStorage.setItem("receipt-ai-opt-in", "1");
          }}
        >
          {t("AI scan", "AI 智能识别")}
        </button>
        <button
          type="button"
          className="receipt-mode-button"
          aria-pressed={mode === "local"}
          disabled={busy || disabled}
          onClick={() => {
            setMode("local");
            sessionStorage.removeItem("receipt-ai-opt-in");
          }}
        >
          {t("On-device", "本机识别")}
        </button>
      </div>
      <p className="receipt-privacy">
        {mode === "cloud"
          ? t(
              "AI scan sends your image to DeepSeek. Check before saving.",
              "AI 识别会将所选图片发送给 DeepSeek，确认后再保存。",
            )
          : t("Image stays on your device.", "图片仅在本机处理。")}
      </p>
      <div className="receipt-toolbar">
        {phase === "idle" ? (
          <button
            className="receipt-camera"
            type="button"
            onClick={() => camera.current?.click()}
            disabled={disabled}
          >
            <Camera size={20} strokeWidth={1.6} aria-hidden />
            <span>
              <strong>{t("Scan receipt", "拍小票")}</strong>
              <small>
                {t("Receipt or payment screenshot", "支持小票和付款截图")}
              </small>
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
                    {t("Reading image…", "识别图片中…")}
                    {progress !== null && ` ${progress}%`}
                  </>
                ) : phase === "done" ? (
                  <>
                    <Check size={15} aria-hidden />
                    {notice
                      ? t("Partially filled", "已填写部分信息")
                      : t("Auto-filled", "已自动填写")}
                  </>
                ) : (
                  t("Check receipt", "检查小票")
                )}
              </strong>
              <small>
                {busy
                  ? mode === "cloud"
                    ? t("DeepSeek AI recognition", "DeepSeek 智能识别")
                    : t("Processed on your device", "仅在本机识别")
                  : t("Review before saving", "核对金额后保存")}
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
              {t("Retake", "重拍")}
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
          >
            {phase === "idle" ? (
              t("Choose photo", "从相册选择")
            ) : (
              <ImagePlus
                size={17}
                aria-label={t("Choose another photo", "更换相册照片")}
              />
            )}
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
          {mode === "local" && (
            <button
              type="button"
              className="receipt-option-link"
              onClick={() => setShowLanguage((v) => !v)}
              aria-expanded={showLanguage}
            >
              {t(
                "Recognition not right? Change language",
                "识别不准？切换语言",
              )}
            </button>
          )}
          {mode === "local" && showLanguage && (
            <div className="receipt-language">
              <select
                aria-label={t("Receipt language", "小票识别语言")}
                value={language}
                onChange={(e) => setLanguage(e.target.value as ReceiptLanguage)}
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {t(l.en, l.zh)}
                  </option>
                ))}
              </select>
              <button
                className="button small"
                type="button"
                disabled={!source.current || disabled}
                onClick={() => {
                  if (source.current) void read(source.current);
                }}
              >
                {t("Retry", "重新识别")}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
