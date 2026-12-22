import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Check, Copy, Share2, X } from "lucide-react";
import { itineraryShareUrl } from "../lib/itineraryShare";
import { useApp } from "./AppContext";

export function ItineraryShare({ title }: { title: string }) {
  const { t } = useApp();
  const { pathname, search } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const url = itineraryShareUrl(pathname, search);
  useEffect(() => {
    if (status === "manual") {
      field.current?.focus();
      field.current?.select();
    }
  }, [status]);
  if (!url) return null;
  const shareUrl = url;
  const data = { title: `${title} · Japan 2026`, url: shareUrl };
  const canShare = typeof navigator.share === "function";

  function open() {
    setStatus("idle");
    dialog.current?.showModal();
    heading.current?.focus({ preventScroll: true });
  }

  function selectLink() {
    field.current?.focus();
    field.current?.select();
    setStatus("manual");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("copied");
    } catch {
      selectLink();
    }
  }

  async function shareLink() {
    try {
      await navigator.share(data);
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError"))
        selectLink();
    }
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="button itinerary-share-button"
        aria-haspopup="dialog"
        aria-label={t("Share itinerary", "分享行程")}
        onClick={open}
      >
        <Share2 size={16} aria-hidden="true" /> {t("Share", "分享")}
      </button>
      <dialog ref={dialog} className="itinerary-share-dialog"
        aria-labelledby={headingId} onClose={() => trigger.current?.focus()}>
        <div className="itinerary-share-header">
          <h2 ref={heading} id={headingId} tabIndex={-1}>{t("Share", "分享")}</h2>
          <button type="button" className="itinerary-share-close"
            aria-label={t("Close", "关闭")} onClick={() => dialog.current?.close()}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="itinerary-share-actions">
          <button type="button" className="button" onClick={copyLink}>
            {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {status === "copied" ? t("Copied", "已复制") : t("Copy link", "复制链接")}
          </button>
          {canShare && <button type="button" className="button" onClick={shareLink}>
            <Share2 size={16} aria-hidden="true" /> {t("More apps", "更多应用")}
          </button>}
        </div>
        <span className="itinerary-share-accessible" role="status">
          {status === "copied" && t("Link copied", "已复制链接")}
        </span>
        {status === "manual" && (
          <div className="itinerary-share-fallback">
            <label htmlFor={`${headingId}-link`}>
              {t("Select and copy this link", "选中链接后复制")}
            </label>
            <input
              id={`${headingId}-link`}
              ref={field}
              value={shareUrl}
              readOnly
              onFocus={(event) => event.currentTarget.select()}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
