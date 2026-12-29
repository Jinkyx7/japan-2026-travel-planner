import {
  startTransition,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useOptimistic,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Plus,
  Wallet,
  Pencil,
  Trash2,
  X,
  Utensils,
  TrainFront,
  BedDouble,
  ShoppingBag,
  Ticket,
  Ellipsis,
  Download,
  RefreshCw,
  Upload,
  ArrowRight,
  AlertTriangle,
  Users,
  UserRound,
  LockKeyhole,
  ChevronDown,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { useApp } from "../components/AppContext";
import { PageHeading, Tabs, EmptyState } from "../components/UI";
import {
  expenseRepository,
  expenseBackup,
  ExpenseConflictError,
} from "../services/expenses";
import { personalExpenseRepository, type LedgerScope } from "../services/personalExpenses";
import { LocalStorageExpenseRepository } from "../services/storage";
import { useAuth } from "../components/AuthContext";
import { SignOut } from "../components/MemberAccess";
import { MultiFilter } from "../components/MultiFilter";
import { filterAndSortExpenses, type ExpenseSort } from "../lib/expenseList";
import { TripTransfers } from "../components/TripTransfers";
import { CategorySpending } from "../components/CategorySpending";
import { ReceiptScanner } from "../components/ReceiptScanner";
import { SplitCalculator } from "../components/SplitCalculator";
import { splitAmounts, validateCustomSplit } from "../lib/customSplit";
import type { ReceiptFields } from "../lib/receipt";
import { classifyReceipt, suggestReceiptTarget } from "../lib/receiptLink";
import { ExpenseTargetPicker } from "../components/ExpenseTargetPicker";
import {
  expenseTargets,
  getExpenseTarget,
  type ExpenseTarget,
} from "../lib/expenseLinks";
import {
  expenseSummary,
  money,
  currencyDigits,
  convertedExpenseTotal,
  possibleDuplicateExpenses,
} from "../lib/expenses";
import { exchangeRates } from "../data/exchangeRates";
import { japanDate, dateLabel } from "../lib/trip";
import type { Currency, Expense, ExpenseCategory } from "../types";
const categories: {
  id: ExpenseCategory;
  en: string;
  zh: string;
  icon: typeof Wallet;
}[] = [
  { id: "food", en: "Food", zh: "餐饮", icon: Utensils },
  { id: "transport", en: "Transport", zh: "交通", icon: TrainFront },
  { id: "accommodation", en: "Accommodation", zh: "住宿", icon: BedDouble },
  { id: "shopping", en: "Shopping", zh: "购物", icon: ShoppingBag },
  { id: "activities", en: "Activities", zh: "活动", icon: Ticket },
  { id: "other", en: "Other", zh: "其他", icon: Ellipsis },
];
const currencies: Currency[] = ["JPY", "CNY", "NZD"];
const currencyOptions = currencies.map((code) => ({ key: code, label: code }));

function LedgerScopeControl({ scope, onChange, disabled = false }: { scope: LedgerScope; onChange: (s: LedgerScope) => void; disabled?: boolean }) {
  const { t } = useApp();
  return <div className="ledger-scope" role="group" aria-label={t("Expense type", "支出类型")}>
    <button type="button" aria-pressed={scope === "shared"} disabled={disabled} onClick={() => onChange("shared")}><Users size={17} />{t("Shared expenses", "共同支出")}</button>
    <button type="button" aria-pressed={scope === "personal"} disabled={disabled} onClick={() => onChange("personal")}><UserRound size={17} />{t("Personal expenses", "个人支出")}</button>
  </div>;
}
function PersonalPrivacy() {
  const { t } = useApp();
  return <p className="personal-privacy"><LockKeyhole size={13} />{t("Only visible to you · not split", "仅自己可见 · 不参与分账")}</p>;
}
export function Expenses() {
  const { session, member } = useAuth();
  return <ExpenseLedgerRouter key={session?.user.id ?? "signed-out"} travellerId={member?.traveller_id ?? ""} />;
}
function ExpenseLedgerRouter({ travellerId }: { travellerId: string }) {
  const [params] = useSearchParams();
  const [scope, setScope] = useState<LedgerScope>("shared");
  const linked = params.has("add") || params.has("linked");
  useEffect(() => { if (linked) setScope("shared"); }, [linked]);
  const activeScope = linked ? "shared" : scope;
  return <ExpenseLedger key={activeScope} scope={activeScope} onScope={setScope} travellerId={travellerId} />;
}
function ExpenseLedger({ scope, onScope, travellerId }: { scope: LedgerScope; onScope: (s: LedgerScope) => void; travellerId: string }) {
  const personal = scope === "personal";
  const repository = useMemo(() => personal ? personalExpenseRepository(travellerId) : expenseRepository, [personal, travellerId]);
  const {
    t,
    lang,
    travellers,
    travellersReady,
    travellersError,
    reloadTravellers,
  } = useApp();
  const { session } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const filterGroup = useId();
  const requestedTarget = getExpenseTarget(searchParams.get("add"));
  const linkedItemsFromUrl = useMemo(
    () => [
      ...new Set(
        searchParams
          .getAll("linked")
          .filter((id) => id === "unlinked" || getExpenseTarget(id)),
      ),
    ],
    [searchParams],
  );
  const [linkedItems, selectLinkedItems] = useOptimistic(linkedItemsFromUrl);
  const linkedOptions = useMemo(
    () =>
      expenseTargets.map((target) => ({
        key: target.id,
        label: `${dateLabel(target.date, lang, { month: "short", day: "numeric" })} · ${target.title[lang]}`,
      })),
    [lang],
  );
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [tab, setTab] = useState("list");
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory[]>([]);
  const [payerFilter, setPayerFilter] = useState<string[]>([]);
  const [currencyFilter, setCurrencyFilter] = useState<Currency[]>([]);
  const [dateFilter, setDateFilter] = useState<string[]>([]);
  const [expenseSearch, setExpenseSearch] = useState("");
  const [expenseSort, setExpenseSort] = useState<ExpenseSort>("date-desc");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null | undefined>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string>();
  const [deleting, setDeleting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [legacy, setLegacy] = useState<Expense[]>([]);
  const [legacyError, setLegacyError] = useState(false);
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState("");
  const [online, setOnline] = useState(navigator.onLine);
  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      setExpenses(await repository.getExpenses());
      setError("");
    } catch {
      setExpenses([]);
      setError(
        lang === "zh"
          ? "无法读取账目，请检查网络或成员权限后重试。"
          : "Could not load expenses. Check your connection or membership, then retry.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [lang, repository]);
  useEffect(() => {
    void refresh();
    const focus = () => {
      if (navigator.onLine) void refresh();
    };
    const connected = () => {
      setOnline(true);
      void refresh();
    };
    const disconnected = () => {
      setOnline(false);
      // Keep an open unsaved expense while the network reconnects.
      setDeleteId(undefined);
      setExpenses([]);
    };
    window.addEventListener("focus", focus);
    window.addEventListener("online", connected);
    window.addEventListener("offline", disconnected);
    return () => {
      window.removeEventListener("focus", focus);
      window.removeEventListener("online", connected);
      window.removeEventListener("offline", disconnected);
    };
  }, [refresh]);
  useEffect(() => {
    if (personal) return;
    let active = true;
    void new LocalStorageExpenseRepository()
      .getExpenses()
      .then((data) => {
        if (active) setLegacy(data);
      })
      .catch(() => {
        if (active) setLegacyError(true);
      });
    return () => {
      active = false;
    };
  }, [personal]);
  useEffect(() => {
    if (!personal && requestedTarget && !loading && !error && online && travellersReady)
      setEditing(null);
  }, [requestedTarget, loading, error, online, travellersReady, personal]);
  function switchScope(next: LedgerScope) {
    if (next === "personal") {
      setSearchParams(params => {
        const updated = new URLSearchParams(params);
        updated.delete("linked");
        updated.delete("add");
        return updated;
      }, { replace: true });
    }
    onScope(next);
  }
  function closeForm() {
    setEditing(undefined);
    if (searchParams.has("add"))
      setSearchParams(
        (params) => {
          const next = new URLSearchParams(params);
          next.delete("add");
          return next;
        },
        { replace: true },
      );
  }
  function setLinkedItems(ids: string[]) {
    startTransition(() => {
      selectLinkedItems(ids);
      setSearchParams(
        (params) => {
          const next = new URLSearchParams(params);
          next.delete("linked");
          for (const id of ids) next.append("linked", id);
          return next;
        },
        { replace: true },
      );
    });
  }
  const summary = expenseSummary(expenses, travellers, "CNY");
  const dateOptions = [...new Set([...expenses.map(e => e.date), ...dateFilter])].sort().reverse()
    .map(date => ({ key: date, label: dateLabel(date, lang, { year: "numeric", month: "short", day: "numeric" }) }));
  const filtered = filterAndSortExpenses(
    expenses.filter(e =>
      (!categoryFilter.length || categoryFilter.includes(e.category)) &&
      (!payerFilter.length || payerFilter.includes(e.paidBy)) &&
      (!currencyFilter.length || currencyFilter.includes(e.currency)) &&
      (!linkedItems.length || linkedItems.includes(e.linkedItemId || "unlinked"))
    ),
    expenseSort, dateFilter, expenseSearch,
  );
  const activeFilterCount = [categoryFilter, payerFilter, currencyFilter, linkedItems, dateFilter].filter(items => items.length > 0).length;
  const hasFilters = Boolean(activeFilterCount || expenseSearch.trim() || expenseSort !== "date-desc");
  function clearFilterConditions() {
    setCategoryFilter([]);
    setPayerFilter([]);
    setCurrencyFilter([]);
    setDateFilter([]);
    if (linkedItems.length) setLinkedItems([]);
  }
  function resetFilters() {
    clearFilterConditions();
    setExpenseSearch("");
    setExpenseSort("date-desc");
  }
  const name = (id: string) =>
    travellers.find((p) => p.id === id)?.displayName ?? id;
  async function remove(id: string) {
    if (deleting) return;
    setDeleting(true);
    try {
      await repository.deleteExpense(
        id,
        expenses.find((e) => e.id === id)?.version,
      );
      setDeleteId(undefined);
      await refresh();
    } catch (err) {
      setError(
        err instanceof ExpenseConflictError
          ? t(
              "This expense has changed. Refresh before deleting.",
              "这笔账目已被修改，请刷新后再删除。",
            )
          : t(
              "Could not delete the expense. Check your connection and access.",
              "删除失败，请检查网络和成员权限。",
            ),
      );
    } finally {
      setDeleting(false);
    }
  }
  function downloadBackup() {
    const url = URL.createObjectURL(
      new Blob([personal ? JSON.stringify({ schemaVersion: 1, scope: "personal", exportedAt: new Date().toISOString(), expenses: expenses.map(({id, description, amount, currency, category, date, note}) => ({id, description, amount, currency, category, date, note})) }, null, 2) : expenseBackup(expenses, travellers)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `japan-2026-${personal ? "personal-" : ""}expenses-${japanDate()}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const pendingLegacy = legacy.filter(
    (e) => !expenses.some((saved) => saved.id === e.id),
  );
  async function importLegacy() {
    if (importing) return;
    setImporting(true);
    setStatus("");
    try {
      await expenseRepository.importExpenses(pendingLegacy);
      await refresh();
      setStatus(
        t(
          "Local expenses imported. Your original device copy is kept.",
          "本地账目已导入，原始设备副本仍保留。",
        ),
      );
    } catch {
      setError(
        t(
          "Import failed. Your local expenses are still on this device.",
          "导入失败，本地账目仍保留在此设备。",
        ),
      );
    } finally {
      setImporting(false);
    }
  }
  return (
    <>
      <PageHeading
        eyebrow={t("THE LITTLE THINGS, ACCOUNTED FOR", "每一笔，都记在这里")}
        title={t("Expenses", "支出记录")}
        subtitle={t("Spend together. Keep it simple.", "一起旅行，轻松记账。")}
        action={
          <button
            disabled={loading || !!error || !online || !travellersReady}
            className="button primary"
            onClick={() => setEditing(null)}
          >
            <Plus size={18} />
            {t("Add expense", "添加支出")}
          </button>
        }
      />
      <LedgerScopeControl scope={scope} onChange={switchScope} disabled={editing !== undefined || deleting || importing} />
      {personal && <PersonalPrivacy />}
      <div className="ledger-toolbar">
        <div>
          <span className="confirmed">
            {personal ? t("Personal ledger", "个人账本") : t("Private shared ledger", "成员共享账本")}
          </span>
          <p className="auth-email muted">{session?.user.email}</p>
        </div>
        <div className="ledger-actions">
          <button
            className="button small"
            disabled={refreshing || !online}
            onClick={() => void refresh()}
          >
            <RefreshCw size={16} />
            {t("Refresh", "刷新")}
          </button>
          <button
            className="button small"
            disabled={
              loading || refreshing || !!error || !online || !travellersReady
            }
            onClick={downloadBackup}
          >
            <Download size={16} />
            {t("Export backup", "导出备份")}
          </button>
          <SignOut />
        </div>
      </div>
      {travellersError && (
        <p className="error" role="alert">
          {t("Couldn't load traveller names.", "无法读取旅伴昵称。")}{" "}
          <button className="text-link" onClick={reloadTravellers}>
            {t("Try again", "重试")}
          </button>
        </p>
      )}
      {!online && (
        <p className="soft-panel ledger-notice" role="status">
          {t(
            "Reconnect to view and record shared expenses. Offline entries aren't saved.",
            "请联网后查看和记录共享账目，离线时无法保存。",
          )}
        </p>
      )}
      {!personal && pendingLegacy.length > 0 && !loading && !error && (
        <section className="soft-panel ledger-notice">
          <p>
            {t(
              `${pendingLegacy.length} expenses from the earlier version are saved on this device. Import them to share with trip members.`,
              `此设备保留了旧版本的${pendingLegacy.length}笔账目，导入后旅行成员即可共享。`,
            )}
          </p>
          <button
            className="button small"
            disabled={importing || !online}
            onClick={() => void importLegacy()}
          >
            <Upload size={16} />
            {t("Import local expenses", "导入本地账目")}
          </button>
        </section>
      )}
      {!personal && legacyError && (
        <p className="muted small-copy">
          {t(
            "Earlier device records couldn't be read; they haven't been removed.",
            "无法读取旧版本的本地账目，原记录未被删除。",
          )}
        </p>
      )}
      {status && <p role="status">{status}</p>}
      {personal && online && !error && !loading && (
        <div className="personal-expense-total">
          <div><span>{t("Personal spending", "个人支出合计")}</span>
            <strong>{money(convertedExpenseTotal(expenses, "JPY"), "JPY", lang)}</strong>
            {(summary.totals.NZD > 0 || summary.totals.CNY > 0) && <small>{t("Reference conversion", "参考折算")} · {money(convertedExpenseTotal(expenses, "CNY"), "CNY", lang)}</small>}
          </div><span>{expenses.length} {t("expenses", "笔支出")}</span>
        </div>
      )}
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          ["list", "List", "列表"],
          ["summary", "Summary", "汇总"],
          ["split", "Split", "结算"],
        ].filter(([id]) => !personal || id !== "split").map(([id, en, zh]) => ({ id, label: t(en, zh) }))}
      />
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {loading ? (
        <p>{t("Loading expenses…", "正在读取支出…")}</p>
      ) : (
        <>
          {online && !error && tab === "list" && (
            <>
              <div className="expense-filters expense-filters-compact">
                <div className="expense-toolbar">
                  <label className="expense-quick-search">
                    <Search size={17} aria-hidden="true" />
                    <input type="search" aria-label={t("Search expenses", "搜索支出")} value={expenseSearch}
                      onChange={event => setExpenseSearch(event.target.value)}
                      placeholder={t("Search expenses", "搜索支出")} />
                  </label>
                  <span className="expense-sort-field">
                    <select aria-label={t("Sort expenses", "支出排序")} value={expenseSort}
                      onChange={event => setExpenseSort(event.target.value as ExpenseSort)}>
                      <option value="date-desc">{t("Date ↓", "日期最新")}</option>
                      <option value="date-asc">{t("Date ↑", "日期最早")}</option>
                      <option value="added-desc">{t("Added ↓", "添加最新")}</option>
                      <option value="added-asc">{t("Added ↑", "添加最早")}</option>
                      <option value="amount-desc">{t("Amount ↓", "金额最高")}</option>
                      <option value="amount-asc">{t("Amount ↑", "金额最低")}</option>
                    </select>
                    <ChevronDown size={14} aria-hidden="true" />
                  </span>
                  <button type="button" className="expense-filter-toggle" aria-expanded={filtersOpen}
                    aria-controls={filterGroup + "-panel"} onClick={() => setFiltersOpen(open => !open)}>
                    <SlidersHorizontal size={16} aria-hidden="true" />
                    <span>{t("Filter", "筛选")}</span>
                    {activeFilterCount > 0 && <span className="expense-filter-count">{activeFilterCount}</span>}
                  </button>
                </div>
                {filtersOpen && <div className="expense-filter-panel" id={filterGroup + "-panel"}>
                  <div className="expense-filter-panel-heading">
                    <strong>{t("Filters", "筛选条件")}</strong>
                    <button type="button" className="text-link" disabled={!activeFilterCount} onClick={clearFilterConditions}>
                      {t("Reset", "重置")}
                    </button>
                  </div>
                  <div className="expense-filter-grid">
                  <MultiFilter group={filterGroup} label={t("Expense date", "消费日期")}
                    allLabel={t("All dates", "全部日期")} selected={dateFilter} onChange={setDateFilter} options={dateOptions} />
                  <MultiFilter
                    group={filterGroup}
                    label={t("Category", "类别")}
                    allLabel={t("All categories", "全部类别")}
                    selected={categoryFilter}
                    onChange={setCategoryFilter}
                    options={categories.map(({ id, en, zh }) => ({
                      key: id,
                      label: t(en, zh),
                    }))}
                  />
                  {!personal && <MultiFilter
                    group={filterGroup}
                    label={t("Paid by", "付款人")}
                    allLabel={t("All people", "所有人")}
                    selected={payerFilter}
                    onChange={setPayerFilter}
                    options={travellers.map(({ id, displayName }) => ({
                      key: id,
                      label: displayName,
                    }))}
                  />}
                  <MultiFilter
                    group={filterGroup}
                    label={t("Currency", "币种")}
                    allLabel={t("All currencies", "全部币种")}
                    selected={currencyFilter}
                    onChange={setCurrencyFilter}
                    options={personal && !summary.totals.NZD ? currencyOptions.filter(c => c.key !== "NZD") : currencyOptions}
                  />
                  {!personal && <div className="expense-filter-wide"><MultiFilter
                    group={filterGroup}
                    label={t("Linked item", "关联项目")}
                    allLabel={t("All itinerary items", "全部关联项目")}
                    selected={linkedItems}
                    onChange={setLinkedItems}
                    options={[
                      {
                        key: "unlinked",
                        label: t("Unlinked expenses", "未关联行程"),
                      },
                      ...linkedOptions,
                    ]}
                  /></div>}
                  </div>
                </div>}
                <div className="expense-filter-status">
                  <span className="muted" role="status">{filtered.length === expenses.length ? filtered.length : `${filtered.length} / ${expenses.length}`} {t("expenses", "笔支出")}</span>
                  {hasFilters && <button type="button" className="text-link" onClick={resetFilters}>{t("Reset all", "全部重置")}</button>}
                </div>
              </div>
              <div className="panel expense-list">
                {filtered.map((e) => {
                  const cat = categories.find((c) => c.id === e.category)!;
                  return (
                    <article className={`expense-row${personal ? " personal-expense-row" : ""}`} key={e.id}>
                      <time>
                        {dateLabel(e.date, lang, {
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <div className="expense-category-icon">
                        <cat.icon size={21} />
                      </div>
                      <div className="expense-description">
                        <strong>{e.description}</strong>
                        {expenseSort.startsWith("added") && e.createdAt && Number.isFinite(Date.parse(e.createdAt)) && (
                          <span>{t("Added: ", "添加于：")}{new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-NZ", { timeZone: "Asia/Tokyo", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(e.createdAt))}</span>
                        )}
                        <span>
                          {t(cat.en, cat.zh)}
                          {e.note && " · " + e.note}
                        </span>
                        {!personal && <span>
                          {t("Split between: ", "分摊人：")}
                          {e.participantIds.length
                            ? e.participantIds.map(id => e.shares ? `${name(id)} ${money(splitAmounts(e)[id] ?? 0, e.currency, lang)}` : name(id)).join(t(", ", "、"))
                            : t("None", "无")}
                        </span>}
                        {getExpenseTarget(e.linkedItemId) && (
                          <Link
                            className="expense-link"
                            to={getExpenseTarget(e.linkedItemId)!.href}
                          >
                            {getExpenseTarget(e.linkedItemId)!.title[lang]}
                            {e.itemPaidInFull
                              ? ` · ${t("Paid in full", "已付清")}`
                              : ""}
                          </Link>
                        )}
                      </div>
                      {!personal && <span
                        className="person-badge"
                        style={{
                          background: travellers.find((p) => p.id === e.paidBy)
                            ?.color,
                        }}
                      >
                        {name(e.paidBy)}
                      </span>}
                      <div className="expense-amount">
                        <strong>{money(e.amount, e.currency, lang)}</strong>
                        {!personal && <small>{e.currency}</small>}
                      </div>
                      <div className="expense-actions">
                        <button
                          className="icon-button"
                          aria-label={t("Edit ", "编辑 ") + e.description}
                          onClick={() => setEditing(e)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="icon-button"
                          aria-label={t("Delete ", "删除 ") + e.description}
                          onClick={() => setDeleteId(e.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {deleteId === e.id && (
                        <div className="delete-confirm">
                          <span>
                            {t("Delete this expense?", "删除这笔支出？")}
                          </span>
                          <button
                            className="button small"
                            onClick={() => setDeleteId(undefined)}
                          >
                            {t("Cancel", "取消")}
                          </button>
                          <button
                            className="button danger small"
                            onClick={() => remove(e.id)}
                            disabled={deleting || !online}
                          >
                            {t("Delete", "删除")}
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })}
                {!filtered.length && (
                  <EmptyState
                    icon={<Wallet size={30} />}
                    title={
                      expenses.length
                        ? t("No matching expenses", "没有符合条件的支出")
                        : t(
                            "Every adventure starts fresh",
                            "每段旅程，从这里开始",
                          )
                    }
                  >
                    <p>
                      {t(
                        personal ? "Record your own spending here. It will not be included in the shared ledger." : "Record actual spending as you go. Your first expense will appear here.",
                        personal ? "在这里记录自己的消费，不会计入共同账本。" : "随手记录实际花费，你的第一笔支出会出现在这里。",
                      )}
                    </p>
                    {!expenses.length && (
                      <button
                        className="button primary"
                        disabled={!online || !travellersReady || !!error}
                        onClick={() => setEditing(null)}
                      >
                        <Plus size={16} />
                        {t("Add your first expense", "添加第一笔支出")}
                      </button>
                    )}
                  </EmptyState>
                )}
              </div>
            </>
          )}
          {online && !error && tab === "summary" && (
            <>
              <CategorySpending key={scope} expenses={expenses} lang={lang} personal={personal} />
              <div className="currency-totals">
                {(["JPY", "NZD", "CNY"] as Currency[]).filter(c => !personal || c !== "NZD" || summary.totals.NZD > 0).map((c) => (
                  <div className="soft-panel" key={c}>
                    <span className="eyebrow">
                      {c} · {t("ORIGINAL TOTAL", "原币金额")}
                    </span>
                    <h2>{money(summary.totals[c], c, lang)}</h2>
                  </div>
                ))}
              </div>
              {!personal && <>
              <h2 className="section-title">{t("By traveller", "按旅行者")}</h2>
              <div className="balance-table">
                <div className="balance-head">
                  <span>{t("Traveller", "旅行者")}</span>
                  <span>{t("Paid", "已付")}</span>
                  <span>{t("Share owed", "应摊")}</span>
                  <span>{t("Net balance", "净额")}</span>
                </div>
                {summary.balances.map((b) => (
                  <div className="balance-row" key={b.id}>
                    <strong>{b.displayName}</strong>
                    <span>{money(b.paid, "CNY", lang)}</span>
                    <span>{money(b.owed, "CNY", lang)}</span>
                    <strong className={b.net > 0 ? "positive" : ""}>
                      {b.net > 0 ? "+" : ""}
                      {money(b.net, "CNY", lang)}
                    </strong>
                  </div>
                ))}
              </div>
              <p className="muted small-copy">
                {t(
                  "Positive balances receive money; negative balances pay. All figures above are in CNY.",
                  "正数表示应收，负数表示应付。以上金额均为人民币。",
                )}
              </p></>}
            </>
          )}
          {!personal && online && !error && tab === "split" && (
            <TripTransfers expenses={expenses} />
          )}
          {!personal && online && !error && (
            <div className="expense-total">
              <div>
                <span>{t("Total trip spending", "旅行总支出")}</span>
                <small>
                  {t(
                    "All expenses · Reference conversion",
                    "所有支出 · 参考折算",
                  )}
                </small>
              </div>
              <div className="expense-total-values">
                <strong>
                  {money(convertedExpenseTotal(expenses, "JPY"), "JPY", lang)}
                </strong>
                <div className="expense-total-cny">
                  <span>{t("Approx. in Chinese yuan", "折合人民币")}</span>
                  <strong>
                    {money(convertedExpenseTotal(expenses, "CNY"), "CNY", lang)}
                  </strong>
                </div>
              </div>
            </div>
          )}
          <p className="fx-note">
            {t("Manual planning rates", "手动参考汇率")}:
            <br />
            JP¥100 ≈ NZ${(100 * exchangeRates.rates.JPY / exchangeRates.rates.NZD).toFixed(4)}
            <br />
            JP¥100 ≈ CN¥{(100 * exchangeRates.rates.JPY / exchangeRates.rates.CNY).toFixed(4)}
            <br />
            {t(
              "Rates reflect the approximate market averages around each currency's payment period.",
              "汇率参考各币种付款期间的平均水平。",
            )}
          </p>
        </>
      )}
      {editing !== undefined && (
        <ExpenseForm
          key={editing?.id ?? requestedTarget?.id ?? "new"}
          expense={editing}
          initialScope={scope}
          initialTarget={personal ? undefined : requestedTarget}
          onClose={closeForm}
          onSaved={async (savedScope) => {
            closeForm();
            if (savedScope !== scope) switchScope(savedScope);
            else await refresh();
          }}
        />
      )}
    </>
  );
}
function ExpenseForm({
  expense,
  initialScope,
  initialTarget,
  onClose,
  onSaved,
}: {
  expense: Expense | null;
  initialScope: LedgerScope;
  initialTarget?: ExpenseTarget;
  onClose: () => void;
  onSaved: (scope: LedgerScope) => Promise<void>;
}) {
  const { t, lang, travellers } = useApp();
  const { member } = useAuth();
  const [formScope, setFormScope] = useState<LedgerScope>(initialScope);
  const personal = formScope === "personal";
  const [linkedItemId, setLinkedItemId] = useState(
    expense?.linkedItemId ?? initialTarget?.id ?? "",
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState<{ key: string; matches: Expense[] }>();
  useEffect(() => {
    if (duplicateWarning) dialog.current?.querySelector(".dialog-footer")?.scrollIntoView({ block: "nearest" });
  }, [duplicateWarning]);
  const [currency, setCurrency] = useState<Currency>(
    expense?.currency ?? "JPY",
  );
  const [description, setDescription] = useState(
    expense?.description ?? initialTarget?.title[lang] ?? "",
  );
  const [amount, setAmount] = useState(expense?.amount?.toString() ?? "");
  const [category, setCategory] = useState<ExpenseCategory>(
    expense?.category ?? initialTarget?.category ?? "food",
  );
  const [date, setDate] = useState(expense?.date ?? japanDate());
  const [scanning, setScanning] = useState(false);
  const [receiptFields, setReceiptFields] = useState<ReceiptFields>({});
  const [currencyNotice, setCurrencyNotice] = useState("");
  function requirePersonalCurrency() {
    setCurrency("CNY");
    setAmount("");
    setCurrencyNotice(t("Personal expenses support JPY and CNY only. Enter the amount in the selected currency.", "个人支出仅支持日元和人民币，请填写对应币种的金额。"));
  }
  const [receiptLinkSuggestion, setReceiptLinkSuggestion] =
    useState<ReturnType<typeof suggestReceiptTarget>>();
  const [autoLinked, setAutoLinked] = useState(false);
  const linkTouched = useRef(false);
  function clearAutoLink() {
    setReceiptLinkSuggestion(undefined);
    if (autoLinked) {
      setLinkedItemId("");
      setAutoLinked(false);
    }
  }
  function startReceiptScan(active: boolean) {
    setScanning(active);
    if (!active) return;
    setCalculatorId(undefined);
    setDuplicateWarning(undefined);
    clearAutoLink();
    // A new receipt must not retain stale values recognised from the previous one.
    if (receiptFields.description)
      setDescription(initialTarget?.title[lang] ?? "");
    if (receiptFields.amount !== undefined) setAmount("");
    if (receiptFields.currency) setCurrency("JPY");
    if (receiptFields.date) setDate(japanDate());
    if (receiptFields.category && !initialTarget) setCategory("food");
    setReceiptFields({});
    setCurrencyNotice("");
  }
  function fillReceipt(rawFields: ReceiptFields) {
    const fields = classifyReceipt(rawFields);
    if (fields.description) setDescription(fields.description);
    if (personal && fields.currency === "NZD") {
      requirePersonalCurrency();
    } else {
      if (fields.amount !== undefined) setAmount(String(fields.amount));
      if (fields.currency) setCurrency(fields.currency);
      setCurrencyNotice("");
    }
    if (fields.date) setDate(fields.date);
    if (fields.category && !initialTarget) setCategory(fields.category);
    setReceiptFields(personal && fields.currency === "NZD" ? { ...fields, amount: undefined, currency: undefined } : fields);
    if (!personal && !initialTarget && !linkTouched.current) {
      const suggestion = suggestReceiptTarget(fields);
      if (suggestion) {
        setReceiptLinkSuggestion(suggestion);
        if (suggestion.autoSelect) {
          setLinkedItemId(suggestion.target.id);
          setAutoLinked(true);
        }
      }
    }
  }
  function clearReceiptField(field: keyof ReceiptFields) {
    setReceiptFields((previous) => ({ ...previous, [field]: undefined }));
    if (field === "description" || field === "date" || field === "category")
      clearAutoLink();
  }
  const [participants, setParticipants] = useState(
    expense?.participantIds ?? travellers.map((t) => t.id),
  );
  const [splitMode, setSplitMode] = useState<"equal" | "custom">(expense?.shares && Object.keys(expense.shares).length ? "custom" : "equal");
  const [customAmounts, setCustomAmounts] = useState<Record<string, number>>(() => expense ? splitAmounts(expense) : {});
  const [calculatorId, setCalculatorId] = useState<string>();
  const calculatorAnchor = useRef<HTMLElement | null>(null);
  const [targetPickerOpen, setTargetPickerOpen] = useState(false);
  const ids = travellers.map(person => person.id);
  const customSplit = validateCustomSplit(Number(amount), currency, ids, customAmounts);
  const calculatorPerson = travellers.find(person => person.id === calculatorId);
  const previousCurrency = useRef(currency);
  useEffect(() => {
    if (previousCurrency.current !== currency) {
      previousCurrency.current = currency;
      setCalculatorId(undefined);
      setCustomAmounts({});
    }
  }, [currency]);
  function changeSplitMode(mode: "equal" | "custom") {
    if (mode === splitMode) return;
    setError("");
    setCalculatorId(undefined);
    if (mode === "custom") {
      setCustomAmounts(splitAmounts({
        amount: Number(amount), currency, participantIds: participants,
      }));
    } else if (customSplit.participantIds.length) {
      setParticipants(customSplit.participantIds);
    }
    setSplitMode(mode);
  }
  const amountNumber = (value: number) => new Intl.NumberFormat(lang === "zh" ? "zh-CN" : "en-NZ", {
    maximumFractionDigits: currencyDigits(currency),
    minimumFractionDigits: currencyDigits(currency),
  }).format(value);
  const splitSymbol = currency === "JPY" ? "JP¥" : currency === "CNY" ? "CN¥" : "NZ$";
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    // Focus the heading rather than the close button when opening a new expense.
    if (!expense)
      el?.querySelector<HTMLElement>("#expense-title")?.focus({
        preventScroll: true,
      });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = previous;
    };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (scanning || saving || calculatorId || targetPickerOpen) return;
    if (!navigator.onLine) {
      setError(t("You're offline. Reconnect and try saving again.", "目前没有网络，请联网后再保存。"));
      return;
    }
    const f = new FormData(event.currentTarget);
    const amount = Number(f.get("amount"));
    if (!personal && splitMode === "equal" && !participants.length) {
      setError(t("Select at least one participant.", "请至少选择一位参与者。"));
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1e9) {
      setError(
        t(
          "Enter an amount between 0 and 1 billion.",
          "请输入大于0且不超过10亿的金额。",
        ),
      );
      return;
    }
    const scale = 10 ** currencyDigits(currency);
    if (Math.abs(amount * scale - Math.round(amount * scale)) > 0.0001) {
      setError(t("Check the currency precision.", currency === "JPY" ? "日元金额请输入整数。" : "金额最多两位小数。"));
      return;
    }
    if (!personal && splitMode === "custom" && !customSplit.valid) {
      setError(t("The split amounts must add up to the bill total.", "每人的分摊金额合计必须等于账单总额。"));
      return;
    }
    if (!member?.traveller_id) {
      setError(t("Sign in again before saving.", "请重新登录后保存。"));
      return;
    }
    const repository = personal ? personalExpenseRepository(member.traveller_id) : expenseRepository;
    setSaving(true);
    setError("");
    const keepOldWeights = !personal && splitMode === "custom" && !!expense?.shares &&
      amount === expense.amount && currency === expense.currency &&
      ids.every(id => (customAmounts[id] ?? 0) === (splitAmounts(expense)[id] ?? 0));
    const data: Expense = {
      id: expense?.id ?? crypto.randomUUID(),
      category: f.get("category") as ExpenseCategory,
      description: String(f.get("description")).trim(),
      amount,
      currency,
      paidBy: personal ? member.traveller_id : String(f.get("paidBy")),
      date: String(f.get("date")),
      participantIds: personal ? [member.traveller_id] : splitMode === "custom" ? (keepOldWeights ? expense!.participantIds : customSplit.participantIds) : participants,
      note: String(f.get("note")).trim(),
      linkedItemId: personal ? undefined : linkedItemId || undefined,
      // Keep any historical paid-in-full mark when editing the same linked item;
      // a new expense or a different link never creates a new completion mark.
      itemPaidInFull:
        !personal && !!linkedItemId &&
        linkedItemId === expense?.linkedItemId &&
        !!expense.itemPaidInFull,
      version: expense?.version,
      shares: !personal && splitMode === "custom" ?
        (keepOldWeights ? expense!.shares : customSplit.shares) : undefined,
    };
    if (!data.description) {
      setError(t("Add a description.", "请填写说明。"));
      setSaving(false);
      return;
    }
    try {
      // Refresh before checking so expenses entered by another traveller are included.
      // Unchanged edits (e.g. correcting a note) need no duplicate prompt.
      const mayBeDuplicate = !expense ||
        expense.amount !== data.amount || expense.currency !== data.currency ||
        expense.date !== data.date || expense.description !== data.description ||
        expense.paidBy !== data.paidBy || expense.linkedItemId !== data.linkedItemId;
      if (mayBeDuplicate) {
        const matches = possibleDuplicateExpenses(data, await repository.getExpenses());
        const key = JSON.stringify([
          data.date, data.currency, data.amount, data.description, data.paidBy, data.linkedItemId,
          matches.map((e) => [e.id, e.version, e.date, e.description, e.paidBy]),
        ]);
        if (matches.length && key !== duplicateWarning?.key) {
          setDuplicateWarning({ key, matches });
          setSaving(false);
          return;
        }
      }
      await (expense
        ? repository.updateExpense(data)
        : repository.addExpense(data));
      await onSaved(formScope);
    } catch (err) {
      setError(
        err instanceof ExpenseConflictError
          ? t(
              "Another member changed this expense. Close this form, refresh the list and edit the latest version.",
              "其他成员已修改这笔账目，请关闭表单、刷新列表后再编辑。",
            )
          : t(
              "Couldn't save. Check your connection and member access, then retry.",
              "保存失败，请检查网络和成员权限后重试。",
            ),
      );
      setSaving(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="expense-dialog"
      aria-labelledby="expense-title"
      // A native camera/file-picker cancellation can bubble to this dialog
      // (or be delivered to it on mobile). Only the explicit close/cancel
      // buttons may discard an unsaved expense.
      onCancel={(e) => e.preventDefault()}
    >
      <form onSubmit={submit} onChange={event => { if(event.currentTarget.contains(event.target as Node)) setDuplicateWarning(undefined); }}>
        <div className="dialog-header">
          <div>
            <span className="eyebrow">JAPAN 2026</span>
            <h2 id="expense-title" tabIndex={-1}>
              {expense
                ? t("Edit expense", "编辑支出")
                : t("Add an expense", "添加支出")}
            </h2>
          </div>
          <button
            type="button"
            disabled={saving}
            className="icon-button expense-close"
            aria-label={t("Close", "关闭")}
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>
        {!expense && !initialTarget && <LedgerScopeControl scope={formScope} disabled={saving || scanning} onChange={next => {
          setFormScope(next);
          if (next === "personal" && currency === "NZD") {
            requirePersonalCurrency();
            setReceiptFields(previous => ({ ...previous, amount: undefined, currency: undefined }));
          } else {
            setCurrencyNotice("");
          }
          setCalculatorId(undefined);
          setTargetPickerOpen(false);
          setError("");
          setDuplicateWarning(undefined);
          clearAutoLink();
          setLinkedItemId("");
          linkTouched.current = false;
        }} />}
        {personal && <PersonalPrivacy />}
        {!expense && (
          <ReceiptScanner
            onResult={fillReceipt}
            onScanning={startReceiptScan}
            disabled={saving}
          />
        )}
        <label>
          {t("Description", "说明")}
          <input
            name="description"
            required
            maxLength={120}
            value={description}
            data-receipt-filled={receiptFields.description ? "true" : undefined}
            onChange={(e) => {
              setDescription(e.target.value);
              clearReceiptField("description");
            }}
            placeholder={t(
              "e.g. Lunch at Sankaku Market",
              "例如：三角市场午餐",
            )}
            autoFocus={!!expense}
          />
        </label>
        <div className="form-row">
          <label>
            {t("Amount", "金额")}
            <input type="hidden" name="amount" value={amount}/>
            <button type="button" className="money-field-trigger" data-amount-trigger="true" aria-haspopup="dialog" aria-expanded={calculatorId === "total"}
              aria-label={t("Amount", "金额")} disabled={saving || scanning}
              data-receipt-filled={receiptFields.amount !== undefined ? "true" : undefined}
              onClick={event=>{calculatorAnchor.current=event.currentTarget;setCalculatorId("total");}}>
              {amount ? amountNumber(Number(amount)) : <span className="muted">0</span>}
            </button>
          </label>
          <label>
            {t("Currency", "币种")}
            <select
              value={currency}
              data-receipt-filled={receiptFields.currency ? "true" : undefined}
              onChange={(e) => {
                setCurrency(e.target.value as Currency);
                clearReceiptField("currency");
              }}
            >
              {currencies.filter(c => !personal || c !== "NZD" || expense?.currency === "NZD").map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        {currencyNotice && <p className="muted small-copy" role="status">{currencyNotice}</p>}
        <div className="form-row">
          <label>
            {t("Category", "类别")}
            <select
              name="category"
              value={category}
              data-receipt-filled={
                receiptFields.category && !initialTarget ? "true" : undefined
              }
              onChange={(e) => {
                setCategory(e.target.value as ExpenseCategory);
                clearReceiptField("category");
              }}
            >
              {categories.map((c) => (
                <option value={c.id} key={c.id}>
                  {t(c.en, c.zh)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Date", "日期")}
            <input
              type="date"
              name="date"
              required
              value={date}
              data-receipt-filled={receiptFields.date ? "true" : undefined}
              onChange={(e) => {
                setDate(e.target.value);
                clearReceiptField("date");
              }}
            />
          </label>
        </div>
        {!personal && <>
        <label>
          {t(
            "Link to itinerary / accommodation (optional)",
            "关联行程／住宿（可选）",
          )}
          <button type="button" className="money-field-trigger linked-target-trigger" aria-haspopup="dialog" aria-expanded={targetPickerOpen} aria-label={t("Linked item", "关联项目")} disabled={saving || scanning}
            data-receipt-filled={autoLinked ? "true" : undefined} onClick={()=>setTargetPickerOpen(true)}>
            <span>{getExpenseTarget(linkedItemId) ? `${dateLabel(getExpenseTarget(linkedItemId)!.date,lang,{month:"short",day:"numeric"})} · ${getExpenseTarget(linkedItemId)!.title[lang]}` : t("No linked item","不关联项目")}</span>
            <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true"/>
          </button>
          {autoLinked && (
            <small className="receipt-link-note">
              {t("AI matched · editable", "AI 已关联 · 可修改")}
            </small>
          )}
        </label>
        {!linkedItemId &&
          receiptLinkSuggestion &&
          !receiptLinkSuggestion.autoSelect && (
            <button
              type="button"
              className="receipt-link-suggestion"
              onClick={() => {
                linkTouched.current = true;
                setLinkedItemId(receiptLinkSuggestion.target.id);
                setReceiptLinkSuggestion(undefined);
              }}
            >
              <span className="receipt-suggestion-copy">
                <small>
                  {t("AI suggestion", "AI 建议")} ·{" "}
                  {receiptLinkSuggestion.dateMatches
                    ? ""
                    : t("Planned ", "原计划 ")}
                  {dateLabel(receiptLinkSuggestion.target.date, lang, {
                    month: "short",
                    day: "numeric",
                  })}
                </small>
                <span>{receiptLinkSuggestion.target.title[lang]}</span>
              </span>
              <span className="receipt-suggestion-action">
                {t("Link", "关联")} <ArrowRight size={14} aria-hidden />
              </span>
            </button>
          )}
        <label>
          {t("Paid by", "付款人")}
          <select
            name="paidBy"
            defaultValue={
              expense?.paidBy ?? member?.traveller_id ?? travellers[0].id
            }
          >
            {travellers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.displayName}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="expense-split">
          <legend>{t("Split method", "分账方式")}</legend>
          <div className="split-mode" role="group" aria-label={t("Split method", "分账方式")}>
            <button type="button" aria-pressed={splitMode === "equal"} disabled={saving || scanning} onClick={()=>changeSplitMode("equal")}>{t("Split equally", "平均分账")}</button>
            <button type="button" aria-pressed={splitMode === "custom"} disabled={saving || scanning} onClick={()=>changeSplitMode("custom")}>{t("By amount", "按金额分账")}</button>
          </div>
          {splitMode === "equal" ? <div className="participant-list">
            {travellers.map((p) => (
              <label key={p.id}>
                <input
                  type="checkbox"
                  checked={participants.includes(p.id)}
                  onChange={() =>
                    setParticipants((ids) =>
                      ids.includes(p.id)
                        ? ids.filter((i) => i !== p.id)
                        : [...ids, p.id],
                    )
                  }
                />
                {p.displayName}
              </label>
            ))}
          </div> : <>
            <div className="custom-split-people">
              {travellers.map(person => <div key={person.id} className="custom-split-person">
                <span className="custom-split-avatar" style={{background: person.color}} aria-hidden="true">{person.displayName.trim().slice(0,1).toUpperCase()}</span>
                <span className="custom-split-name">{person.displayName}</span>
                <button type="button" className="custom-split-amount" aria-haspopup="dialog" aria-expanded={calculatorId === person.id} aria-pressed={calculatorId === person.id} aria-label={t("Change amount for ", "修改金额：")+person.displayName} disabled={saving || scanning}
                  onClick={event=>{calculatorAnchor.current=event.currentTarget;setCalculatorId(person.id);}}>
                  <span>{splitSymbol}</span><strong>{amountNumber(customAmounts[person.id] ?? 0)}</strong>
                </button>
              </div>)}
            </div>
            <div className={`custom-split-status${customSplit.valid ? " matched" : ""}`} role="status">
              <span>{t("Allocated", "已分配")} {money(customSplit.allocated,currency,lang)} / {amountNumber(Number(amount) || 0)}</span>
              <strong>{customSplit.valid ? t("✓ Matched", "✓ 金额一致") : customSplit.remaining < 0 ? t("Over by ", "超出 ")+money(-customSplit.remaining,currency,lang) : t("Remaining ", "剩余 ")+money(customSplit.remaining,currency,lang)}</strong>
            </div>
          </>}
        </fieldset>
        </>}
        <label>
          {t("Note (optional)", "备注（可选）")}
          <input name="note" maxLength={300} defaultValue={expense?.note} />
        </label>
        {personal && <p className="personal-privacy"><UserRound size={15} />{t("Paid by: yourself", "付款人：自己")}</p>}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        {duplicateWarning && (
          <section className="expense-duplicate-warning" role="alert">
            <div className="expense-duplicate-heading">
              <AlertTriangle size={16} aria-hidden="true" />
              <strong>{t("Possible duplicate", "可能重复记账")}</strong>
            </div>
            <p>{t("Check whether you've already recorded this expense.", "这笔支出可能已经记过，请再确认一下。")}</p>
            <ul>
              {duplicateWarning.matches.slice(0, 3).map((match) => (
                <li key={match.id}>
                  <div><strong>{match.description}</strong><strong>{money(match.amount, match.currency, lang)}</strong></div>
                  <small>{dateLabel(match.date, lang, { month: "short", day: "numeric" })} · {travellers.find((person) => person.id === match.paidBy)?.displayName ?? match.paidBy}</small>
                </li>
              ))}
            </ul>
            {duplicateWarning.matches.length > 3 && <small>{t("More matching expenses: ", "其他相同金额的记录：")}{duplicateWarning.matches.length - 3}</small>}
          </section>
        )}
        <div className="dialog-footer">
          <button
            type="button"
            className="button"
            disabled={saving}
            onClick={duplicateWarning ? () => {
              setDuplicateWarning(undefined);
              dialog.current?.querySelector<HTMLButtonElement>('[data-amount-trigger]')?.focus();
            } : onClose}
          >
            {duplicateWarning ? t("Review", "返回检查") : t("Cancel", "取消")}
          </button>
          <button
            className="button primary"
            disabled={saving || scanning || !!calculatorId || targetPickerOpen}
            type="submit"
          >
            {saving ? t("Saving…", "保存中…") : duplicateWarning ? t("Save anyway", "仍然保存") : t("Save expense", "保存支出")}
          </button>
        </div>
      </form>
      {calculatorId === "total" && <SplitCalculator key={"total"+currency} name={t("Amount","金额")} value={Number(amount)||0} currency={currency} amountAnchor={calculatorAnchor.current}
        onClose={()=>setCalculatorId(undefined)} onConfirm={value=>{
          setAmount(String(value)); clearReceiptField("amount"); setCalculatorId(undefined); setError(""); setDuplicateWarning(undefined);
        }}/>}
      {calculatorPerson && !personal && <SplitCalculator key={calculatorPerson.id+currency} name={calculatorPerson.displayName} value={customAmounts[calculatorPerson.id] ?? 0} currency={currency} amountAnchor={calculatorAnchor.current}
        onClose={()=>setCalculatorId(undefined)} onConfirm={value=>{
          setCustomAmounts(previous=>({...previous,[calculatorPerson.id]:value})); setCalculatorId(undefined); setError(""); setDuplicateWarning(undefined);
        }}/>}
      {targetPickerOpen && !personal && <ExpenseTargetPicker value={linkedItemId} expenseDate={date} onClose={()=>setTargetPickerOpen(false)} onSelect={id=>{
        linkTouched.current=true; setAutoLinked(false); setReceiptLinkSuggestion(undefined); setLinkedItemId(id); setDuplicateWarning(undefined);
      }}/>}
    </dialog>
  );
}
