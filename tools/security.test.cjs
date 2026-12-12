// Local regression tests only. No network or actual delivery credentials are used.
const test = require("node:test");
const assert = require("node:assert/strict");
const { createJiti } = require("jiti");
const load = createJiti(__filename);
const { NextRequest } = require("next/server");
const { middleware } = load("../src/middleware.ts");
const config = load("../next.config.ts").default;
const { POST } = load("../src/app/api/contact/route.ts");
const { products } = load("../src/data/marketing.ts");

test("production responses use fresh matching script nonces", () => {
  process.env.NODE_ENV = "production";
  const policies = new Set();
  for (const path of ["/", "/products/financial-intelligence", "/contact", "/live-lab", "/"]) {
    const {headers} = middleware(new NextRequest("https://example.test" + path));
    const policy = headers.get("content-security-policy");
    assert.equal(headers.get("x-middleware-request-content-security-policy"), policy);
    assert.match(policy, /script-src 'nonce-[^']+' 'strict-dynamic';/);
    assert.match(policy, /frame-ancestors 'none'/);
    assert.match(policy, /form-action 'self'/);
    assert.ok(!policies.has(policy));
    policies.add(policy);
  }
});

test("global browser protections apply across pages", async () => {
  const rules = await config.headers();
  const headers = new Headers(rules.find(rule => rule.source === "/:path*").headers.map(h => [h.key, h.value]));
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("x-frame-options"), "DENY");
  assert.equal(headers.get("cross-origin-opener-policy"), "same-origin");
  assert.equal(config.poweredByHeader, false);
});

const sample = { name: "Test", email: "qa@example.test", service: "Financial Intelligence", message: "Demo request" };
async function check(status, data = sample, headers = {}) {
  const request = new Request("https://example.test/api/contact", {
    method: "POST", headers: {"content-type": "application/json", origin: "https://example.test", ...headers},
    body: typeof data === "string" ? data : JSON.stringify(data),
  });
  const res = await POST(request);
  assert.equal(res.status, status);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(res.headers.get("cross-origin-resource-policy"), "same-origin");
  return res;
}

test("invalid input or missing mail configuration never initiates delivery", async t => {
  const send = t.mock.method(globalThis, "fetch", async () => new Response());
  delete process.env.RESEND_API_KEY;
  delete process.env.FORMSPREE_ENDPOINT;
  await check(503);
  process.env.FORMSPREE_ENDPOINT = "https://example.test/form";
  await check(503);
  await check(403, sample, {origin: "https://other.example"});
  await check(415, sample, {"content-type": "text/plain"});
  await check(413, " ".repeat(32769));
  await check(400, "{");
  await check(400, {...sample, service: "Unknown service"});
  await check(400, {...sample, message: " "});
  await check(400, {...sample, message: "a".repeat(4001)});
  assert.equal(send.mock.callCount(), 0);
});

test("all service choices work with mocked delivery, errors stay private and retries are bounded", async t => {
  delete process.env.RESEND_API_KEY;
  process.env.FORMSPREE_ENDPOINT = "https://formspree.io/f/test";
  const send = t.mock.method(globalThis, "fetch", async () => new Response());
  for (const {name,slug} of products) {
    const response = await check(200, {...sample, email: slug+"@example.test", service: slug});
    assert.equal(JSON.parse(send.mock.calls.at(-1).arguments[1].body).service, name);
    assert.deepEqual(await response.json(), {ok:true});
  }
  assert.equal(send.mock.calls[0].arguments[0], process.env.FORMSPREE_ENDPOINT);
  process.env.RESEND_API_KEY = "mock";
  await check(200);
  const [endpoint, init] = send.mock.calls.at(-1).arguments;
  assert.equal(endpoint, "https://api.resend.com/emails");
  assert.equal(init.redirect, "error");
  assert.equal(JSON.parse(init.body).reply_to, sample.email);
  send.mock.mockImplementation(async () => new Response("private detail", {status:503}));
  assert.doesNotMatch(await (await check(502)).text(), /private detail/);
  send.mock.mockImplementation(async () => { throw new Error("not available"); });
  await check(502);
  assert.ok((await check(429)).headers.has("retry-after"));
  assert.equal(send.mock.callCount(), products.length + 3);
});
