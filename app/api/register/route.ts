import { createHmac, randomUUID } from "node:crypto";
import { allowedPage, resolveAttribution } from "@/lib/attribution";
import { isSheetsConfigured, saveLeadToSheet } from "@/lib/google-sheets";
import { CONSENT_VERSION, HEARD_ABOUT, HOME_INTERESTS, REALTOR_RELATIONSHIPS, SITE } from "@/lib/site";

export const runtime = "nodejs";

const MAX_BYTES = 12_000;
const WINDOW = 10 * 60 * 1000;
const requests = new Map<string, { count: number; until: number }>();
const submissions = new Map<string, { save: Promise<boolean>; until: number }>();
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function readFields(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder();
  let encoded = "";
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    encoded += decoder.decode(value, { stream: true });
  }
  return new URLSearchParams(encoded + decoder.decode());
}

export async function POST(request: Request) {
  const json = request.headers.get("accept")?.includes("application/json");
  const origin = request.headers.get("origin") || "";
  const allowed = new Set([SITE.url, `https://www.${SITE.domain}`]);
  // Do not derive the production allowlist from a client-controlled Host header.
  for (const host of [process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]) {
    if (host && /^[a-z0-9.-]+\.vercel\.app$/i.test(host)) allowed.add(`https://${host}`);
  }
  if (!process.env.VERCEL && /^http:\/\/(?:localhost|127\.0\.0\.1):\d+$/.test(origin)) allowed.add(origin);

  function reply(status: number, error = "", track = false) {
    const headers = new Headers({ "Cache-Control": "no-store" });
    if (json || !allowed.has(origin)) return Response.json({ leadAccepted: status === 200, error, track }, { status, headers });
    const result = status === 200 ? "received" : status === 400 ? "invalid" : "unavailable";
    if (status === 200) {
      const secure = origin.startsWith("https:") ? "; Secure" : "";
      headers.set("Set-Cookie", `mpw-enquiry=received; Max-Age=120; Path=/enquiry; HttpOnly; SameSite=Lax${secure}`);
    }
    headers.set("Location", `/enquiry?status=${result}`);
    return new Response(null, { status: 303, headers });
  }

  if (!allowed.has(origin)) return reply(403, "Please submit your enquiry from this website.");
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/x-www-form-urlencoded")) {
    return reply(415, "Please submit using the enquiry form.");
  }

  let fields: URLSearchParams | null;
  try { fields = await readFields(request); } catch { fields = null; }
  if (!fields) return reply(400, "Please check the form and try again.");
  const get = (name: string, max = 200) => fields.get(name)?.trim().slice(0, max) ?? "";
  if (get("website")) return reply(400, "Please check the form and try again.");

  const firstName = get("firstName", 80);
  const lastName = get("lastName", 80);
  const email = get("email", 254).toLowerCase();
  const phone = get("phone", 40);
  const phoneDigits = phone.replace(/\D/g, "").length;
  const interest = get("interest");
  const isRealtor = get("isRealtor");
  const workingWithRealtor = get("workingWithRealtor");
  const heardAbout = get("heardAbout");
  const message = get("message", 1500);

  if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^[\d+().\s-]+$/.test(phone) || phoneDigits < 10 || phoneDigits > 15 ||
    !HOME_INTERESTS.includes(interest) || !["yes", "no"].includes(isRealtor) ||
    (workingWithRealtor && !REALTOR_RELATIONSHIPS.includes(workingWithRealtor)) ||
    (heardAbout && !HEARD_ABOUT.includes(heardAbout)) || get("consent") !== "yes") {
    return reply(400, "Check your contact details, required fields and consent checkbox.");
  }

  if (!isSheetsConfigured()) return reply(503, "The form is temporarily unavailable. Please call Team Arora.");

  const referrer = request.headers.get("referer") || "";
  const page = allowedPage(get("pageUrl", 2000), allowed) ?? allowedPage(referrer, allowed);
  let tracking;
  try { tracking = JSON.parse(get("attribution", 6000)); } catch { tracking = null; }

  const now = Date.now();
  for (const [key, entry] of requests) if (entry.until <= now) requests.delete(key);
  for (const [key, entry] of submissions) if (entry.until <= now) submissions.delete(key);

  const sign = (value: string) => createHmac("sha256", process.env.LEAD_IP_SALT!).update(value).digest("hex").slice(0, 32);
  const sentId = get("submissionId", 40);
  const leadId = uuid.test(sentId) ? sentId : randomUUID();
  const signature = sign(JSON.stringify([leadId, firstName, lastName, email, phone, interest, isRealtor, workingWithRealtor, heardAbout, message]));
  const existing = submissions.get(signature);
  const failed = "Your enquiry could not be confirmed. Please try again or call Team Arora.";
  const track = firstName.toUpperCase() !== "TEST";
  if (existing) return (await existing.save) ? reply(200, "", track) : reply(503, failed);

  const ip = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || "";
  const ipHash = ip ? sign(ip.split(",")[0].trim()) : "";
  const rateKey = ipHash || sign(email);
  const rate = requests.get(rateKey) ?? { count: 0, until: now + WINDOW };
  if (rate.count >= 5) return reply(429, "Too many attempts. Please try again in a few minutes.");
  rate.count += 1;
  requests.set(rateKey, rate);

  const save = saveLeadToSheet({
    leadId, project: SITE.slug, domain: SITE.domain,
    firstName: track ? firstName : "TEST", lastName, email, phone, ipHash,
    isRealtor, workingWithRealtor, interest, heardAbout,
    // Enquiry permission applies to this request. It does not grant marketing consent.
    emailConsent: false, smsConsent: false, consentVersion: CONSENT_VERSION,
    pageUrl: page ? page.origin + page.pathname : SITE.url + "/",
    attribution: resolveAttribution(tracking, page, get("referrer", 2000), allowed),
    userAgent: (request.headers.get("user-agent") || "").slice(0, 500),
    additionalAnswers: { formName: "project-enquiry", enquiryConsent: true, ...(message ? { message } : {}) },
  });

  submissions.set(signature, { save, until: now + WINDOW });
  if (await save) return reply(200, "", track);
  submissions.delete(signature);
  return reply(503, failed);
}
