import type { ReceiptFields } from "./receipt";
import type { Currency, ExpenseCategory } from "../types";

export function validateVisionReceipt(value: unknown): ReceiptFields {
  if (!value || typeof value !== "object") return {};
  const v = value as Record<string, unknown>;
  if (v.status !== "paid" && v.status !== "receipt") return {};
  const currency = ["JPY", "CNY", "NZD"].includes(v.currency as string)
    ? (v.currency as Currency)
    : undefined;
  const amount = v.amount;
  const category = [
    "food",
    "transport",
    "accommodation",
    "shopping",
    "activities",
    "other",
  ].includes(v.category as string)
    ? (v.category as ExpenseCategory)
    : undefined;
  const description =
    typeof v.description === "string"
      ? v.description
          .trim()
          .replace(/[\u0000-\u001f\u007f]/g, " ")
          .slice(0, 120)
      : "";
  let date: string | undefined;
  if (typeof v.date === "string" && /^20\d{2}-\d{2}-\d{2}$/.test(v.date)) {
    const d = new Date(v.date + "T00:00:00Z");
    if (!Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v.date)
      date = v.date;
  }
  return {
    ...(description ? { description } : {}),
    ...(currency ? { currency } : { currencyWarning: true }),
    ...(currency &&
    typeof amount === "number" &&
    Number.isFinite(amount) &&
    amount > 0 &&
    amount <= 1e9 &&
    (currency === "JPY"
      ? Number.isInteger(amount)
      : Math.abs(amount * 100 - Math.round(amount * 100)) < 0.000001)
      ? { amount }
      : {}),
    ...(date ? { date } : {}),
    ...(category ? { category } : {}),
  };
}
