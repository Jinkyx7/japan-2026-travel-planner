import test from "node:test";
import assert from "node:assert/strict";
import { validateVisionReceipt } from "../api/receipt";
import { parseReceipt } from "../src/lib/receipt";

test("Japanese receipt fills actual total rather than item count", () => {
  const fields = validateVisionReceipt({
    description: "若鶏時代なると",
    amount: 10250,
    currency: "JPY",
    date: "2026-12-24",
    category: "food",
    status: "receipt",
  });
  assert.deepEqual(fields, {
    description: "若鶏時代なると",
    amount: 10250,
    currency: "JPY",
    date: "2026-12-24",
    category: "food",
  });
  assert.equal(
    parseReceipt("若鶏時代なると\n2026/12/24\n合計点数 5点\n合計 ¥10,250")
      .amount,
    10250,
  );
});
test("successful payment screenshot fills exact fields", () => {
  assert.deepEqual(
    validateVisionReceipt({
      description: "GO Taxi",
      amount: 1400,
      currency: "JPY",
      date: "2026-12-23",
      category: "transport",
      status: "paid",
    }),
    {
      description: "GO Taxi",
      amount: 1400,
      currency: "JPY",
      date: "2026-12-23",
      category: "transport",
    },
  );
});
test("WeChat screenshot: actual CNY debit overrides the Japanese merchant total atomically", () => {
  assert.deepEqual(
    validateVisionReceipt({
      status: "paid",
      description: "Example Cafe",
      amount: 5000,
      currency: "JPY",
      actualDebit: { amount: 230.68, currency: "CNY" },
      date: "2026-12-26",
      category: "food",
    }),
    {
      description: "Example Cafe",
      amount: 230.68,
      currency: "CNY",
      date: "2026-12-26",
      category: "food",
    },
  );
});

test("ordinary Japanese receipts and JPY payments keep original amount", () => {
  assert.deepEqual(
    validateVisionReceipt({
      status: "receipt",
      amount: 5000,
      currency: "JPY",
      actualDebit: { amount: 230.68, currency: "CNY" },
    }),
    { amount: 5000, currency: "JPY" },
  );
  assert.deepEqual(
    validateVisionReceipt({ status: "paid", amount: 5000, currency: "JPY" }),
    { amount: 5000, currency: "JPY" },
  );
});

test("distinct but unreadable or unsupported debit does not use merchant total", () => {
  for (const actualDebit of [
    null,
    { amount: null, currency: "CNY" },
    { amount: 230.68, currency: "USD" },
    { amount: 230.685, currency: "CNY" },
  ]) {
    const fields = validateVisionReceipt({
      status: "paid",
      amount: 5000,
      currency: "JPY",
      actualDebit,
    });
    assert.equal(fields.amount, undefined);
    assert.equal(fields.currencyWarning, true);
  }
});

test("NZD debit works too; unsuccessful payment never prefills", () => {
  assert.deepEqual(
    validateVisionReceipt({
      status: "paid",
      amount: 5000,
      currency: "JPY",
      actualDebit: { amount: 57.42, currency: "NZD" },
    }),
    { amount: 57.42, currency: "NZD" },
  );
  assert.deepEqual(
    validateVisionReceipt({
      status: "invalid",
      amount: 5000,
      currency: "JPY",
      actualDebit: { amount: 230.68, currency: "CNY" },
    }),
    {},
  );
});

test("invalid payment or unknown status never prefills", () => {
  for (const status of ["invalid", "unknown", null, undefined])
    assert.deepEqual(
      validateVisionReceipt({ status, amount: 100, currency: "JPY" }),
      {},
    );
});
test("unsupported currency and invalid dates or amounts stay blank", () => {
  assert.deepEqual(
    validateVisionReceipt({
      status: "paid",
      amount: 200,
      currency: "USD",
      date: "2026-02-30",
      category: "invalid",
    }),
    { currencyWarning: true },
  );
  assert.equal(
    validateVisionReceipt({ status: "paid", amount: 5.5, currency: "JPY" })
      .amount,
    undefined,
  );
  assert.equal(
    validateVisionReceipt({ status: "paid", amount: 1.999, currency: "CNY" })
      .amount,
    undefined,
  );
});

test("server route denies unauthenticated, invalid member and malformed image; only authorised valid request reaches provider", async () => {
  process.env.DEEPSEEK_API_KEY = "mock-test-only";
  process.env.VITE_SUPABASE_URL = "https://mock.example.invalid";
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "mock-publishable";
  const { POST } = await import("../api/receipt");
  const original = globalThis.fetch;
  let member = false;
  let providerCalls = 0;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("/auth/v1/user"))
      return new Response(
        JSON.stringify({
          id: "33a00bd9-0000-0000-0000-000000000001",
          email: "test@example.invalid",
          aud: "authenticated",
          role: "authenticated",
        }),
        { headers: { "Content-Type": "application/json" } },
      );
    if (url.includes("/rest/v1/trip_members"))
      return new Response(JSON.stringify(member ? [{ active: true }] : []), {
        headers: { "Content-Type": "application/json" },
      });
    if (url === "https://api.deepseek.com/chat/completions") {
      providerCalls++;
      const body = JSON.parse(String(init?.body));
      assert.equal(body.model, "deepseek-flash");
      assert.match(body.messages[0].content, /WeChat Pay/);
      assert.match(body.messages[0].content, /actualDebit/);
      assert.equal(body.thinking.type, "disabled");
      assert.equal(body.messages[1].content[1].image_url.detail, "high");
      return new Response(
        JSON.stringify({
          choices: [
            {
              finish_reason: "stop",
              message: {
                content: JSON.stringify({
                  amount: 1400,
                  currency: "JPY",
                  actualDebit: { amount: 64.86, currency: "CNY" },
                  description: "Mock Taxi",
                  date: "2026-12-23",
                  category: "transport",
                  status: "paid",
                }),
              },
            },
          ],
        }),
      );
    }
    throw new Error("Unexpected fetch: " + url);
  };
  try {
    const req = (auth: boolean, image: string) =>
      new Request("https://example.invalid/api/receipt", {
        method: "POST",
        headers: auth ? { Authorization: "Bearer mock" } : {},
        body: JSON.stringify({ image }),
      });
    assert.equal((await POST(req(false, "foo"))).status, 401);
    assert.equal((await POST(req(true, "foo"))).status, 403);
    member = true;
    assert.equal((await POST(req(true, "foo"))).status, 400);
    assert.equal(providerCalls, 0);
    const result = await POST(req(true, "data:image/jpeg;base64,/9j/AAAA"));
    assert.equal(result.status, 200);
    assert.equal(result.headers.get("cache-control"), "no-store");
    const { fields } = await result.json();
    assert.equal(fields.amount, 64.86);
    assert.equal(fields.currency, "CNY");
    assert.equal(providerCalls, 1);
  } finally {
    globalThis.fetch = original;
    delete process.env.DEEPSEEK_API_KEY;
    delete process.env.VITE_SUPABASE_URL;
    delete process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  }
});

test("pending foreign card purchase preserves original merchant amount, not provisional debit", () => {
  const fields = validateVisionReceipt({
    status: "pending",
    description: "Example Ramen Shinjuku",
    amount: "−2,500",
    currency: "JPY",
    actualDebit: { amount: -28.78, currency: "NZD" },
    date: "2026-12-25",
    time: "12:45",
    category: "food",
    location: "Shinjuku",
  });
  assert.deepEqual(fields, {
    pendingPayment: true,
    description: "Example Ramen Shinjuku",
    amount: 2500,
    currency: "JPY",
    date: "2026-12-25",
    time: "12:45",
    category: "food",
    location: "Shinjuku",
  });
  assert.equal(validateVisionReceipt({
    status: "pending", amount: null, currency: "JPY",
    actualDebit: { amount: -28.78, currency: "NZD" },
  }).amount, undefined);
});

test("signed card debit is a positive expense; refund and invalid statuses remain rejected", () => {
  assert.deepEqual(validateVisionReceipt({
    status: "paid", amount: -2500, currency: "JPY",
    actualDebit: { amount: "-28.78", currency: "NZD" },
  }), { amount: 28.78, currency: "NZD" });
  assert.equal(validateVisionReceipt({ status: "receipt", amount: -2500, currency: "JPY" }).amount, undefined);
  assert.deepEqual(validateVisionReceipt({ status: "invalid", amount: -2500, currency: "JPY" }), {});
  assert.equal(validateVisionReceipt({ status: "pending", amount: "2,50", currency: "JPY" }).amount, undefined);
});

test("failed recognition exposes bounded reason codes without leaking OCR data", async () => {
  const { visionRecognitionIssue } = await import("../api/receipt");
  assert.equal(visionRecognitionIssue({ status: "invalid", reason: "refund" }), "refund");
  assert.equal(visionRecognitionIssue({ status: "invalid", reason: "unpaid" }), "unpaid");
  assert.equal(visionRecognitionIssue({ status: "invalid", reason: "failed" }), "failed_payment");
  assert.equal(visionRecognitionIssue({ status: "unknown", reason: "unreadable" }), "unreadable");
  assert.equal(visionRecognitionIssue({ status: "unknown", reason: "private OCR text" }), "uncertain_payment");
});
