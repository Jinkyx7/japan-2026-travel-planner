import { useState } from "react";
import { Delete, X } from "lucide-react";
import { calculateSplitExpression } from "../lib/customSplit";
import type { Currency } from "../types";
import { useApp } from "./AppContext";
import { BottomSheet } from "./BottomSheet";

const operators = ["+", "−", "×", "÷"];
const keys = ["C", "Backspace", "÷", "×", "7", "8", "9", "−", "4", "5", "6", "+", "1", "2", "3", "=", "0", "."];
export function SplitCalculator({name, value, currency, onConfirm, onClose, amountAnchor}: {
  name: string; value: number; currency: Currency; onConfirm: (value: number) => void; onClose: () => void; amountAnchor?: HTMLElement | null;
}) {
  const { t, lang } = useApp();
  const [expression, setExpression] = useState(String(value || 0));
  const [result, setResult] = useState<number | null>(null);
  const [fresh, setFresh] = useState(true);
  const [error, setError] = useState(false);
  const needsCalculation = result === null && operators.some(operator=>expression.includes(operator));
  function press(key: string) {
    if (key === "=") {
      if (result !== null) { onConfirm(result); return; }
      const computed = calculateSplitExpression(expression, currency);
      if (!needsCalculation && computed !== null) { onConfirm(computed); return; }
      setResult(computed);
      setError(computed === null);
      setFresh(false);
      return;
    }
    setError(false);
    if (key === "C") {
      setExpression("0"); setResult(null); setFresh(true); return;
    }
    if (key === "Backspace") {
      setExpression(result !== null ? String(result).slice(0,-1) || "0" : expression.slice(0,-1) || "0");
      setResult(null); setFresh(false); return;
    }
    if (operators.includes(key)) {
      const base = result !== null ? String(result) : expression;
      setExpression(operators.includes(base.slice(-1)) ? base.slice(0,-1)+key : base+key);
      setResult(null); setFresh(false); return;
    }
    if (!/^[0-9.]$/.test(key)) return;
    const base = fresh || result !== null ? "" : expression;
    const last = base.split(/[+−×÷]/).at(-1) ?? "";
    if (key === "." && last.includes(".")) return;
    const next = !base || base === "0" ? (key === "." ? "0." : key) : base+key;
    if (next.length <= 120) setExpression(next);
    setResult(null); setFresh(false);
  }
  return <BottomSheet label={t("Calculator for ", "计算金额：")+name} className="calculator-sheet" onClose={onClose} amountAnchor={amountAnchor}><section className="split-calculator" onKeyDown={event=>{
    // Handle keyboard arithmetic without submitting the outer expense form.
    if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); onClose(); return; }
    if (event.key === "Enter" && event.target instanceof HTMLButtonElement) return;
    const key = ({ "*":"×", "/":"÷", "-":"−", Enter:"=", Delete:"C" } as Record<string,string>)[event.key] ?? event.key;
    if (keys.includes(key)) { event.preventDefault(); event.stopPropagation(); press(key); }
  }}>
    <div className="split-calculator-heading"><strong data-sheet-focus tabIndex={-1}>{name}</strong><button type="button" className="split-calculator-close" onClick={onClose} aria-label={t("Close calculator","关闭计算器")}><X size={21} strokeWidth={1.5}/></button></div>
    <div className="split-calculator-display" aria-live="polite">
      <span className={result !== null ? "split-expression small" : "split-expression"}>{expression.replace(/([+−×÷])/g, " $1 ")}</span>
      {result !== null && <strong>{new Intl.NumberFormat(lang === "zh" ? "zh-CN":"en-NZ", {maximumFractionDigits: currency==="JPY"?0:2}).format(result)}</strong>}
      {error && <small role="alert">{t("Check the calculation.","请检查算式。")}</small>}
    </div>
    <div className="split-calculator-keys">
      {keys.map(key => <button key={key} type="button" className={["split-calculator-key", operators.includes(key)||key==="C"||key==="Backspace"?"operation":"", key==="="?"equals":"", key==="0"?"zero":""].join(" ")}
        aria-label={key==="Backspace"?t("Backspace","退格"):key==="C"?t("Clear","清空"):key==="="?!needsCalculation?t("Confirm amount","确认金额"):t("Calculate","计算"):key}
        onClick={()=>press(key)}>
        {key==="Backspace"?<Delete size={20} strokeWidth={1.35}/>:key==="="&&!needsCalculation?t("Confirm","确认"):key}
      </button>)}
    </div>
  </section></BottomSheet>;
}
