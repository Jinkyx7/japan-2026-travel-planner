import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Plus, Trash2 } from "lucide-react";
import { useApp } from "./AppContext";
import { useAuth } from "./AuthContext";
import { EmptyState } from "./UI";
import { SplitCalculator } from "./SplitCalculator";
import { currencyDigits, expenseSummary, money } from "../lib/expenses";
import { dateLabel, japanDate } from "../lib/trip";
import { transferRepository, type TripTransfer } from "../services/transfers";
import type { Currency, Expense } from "../types";

export function TripTransfers({ expenses }: { expenses: Expense[] }) {
  const { t, lang, travellers, travellersReady } = useApp();
  const { member } = useAuth();
  const [records, setRecords] = useState<TripTransfer[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [revision, setRevision] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const calculatorAnchor = useRef<HTMLElement | null>(null);
  const [from, setFrom] = useState(member?.traveller_id ?? "");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<Currency>("CNY");
  const [date, setDate] = useState(japanDate());
  const [pending, setPending] = useState(false);
  const [removeId, setRemoveId] = useState("");
  const [message, setMessage] = useState("");
  const [writeError, setWriteError] = useState("");

  useEffect(() => {
    let active = true;
    let request = 0;
    async function load() {
      const n = ++request;
      try {
        const data = await transferRepository.list();
        if (active && n === request) {
          setRecords(data);
          setLoadError(false);
        }
      } catch {
        if (active && n === request) setLoadError(true);
      }
    }
    void load();
    window.addEventListener("focus", load);
    return () => {
      active = false;
      window.removeEventListener("focus", load);
    };
  }, [revision]);

  const name = (id: string) =>
    travellers.find((p) => p.id === id)?.displayName ?? id;
  const ready = records !== null && !loadError && travellersReady;
  const suggestions = ready
    ? expenseSummary(expenses, travellers, "CNY", records).settlements
    : [];
  const digits = currencyDigits(currency);
  const value = Number(amount);
  const amountPattern = digits === 0 ? /^\d+$/ : /^\d+(\.\d{1,2})?$/;
  const valid =
    travellers.some((p) => p.id === from) &&
    travellers.some((p) => p.id === to) &&
    from !== to &&
    value > 0 &&
    value <= 1e9 &&
    amountPattern.test(amount) &&
    date >= "2000-01-01" &&
    date <= "2100-12-31";
  async function save(event: FormEvent) {
    event.preventDefault();
    if (!ready || pending || !valid || calculatorOpen) return;
    setPending(true);
    setWriteError("");
    setMessage("");
    try {
      await transferRepository.add({
        id: crypto.randomUUID(),
        from,
        to,
        amount: value,
        currency,
        date,
      });
      setRecords(null);
      setRevision((n) => n + 1);
      setAmount("");
      setShowForm(false);
      setMessage(t("Transfer recorded.", "已记录转账。"));
    } catch {
      setWriteError(
        t(
          "Could not record the transfer. Refresh before retrying.",
          "未能确认是否保存，请先刷新再试。",
        ),
      );
      setRevision((n) => n + 1);
    } finally {
      setPending(false);
    }
  }
  async function remove(id: string) {
    if (!ready || pending) return;
    setPending(true);
    setWriteError("");
    setMessage("");
    try {
      await transferRepository.remove(id);
      setRecords(null);
      setRevision((n) => n + 1);
      setRemoveId("");
      setMessage(t("Transfer record removed.", "已删除转账记录。"));
    } catch {
      setWriteError(
        t(
          "Could not remove the transfer. Refresh and try again.",
          "未能删除记录，请刷新再试。",
        ),
      );
      setRevision((n) => n + 1);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="section-heading">
        <h2>{t("Still to settle", "还需结算")}</h2>
        <span>CNY · {t("Chinese yuan", "人民币")}</span>
      </div>
      {ready && (
        <div className="panel settlement-list">
          {suggestions.map((s) => (
            <div className="settlement-row" key={s.from + ":" + s.to}>
              <span className="avatar">{name(s.from).slice(0, 1)}</span>
              <strong>{name(s.from)}</strong>
              <ArrowRight size={20} aria-hidden="true" />
              <strong>{name(s.to)}</strong>
              <b>{money(s.amount, "CNY", lang)}</b>
            </div>
          ))}
          {!suggestions.length && (
            <EmptyState
              icon={<Check size={28} />}
              title={t("All square", "账目已平衡")}
            >
              <p>{t("No transfers needed.", "无需再转账。")}</p>
            </EmptyState>
          )}
        </div>
      )}
      {!loadError && !ready && (
        <p role="status">{t("Loading settlement…", "正在读取结算…")}</p>
      )}
      {loadError && (
        <p className="error" role="alert">
          {t(
            "Couldn't load transfers. Balances are hidden until they can be checked.",
            "无法读取转账记录，暂不显示结算金额。",
          )}{" "}
          <button
            className="text-link"
            onClick={() => setRevision((n) => n + 1)}
          >
            {t("Try again", "重试")}
          </button>
        </p>
      )}
      <section
        className="trip-transfers"
        aria-labelledby="trip-transfers-title"
      >
        <div className="section-heading">
          <h2 id="trip-transfers-title">
            {t("Recorded transfers", "已付转账")}
          </h2>
          {!showForm && (
            <button
              type="button"
              className="button small"
              disabled={!ready || pending}
              onClick={() => setShowForm(true)}
            >
              <Plus size={16} />
              {t("Record transfer", "记一笔转账")}
            </button>
          )}
        </div>
        <p className="muted small-copy">
          {t(
            "Log money already sent. This updates what’s still owed without changing trip spending. No money is moved here.",
            "只记录已经转过的钱，自动扣减剩余应付，不计入旅行支出，也不会真的转钱。",
          )}
        </p>
        {message && <p role="status">{message}</p>}
        {writeError && (
          <p className="error" role="alert">
            {writeError}
          </p>
        )}
        {showForm && (
          <form className="soft-panel trip-transfer-form" onSubmit={save}>
            <fieldset disabled={pending || !ready}>
              <label>
                {t("From", "谁付")}
                <select
                  required
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    if (to === e.target.value) setTo("");
                  }}
                >
                  <option value="">{t("Select payer", "选付款人")}</option>
                  {travellers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.displayName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("To", "付给谁")}
                <select
                  required
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                >
                  <option value="">{t("Select recipient", "选收款人")}</option>
                  {travellers
                    .filter((p) => p.id !== from)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.displayName}
                      </option>
                    ))}
                </select>
              </label>
              <label>
                {t("Amount", "已付金额")}
                <button type="button" className="money-field-trigger" aria-label={t("Amount","已付金额")} aria-haspopup="dialog" aria-expanded={calculatorOpen}
                  onClick={event=>{calculatorAnchor.current=event.currentTarget;setCalculatorOpen(true);}}>
                  {amount ? new Intl.NumberFormat(lang==="zh"?"zh-CN":"en-NZ",{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value) : <span className="muted">{digits?"0.00":"0"}</span>}
                </button>
              </label>
              <label>
                {t("Currency", "币种")}
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                >
                  {["CNY", "JPY", "NZD"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                {t("Date paid", "转账日期")}
                <input
                  required
                  type="date"
                  min="2000-01-01"
                  max="2100-12-31"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
            </fieldset>
            {amount && !amountPattern.test(amount) && (
              <p className="muted small-copy">
                {digits
                  ? t("Use up to two decimal places.", "金额最多两位小数。")
                  : t("Enter whole yen.", "日元金额请输入整数。")}
              </p>
            )}
            <div className="trip-transfer-actions">
              <button
                type="button"
                className="button small"
                disabled={pending}
                onClick={() => setShowForm(false)}
              >
                {t("Cancel", "取消")}
              </button>
              <button
                type="submit"
                className="button primary small"
                disabled={!ready || pending || !valid || calculatorOpen}
              >
                {pending
                  ? t("Saving…", "保存中…")
                  : t("Save transfer", "保存转账")}
              </button>
            </div>
          </form>
        )}
        {showForm && calculatorOpen && <SplitCalculator name={t("Amount","已付金额")} value={Number(amount)||0} currency={currency} amountAnchor={calculatorAnchor.current}
          onClose={()=>setCalculatorOpen(false)} onConfirm={value=>{setAmount(String(value));setCalculatorOpen(false);}}/>}
        {ready &&
          (records.length ? (
            <ul className="panel trip-transfer-list">
              {records.map((row) => (
                <li key={row.id}>
                  <div>
                    <strong>
                      {name(row.from)} → {name(row.to)}
                    </strong>
                    <small className="muted">
                      {dateLabel(row.date, lang, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </small>
                  </div>
                  <strong>
                    {money(row.amount, row.currency, lang)}
                    {row.currency === "NZD" ? " NZD" : ""}
                  </strong>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={t("Remove transfer", "删除转账记录")}
                    disabled={pending}
                    onClick={() => setRemoveId(row.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                  {removeId === row.id && (
                    <div className="delete-confirm">
                      <span>
                        {t("Remove only this record?", "只删除这笔记录？")}
                      </span>
                      <button
                        type="button"
                        className="button small"
                        disabled={pending}
                        onClick={() => setRemoveId("")}
                      >
                        {t("Cancel", "取消")}
                      </button>
                      <button
                        type="button"
                        className="button danger small"
                        disabled={pending}
                        onClick={() => void remove(row.id)}
                      >
                        {t("Remove", "删除")}
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">
              {t("No transfers recorded yet.", "还没有转账记录。")}
            </p>
          ))}
      </section>
    </>
  );
}
