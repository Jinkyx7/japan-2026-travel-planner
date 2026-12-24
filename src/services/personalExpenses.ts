import type { Expense } from "../types";
import { requireSupabase } from "./supabase";
import { ExpenseConflictError } from "./expenses";

import { personalExpenseFromRow, personalExpenseToRow } from "../lib/personalExpenses";
export type { LedgerScope } from "../lib/personalExpenses";

export function personalExpenseRepository(travellerId: string) {
  return {
    async getExpenses() {
      const client = requireSupabase();
      const expenses: Expense[] = [];
      for (let start = 0; ; start += 500) {
        const { data, error } = await client.from("trip_personal_expenses")
          .select("*").order("date", { ascending: false }).order("id").range(start, start + 499);
        if (error) throw error;
        expenses.push(...data.map(row => personalExpenseFromRow(row, travellerId)));
        if (data.length < 500) return expenses;
      }
    },
    async addExpense(expense: Expense) {
      const { error } = await requireSupabase().from("trip_personal_expenses").insert(personalExpenseToRow(expense));
      if (error) throw error;
    },
    async updateExpense(expense: Expense) {
      if (!expense.version) throw new ExpenseConflictError("Reload before editing.");
      const { data, error } = await requireSupabase().from("trip_personal_expenses")
        .update(personalExpenseToRow(expense)).eq("id", expense.id).eq("version", expense.version).select("id").maybeSingle();
      if (error) throw error;
      if (!data) throw new ExpenseConflictError("Reload before editing.");
    },
    async deleteExpense(id: string, version?: number) {
      if (!version) throw new ExpenseConflictError("Reload before deleting.");
      const { data, error } = await requireSupabase().from("trip_personal_expenses")
        .delete().eq("id", id).eq("version", version).select("id").maybeSingle();
      if (error) throw error;
      if (!data) throw new ExpenseConflictError("Reload before deleting.");
    },
  };
}
