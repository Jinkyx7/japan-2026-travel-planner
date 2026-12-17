import type { Currency } from "../types";
import type { TripTransferInput } from "../lib/expenses";
import { requireSupabase } from "./supabase";

export type TripTransfer = TripTransferInput & { id: string; date: string };

export const transferRepository = {
  async list(): Promise<TripTransfer[]> {
    const results: TripTransfer[] = [];
    for (let offset = 0; ; offset += 500) {
      const { data, error } = await requireSupabase()
        .from("trip_transfers")
        .select("id,payer_id,recipient_id,amount,currency,paid_on")
        .order("paid_on", { ascending: false })
        .order("created_at", { ascending: false })
        .order("id")
        .range(offset, offset + 499);
      if (error) throw error;
      results.push(
        ...data.map((row) => ({
          id: row.id,
          from: row.payer_id,
          to: row.recipient_id,
          amount: Number(row.amount),
          currency: row.currency as Currency,
          date: row.paid_on,
        })),
      );
      if (data.length < 500) return results;
    }
  },
  async add(row: TripTransfer) {
    const { error } = await requireSupabase().from("trip_transfers").insert({
      id: row.id,
      payer_id: row.from,
      recipient_id: row.to,
      amount: row.amount,
      currency: row.currency,
      paid_on: row.date,
    });
    if (error) throw error;
  },
  async remove(id: string) {
    const { data, error } = await requireSupabase()
      .from("trip_transfers")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();
    if (error || !data)
      throw error ?? new Error("Transfer no longer available.");
  },
};
