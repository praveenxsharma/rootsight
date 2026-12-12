import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { products } from "../../../data/marketing";

const serviceNames = new Set(["General Inquiry", ...products.map(p => p.name)]);
const privateHeaders = { "Cache-Control": "no-store", "Cross-Origin-Resource-Policy": "same-origin" };
const byteLimit = 32 * 1024;
const deliveryWindowMs = 60_000;
// Each server instance has its own delivery budget. Reserve synchronously before sending.
let windowEnd = 0;
let deliveryCount = 0;
const senderCounts = new Map<string, number>();

function error(status: number, message: string, headers?: Record<string, string>) {
  return NextResponse.json({ error: message }, { status, headers: { ...privateHeaders, ...headers } });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > byteLimit) {
        await reader.cancel();
        return error(413, "Please shorten your inquiry.");
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode()) as unknown;
  } finally {
    reader.releaseLock();
  }
}

function singleLine(value: unknown, max: number) {
  if (typeof value !== "string" || value.length > max || /[\u0000-\u001f\u007f\u2028\u2029]/u.test(value)) return "";
  return value.trim();
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  // Browsers compare the public origins before a proxy rewrites the request URL.
  if (fetchSite === "cross-site" || (fetchSite !== "same-origin" && origin && origin !== new URL(request.url).origin)) {
    return error(403, "Submit your inquiry from the Rootsight contact form.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return error(415, "A JSON request is required.");
  }
  if (Number(request.headers.get("content-length")) > byteLimit) return error(413, "Please shorten your inquiry.");
  let body: unknown;
  try {
    body = await readBody(request);
  } catch {
    return error(400, "Please check the inquiry and try again.");
  }
  if (body instanceof Response) return body;
  if (!body || typeof body !== "object" || Array.isArray(body)) return error(400, "An inquiry is required.");
  const fields = body as Record<string, unknown>;
  const name = singleLine(fields.name, 100);
  const email = singleLine(fields.email, 254);
  const key = fields.service == null || fields.service === "" ? "General Inquiry" : singleLine(fields.service, 100);
  const service = products.find(product => product.slug === key)?.name ?? key;
  if (!name || !serviceNames.has(service) || !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/u.test(email)) {
    return error(400, "Check your name, email address, and service.");
  }
  if (typeof fields.message !== "string" || fields.message.length > 4000 || fields.message.includes("\0") || !fields.message.trim()) {
    return error(400, "Enter a message of up to 4,000 characters.");
  }
  const message = fields.message.trim();
  const resendKey = process.env.RESEND_API_KEY;
  const endpoint = resendKey ? "https://api.resend.com/emails" : process.env.FORMSPREE_ENDPOINT;
  if (!endpoint || (!resendKey && !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+\/?$/.test(endpoint))) return error(503, "Email delivery is unavailable. Email contact@rootsight.in directly.");
  const now = Date.now();
  if (now >= windowEnd) {
    deliveryCount = 0;
    senderCounts.clear();
    windowEnd = now + deliveryWindowMs;
  }
  const sender = createHash("sha256").update(email.toLowerCase()).digest("hex");
  const senderCount = senderCounts.get(sender) ?? 0;
  if (deliveryCount >= 20 || senderCount >= 3) {
    return error(429, "Please try again in a minute.", { "Retry-After": String(Math.ceil((windowEnd - now) / 1000)) });
  }
  deliveryCount += 1;
  senderCounts.set(sender, senderCount + 1);
  const payload = resendKey ? {
    from: process.env.RESEND_FROM_EMAIL || "ROOTSIGHT <onboarding@resend.dev>",
    to: [process.env.CONTACT_TO_EMAIL || "contact@rootsight.in"],
    reply_to: email,
    subject: `[ROOTSIGHT] ${service} — ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
  } : { name, email, service, message };
  const timeout = AbortSignal.timeout(8000);
  try {
    const result = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", Accept: "application/json",
        ...(resendKey ? { Authorization: `Bearer ${resendKey}` } : {}),
      },
      body: JSON.stringify(payload),
      signal: timeout,
      redirect: "error",
    });
    await result.body?.cancel();
    if (!result.ok) return error(502, "Delivery failed. Email contact@rootsight.in directly.");
    return NextResponse.json({ ok: true }, { headers: privateHeaders });
  } catch {
    return error(timeout.aborted ? 504 : 502, "Delivery could not be confirmed. Email contact@rootsight.in directly.");
  }
}
