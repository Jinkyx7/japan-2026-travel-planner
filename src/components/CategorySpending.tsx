import { useState } from "react";
import type { Currency, Expense } from "../types";
import { categorySpending } from "../lib/expenseCategories";
import { money } from "../lib/expenses";

export function CategorySpending({ expenses, lang, personal = false }: { expenses: Expense[]; lang: string; personal?: boolean }) {
  const [currency, setCurrency] = useState<Currency>("JPY");
  const zh = lang === "zh";
  const { total, rows } = categorySpending(expenses, currency);
  let angle = 0;
  const gradient = rows.map(row => {
    const start = angle;
    angle += row.percent;
    return `${row.color} ${start}% ${Math.min(100, angle)}%`;
  }).join(", ");
  return <section className="category-spending" aria-label={zh ? "分类支出" : "Spending by category"}>
    <header className="category-spending-header">
      <div><h2>{zh ? "分类支出" : "Spending by category"}</h2>
      <p>{zh ? "已记录支出 · 参考汇率折算" : "Recorded expenses · reference conversion"}</p></div>
      <div className="category-currency" role="group" aria-label={zh ? "显示货币" : "Display currency"}>
        {(["JPY","CNY","NZD"] as const).filter(c => !personal || c !== "NZD").map(c => <button type="button" key={c} aria-pressed={currency === c} onClick={() => setCurrency(c)}>{c === "JPY" ? "JP¥" : c === "CNY" ? "CN¥" : "NZ$"}</button>)}
      </div>
    </header>
    {rows.length === 0 ? <p className="category-spending-empty">{zh ? "记下一笔支出后，就能看到消费分布。" : "Your spending breakdown will appear after your first expense."}</p> :
      <div className="category-spending-content">
        <div className="category-ring" style={{background: `conic-gradient(${gradient})`}}>
          <div className="category-ring-center"><span>{zh ? "总支出" : "Total spent"}</span><strong>{money(total,currency,lang)}</strong></div>
        </div>
        <ul className="category-spending-list">
          {rows.map(row => <li key={row.id}>
            <span className="category-dot" style={{backgroundColor:row.color}} aria-hidden="true" />
            <span>{zh ? row.zh : row.en}</span>
            <strong>{money(row.amount,currency,lang)}</strong>
            <span className="category-percent">{row.percent < 1 ? "<1" : Math.round(row.percent)}%</span>
          </li>)}
        </ul>
      </div>}
  </section>;
}
