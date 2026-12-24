import type { Currency, ExpenseCategory } from "../types";

export type ReceiptLanguage =
  | "jpn+eng"
  | "eng"
  | "chi_sim+eng"
  | "chi_tra+eng"
  | "kor+eng"
  | "fra+eng"
  | "deu+eng"
  | "spa+eng"
  | "ita+eng"
  | "tha+eng"
  | "vie+eng";

export type ReceiptFields = {
  description?: string;
  amount?: number;
  currency?: Currency;
  date?: string;
  category?: ExpenseCategory;
  currencyWarning?: boolean;
};

const unsupported =
  /\b(?:AUD|USD|EUR|GBP|CAD|HKD|TWD|KRW|THB|VND|SGD|MYR|INR|IDR)\b|(?:AU|US|HK|NT|CA|SG)\s*\$|[€£₩฿₫₹]/i;
const supported: [Currency, RegExp][] = [
  ["JPY", /\bJPY\b|JP\s*¥|円|日本円/i],
  ["CNY", /\b(?:CNY|RMB)\b|CN\s*¥|人民币|人民幣|(?:\d\s*)[元圆圓](?:\s|$)/i],
  ["NZD", /\bNZD\b|NZ\s*\$|New Zealand dollars/i],
];
const totals: [number, RegExp][] = [
  [
    4,
    /(?:総合計|お支払(?:い)?(?:金額|合計)|ご請求額|請求金額|实付(?:金额|合计)?|實付(?:金額|合計)?|应付金额|應付金額|实收金额|實收金額|支付金额|付款金额|grand\s*total|total\s*(?:paid|amount|due|ttc|a pagar)|amount\s*(?:paid|due)|montant\s*total|gesamtbetrag|importe\s*total|합계금액|결제금액|총\s*합계|ยอดรวม|tổng\s*cộng)/i,
  ],
  [
    3,
    /(?:合計金額|合計|合计|总计|總計|总额|總額|合計額|\btotal\b|\bsumme\b|합계|총액|ยอดสุทธิ)/i,
  ],
];
const notTotal =
  /subtotal|sub\s*total|小計|小计|税額|税额|税金|消費税|内税|外税|税込対象|課税対象|対象額|税率|tax\b|GST\b|VAT\b|お預り|お預かり|預り|お釣り|釣銭|找零|找赎|折扣|discount|change\b|cash\s*tender|tendered|payment\s*method/i;
const merchantNoise =
  /^(?:receipt|tax invoice|invoice|sales receipt|レシート|領収書|领收据|收据|发票|發票|收銀|收银|合計|合计|total|thank you|ありがとうございます|ご来店|お買上|お買い上げ|welcome|tel\b|電話|地址|住所|〒|[\d\s\-:/.]+$)|(?:\bGST\b|\bVAT\b|\bABN\b|\bNZBN\b|登録番号|税号|税號|端末|カード番号|会員番号|\d{4}[-/.年]\d{1,2})/i;

const categoryPatterns: [ExpenseCategory, RegExp][] = [
  [
    "transport",
    /タクシー|乗車券|運賃|鉄道|交通费|交通費|车票|車票|\btaxi\b|\btrain fare\b|\bparking\b|\bmetro\b|\bbus fare\b/i,
  ],
  [
    "accommodation",
    /宿泊(?:料|代)|ホテル|旅館|住宿|酒店|民宿|\bhotel\b|\bhostel\b|\baccommodation\b/i,
  ],
  [
    "activities",
    /入場券|入場料|入园|门票|門票|入場チケット|\badmission\b|\bentry ticket\b|\bmuseum ticket\b|\bropeway\b/i,
  ],
  [
    "food",
    /レストラン|食堂|飲食|料理|ラーメン|定食|寿司|すし|カフェ|焼鳥|若鶏|咖啡|餐厅|餐廳|餐饮|餐飲|\brestaurant\b|\bcafe\b|\bcoffee\b|\blunch\b|\bdinner\b|\bfood\b/i,
  ],
  [
    "shopping",
    /薬局|ドラッグ|衣料|化粧品|スーパー|コンビニ|百貨店|购物|購物|超市|\bsupermarket\b|\bdepartment store\b|\bpharmacy\b/i,
  ],
];

function validDate(y: number, m: number, d: number) {
  if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31)
    return undefined;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d
    ? date.toISOString().slice(0, 10)
    : undefined;
}

function detectDate(text: string) {
  const dates = new Set<string>();
  for (const m of text.matchAll(
    /\b(20\d{2})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})(?:日|\b)/g,
  )) {
    const date = validDate(+m[1], +m[2], +m[3]);
    if (date) dates.add(date);
  }
  if (dates.size === 1) return [...dates][0];
  if (dates.size > 1) return undefined;
  for (const m of text.matchAll(/\b(\d{1,2})[-/.](\d{1,2})[-/.](20\d{2})\b/g)) {
    const a = +m[1],
      b = +m[2];
    // Do not guess when both day and month could be valid.
    const date =
      a > 12
        ? validDate(+m[3], b, a)
        : b > 12
          ? validDate(+m[3], a, b)
          : undefined;
    if (date) dates.add(date);
  }
  return dates.size === 1 ? [...dates][0] : undefined;
}

function detectCurrency(text: string, language: ReceiptLanguage) {
  const matches = supported
    .filter(([, re]) => re.test(text))
    .map(([code]) => code);
  if (unsupported.test(text) || matches.length > 1)
    return { currencyWarning: true };
  if (matches.length === 1) return { currency: matches[0] };
  if (text.includes("¥")) {
    if (language === "jpn+eng") return { currency: "JPY" as const };
    if (language.startsWith("chi_")) return { currency: "CNY" as const };
  }
  return { currencyWarning: true };
}

function values(line: string, currency?: Currency) {
  // Accept grouped numbers, with a decimal separator where appropriate.
  const tokens =
    line.match(/\d{1,3}(?:[ ,.]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?/g) ??
    [];
  return tokens
    .map((token) => {
      let raw = token.replace(/ /g, "");
      if (/\.\d{3}(?:\.\d{3})*(?:,\d{1,2})?$/.test(raw) && raw.includes("."))
        raw = raw.replace(/\./g, "").replace(",", ".");
      else if (/^\d+,\d{1,2}$/.test(raw)) raw = raw.replace(",", ".");
      else raw = raw.replace(/,/g, "");
      const n = Number(raw);
      if (
        !Number.isFinite(n) ||
        n <= 0 ||
        n > 1e9 ||
        (currency === "JPY" && !Number.isInteger(n))
      )
        return undefined;
      return n;
    })
    .filter((value): value is number => value !== undefined);
}

function detectAmount(lines: string[], currency?: Currency) {
  const candidates: { score: number; value: number }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const compact = line.replace(
      /(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/gu,
      "",
    );
    // Tax/subtotal/payment/tendered lines are not valid totals. "Tax included total" is valid.
    if (
      notTotal.test(compact) &&
      !/税込合計|税込総合計|税込み合計|税込\s*合計|total\s*(?:incl(?:uding)?\.?\s*(?:gst|tax|vat))/i.test(
        compact,
      )
    )
      continue;
    for (const [score, re] of totals) {
      const match = re.exec(compact);
      if (!match) continue;
      const rest = compact.slice(match.index + match[0].length);
      if (/\d{1,2}\s*%|\d{1,2}[:/]\d{1,2}/.test(rest)) continue;
      let amount = values(rest, currency);
      if (
        !amount.length &&
        i + 1 < lines.length &&
        /^(?:[¥$]\s*)?[\d.,\s]+(?:円|元|JPY|CNY|NZD)?$/i.test(lines[i + 1])
      ) {
        amount = values(lines[i + 1], currency);
      }
      if (amount.length === 1) candidates.push({ score, value: amount[0] });
      break;
    }
  }
  if (!candidates.length) return undefined;
  const score = Math.max(...candidates.map((c) => c.score));
  const unique = new Set(
    candidates.filter((c) => c.score === score).map((c) => c.value),
  );
  return unique.size === 1 ? [...unique][0] : undefined;
}

export function parseReceipt(
  text: string,
  language: ReceiptLanguage = "jpn+eng",
): ReceiptFields {
  const lines = text
    .normalize("NFKC")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const normal = lines.join("\n");
  const currency = detectCurrency(normal, language);
  const description = lines
    .slice(0, 8)
    .find(
      (line) =>
        line.length >= 3 &&
        line.length <= 100 &&
        /\p{L}/u.test(line) &&
        !merchantNoise.test(line) &&
        !notTotal.test(line) &&
        !totals.some(([, re]) => re.test(line)) &&
        !/\d{6,}|\d{2,4}-\d{2,4}-\d{3,4}|[¥$€]\s*\d|\d{1,2}:\d{2}/.test(line),
    );
  const category = categoryPatterns.find(([, pattern]) =>
    pattern.test(normal),
  )?.[0];
  return {
    ...(description ? { description: description.slice(0, 120) } : {}),
    ...currency,
    // Never silently insert a foreign/ambiguous currency amount into the current ledger currency.
    ...(currency.currency
      ? { amount: detectAmount(lines, currency.currency) }
      : {}),
    date: detectDate(normal),
    ...(category ? { category } : {}),
  };
}
