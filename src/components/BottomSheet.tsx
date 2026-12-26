import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { calculatorScrollDelta } from "../lib/calculatorViewport";

/** A second, independent native modal. Portalling keeps the child out of the
 * expense form and in the top layer, including when an expense dialog is open. */
export function BottomSheet({ label, className="", onClose, children, amountAnchor }: {
  label: string; className?: string; onClose: () => void; children: ReactNode; amountAnchor?: HTMLElement | null;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.body.style.overflow;
    const expenseDialog = amountAnchor?.closest<HTMLElement>(".expense-dialog");
    const scrollBox = amountAnchor ? (expenseDialog ?? document.scrollingElement as HTMLElement | null) : null;
    const padBox = amountAnchor ? (expenseDialog ?? document.body) : null;
    const originalScroll = scrollBox?.scrollTop ?? 0;
    const originalPadding = padBox?.style.paddingBottom ?? "";
    const basePadding = padBox ? parseFloat(getComputedStyle(padBox).paddingBottom) || 0 : 0;
    const group = amountAnchor?.closest<HTMLElement>(".custom-split-people") ??
      amountAnchor?.closest<HTMLElement>("label") ?? amountAnchor;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-sheet-focus]")?.focus({preventScroll:true});
    let frame = 0;
    function revealAmount() {
      if (!amountAnchor || !group || !scrollBox || !padBox || !dialog?.open) return;
      // offsetHeight is unaffected by the slide-up animation; reserve room so
      // even the last amount in the form can scroll above the keyboard.
      const height = dialog.offsetHeight;
      padBox.style.paddingBottom = `${basePadding + height + 16}px`;
      const viewport = window.visualViewport;
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
      const visibleTop = Math.max(viewportTop, expenseDialog?.getBoundingClientRect().top ?? 0) + 12;
      const visibleBottom = viewportBottom - height - 12;
      const delta = calculatorScrollDelta(
        amountAnchor.getBoundingClientRect(), group.getBoundingClientRect(), visibleTop, visibleBottom,
      );
      if (Math.abs(delta) > 1) scrollBox.scrollTop += delta;
    }
    function queueReveal() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(revealAmount);
    }
    const observer = amountAnchor && typeof ResizeObserver !== "undefined" ? new ResizeObserver(queueReveal) : null;
    if (amountAnchor) {
      queueReveal();
      observer?.observe(dialog);
      window.visualViewport?.addEventListener("resize", queueReveal);
      window.addEventListener("resize", queueReveal);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.visualViewport?.removeEventListener("resize", queueReveal);
      window.removeEventListener("resize", queueReveal);
      if (dialog.open) dialog.close();
      if (padBox) padBox.style.paddingBottom = originalPadding;
      if (scrollBox) scrollBox.scrollTop = originalScroll;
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
