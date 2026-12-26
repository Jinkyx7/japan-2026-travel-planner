import type { Currency, Expense } from "../types";
import { currencyDigits } from "./expenses";

const units = (amount: number, currency: Currency) =>
  Math.round(amount * 10 ** currencyDigits(currency));

/** The existing shares field stores positive relative weights. When entering
 * amounts, store exact amounts as weights; no schema or old ledger migration. */
export function splitAmounts(expense: Pick<Expense, "amount" | "currency" | "participantIds" | "shares">): Record<string, number> {
  const { amount, currency, participantIds, shares } = expense;
  const scale = 10 ** currencyDigits(currency);
  const total = Number.isFinite(amount) && amount >= 0 ? units(amount, currency) : 0;
  const weights = participantIds.map(id => shares?.[id] ?? 1);
  const sum = weights.reduce((a, b) => a + b, 0);
  if (!participantIds.length || sum <= 0) return {};
  const raw = weights.map(weight => total * weight / sum);
  const allocation = raw.map(Math.floor);
  let remaining = total - allocation.reduce((a,b) => a+b,0);
  const order = raw.map((n,i) => ({i, remainder: n-allocation[i]})).sort((a,b) => b.remainder-a.remainder);
  for (const {i} of order) if (remaining-- > 0) allocation[i]++;
  return Object.fromEntries(participantIds.map((id,i) => [id, allocation[i]/scale]));
}

export function validateCustomSplit(amount: number, currency: Currency, ids: string[], amounts: Record<string, number>) {
  const scale = 10 ** currencyDigits(currency);
  const validAmount = (n: number) => Number.isFinite(n) && n >= 0 && n <= 1e9 &&
    Math.abs(n * scale - Math.round(n * scale)) < 0.0001;
  const validValues = ids.every(id => validAmount(amounts[id] ?? 0));
  const allocatedUnits = ids.reduce((total,id) => total + units(amounts[id] ?? 0,currency),0);
  const remaining = (units(amount,currency)-allocatedUnits)/scale;
  const participantIds = ids.filter(id => (amounts[id] ?? 0) > 0);
  const valid = validAmount(amount) && amount > 0 && validValues && remaining === 0 && participantIds.length > 0;
  return {
    valid, allocated: allocatedUnits/scale, remaining, participantIds,
    shares: Object.fromEntries(participantIds.map(id => [id, units(amounts[id],currency)/scale])),
  };
}

/** Safe arithmetic parser: no eval, only decimal literals and four operators.
 * Multiplication/division precede addition/subtraction. Round once to currency. */
export function calculateSplitExpression(expression: string, currency: Currency): number | null {
  const input = expression.replaceAll("×","*").replaceAll("÷","/").replaceAll("−","-").replace(/\s/g, "");
  if (input.length > 120 || !/^(?:\d+(?:\.\d*)?|\.\d+)(?:[+*/-](?:\d+(?:\.\d*)?|\.\d+))*$/.test(input)) return null;
  const tokens = input.match(/\d+(?:\.\d*)?|\.\d+|[+*/-]/g)!;
  let total = 0, term = Number(tokens[0]), sign = 1;
  for (let i=1; i<tokens.length; i+=2) {
    const n = Number(tokens[i+1]);
    switch(tokens[i]) {
      case "*": term *= n; break;
      case "/": if (n === 0) return null; term /= n; break;
      case "+": case "-": total += sign*term; term=n; sign=tokens[i]==="+"?1:-1; break;
    }
    if (!Number.isFinite(term) || !Number.isFinite(total)) return null;
  }
  const value = total + sign*term;
  if (!Number.isFinite(value) || value < 0 || value > 1e9) return null;
  const scale = 10 ** currencyDigits(currency);
  return Math.round((value + Number.EPSILON) * scale)/scale;
}
