/** Move only as far as needed to keep a money field (or its group) in view. */
export function calculatorScrollDelta(
  active: {top:number; bottom:number},
  group: {top:number; bottom:number},
  visibleTop:number,
  visibleBottom:number,
): number {
  if (visibleBottom <= visibleTop) return 0;
  const target = group.bottom-group.top <= visibleBottom-visibleTop ? group : active;
  if (target.bottom-target.top > visibleBottom-visibleTop)
    return target.top-visibleTop;
  if (target.bottom > visibleBottom) return target.bottom-visibleBottom;
  if (target.top < visibleTop) return target.top-visibleTop;
  return 0;
}
