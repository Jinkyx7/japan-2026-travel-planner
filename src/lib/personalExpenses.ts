import type { Expense } from "../types";
import type { Database } from "../types/database";

type Row = Database["public"]["Tables"]["trip_personal_expenses"]["Row"];
export type LedgerScope = "shared" | "personal";

// Personal data lives in a separate table. RLS checks auth.uid(), not this
// display-name/ traveller argument. Never query it via the shared repository.
export function personalExpenseFromRow(row: Row, travellerId: string): Expense {
  return {
    id: row.id, description: row.description, amount: Number(row.amount),
    currency: row.currency as Expense["currency"],
    category: row.category as Expense["category"],
    date: row.date, createdAt: row.created_at, note: row.note, version: row.version,
    paidBy: travellerId, participantIds: [travellerId],
  };
}
export function personalExpenseToRow(expense: Expense) {
  return {
    id: expense.id, description: expense.description, amount: expense.amount,
    currency: expense.currency, category: expense.category, date: expense.date,
    note: expense.note ?? "",
  };
}
