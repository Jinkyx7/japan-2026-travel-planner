import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** A second, independent native modal. Portalling keeps the child out of the
 * expense form and in the top layer, including when an expense dialog is open. */
export function BottomSheet({ label, className="", onClose, children }: {
  label: string; className?: string; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-sheet-focus]")?.focus({preventScroll:true});
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return createPortal(
    <dialog ref={ref} className={`money-bottom-sheet ${className}`} aria-label={label}
      onCancel={event=>{ event.preventDefault(); event.stopPropagation(); onClose(); }}>
      {children}
    </dialog>, document.body
  );
}
