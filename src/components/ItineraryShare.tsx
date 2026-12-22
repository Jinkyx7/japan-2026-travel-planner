import { useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Check, Copy, Share2, X } from "lucide-react";
import { itineraryShareUrl } from "../lib/itineraryShare";
import { useApp } from "./AppContext";

export function ItineraryShare({ title }: { title: string }) {
  const { t } = useApp();
  const { pathname, search } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const headingId = useId();
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const url = itineraryShareUrl(pathname, search);
  if (!url) return null;
  const shareUrl = url;
  const data = { title: `${title} · Japan 2026`, url: shareUrl };
  const canShare = typeof navigator.share === "function";

  function open() {
    setStatus("idle");
    dialog.current?.showModal();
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
        onClick={open}
      >
        <Share2 size={16} aria-hidden="true" /> {t("Share itinerary", "分享行程")}
      </button>
      <dialog ref={dialog} className="itinerary-share-dialog"
        aria-labelledby={headingId} onClose={() => trigger.current?.focus()}>
        <div className="itinerary-share-header">
          <h2 id={headingId}>{t("Share this page", "分享这一页")}</h2>
          <button type="button" className="button itinerary-share-close"
            aria-label={t("Close", "关闭")} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p>{title}</p>
        <input
          ref={field}
          aria-label={t("Page link", "页面链接")}
          value={shareUrl}
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
        <div className="itinerary-share-actions">
          <button type="button" className="button primary" onClick={copyLink}>
            {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {status === "copied" ? t("Copied", "已复制") : t("Copy link", "复制链接")}
          </button>
          {canShare && <button type="button" className="button" onClick={shareLink}>
            <Share2 size={16} aria-hidden="true" /> {t("Share to apps", "分享到其他应用")}
          </button>}
        </div>
        <p className="itinerary-share-status" role="status">
          {status === "copied"
            ? t("Paste the link into any chat.", "可以把链接粘贴到任何聊天。")
            : status === "manual"
              ? t("Touch and hold the link to copy it.", "可以长按已选中的链接，再点复制。")
              : t("The link opens directly to this page.", "对方打开链接就会看到这一页。")}
        </p>
      </dialog>
    </>
  );
}
