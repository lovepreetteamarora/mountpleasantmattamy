"use client";

import { useEffect, useState } from "react";
import { captureBrowserAttribution } from "@/lib/attribution";
import { SITE } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GTM = /^GTM-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GTM_ID || "") ? process.env.NEXT_PUBLIC_GTM_ID : "";
const GA = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID || "") ? process.env.NEXT_PUBLIC_GA4_ID : "";
const ADS = /^AW-\d+$/.test(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "") ? process.env.NEXT_PUBLIC_GOOGLE_ADS_ID : "";
const LABEL = /^[\w-]+$/.test(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || "") ? process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL : "";
const ENABLED = Boolean(GTM || GA || ADS);
const CONSENT_KEY = "mount_pleasant_measurement_v1";
type Preference = "allow" | "decline" | "";
let preference: Preference = "";
let loaded = false;
let attribution: ReturnType<typeof captureBrowserAttribution> = null;
const converted = new Set<string>();

function gtag(..._command: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

function consentState(allow: boolean) {
  const state = allow ? "granted" : "denied";
  return { analytics_storage: state, ad_storage: state, ad_user_data: state, ad_personalization: "denied" };
}

function applyConsent(choice: Preference) {
  preference = choice;
  if (!ENABLED) return;

  gtag("consent", "update", consentState(choice === "allow"));
  if (choice !== "allow" || loaded) return;

  loaded = true;
  const script = document.createElement("script");
  script.async = true;
  if (GTM) {
    window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`;
  } else {
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA || ADS}`;
    gtag("js", new Date());
    if (GA) gtag("config", GA, { allow_ad_personalization_signals: false });
    if (ADS) gtag("config", ADS, { allow_ad_personalization_signals: false });
  }
  document.head.append(script);
}

export function readAttribution() {
  if (attribution) return attribution;

  let storage: Storage | undefined;
  try { storage = window.localStorage; } catch {}
  attribution = captureBrowserAttribution(window.location.href, document.referrer, storage);
  return attribution;
}

export function publishLead(submissionId: string) {
  if (!ENABLED || preference !== "allow" || converted.has(submissionId)) return;
  converted.add(submissionId);

  const data = { project: SITE.slug, form_name: "project_enquiry", transaction_id: submissionId };
  if (GTM) {
    (window.dataLayer ??= []).push({ event: "generate_lead", ...data });
    return;
  }

  if (GA) gtag("event", "generate_lead", { ...data, send_to: GA });
  if (ADS && LABEL) gtag("event", "conversion", { transaction_id: submissionId, send_to: `${ADS}/${LABEL}` });
}

export function Measurement() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    readAttribution();
    if (!ENABLED) return;

    gtag("consent", "default", consentState(false));
    let saved: Preference = "";
    try {
      const value = localStorage.getItem(CONSENT_KEY);
      if (value === "allow" || value === "decline") saved = value;
    } catch {}
    applyConsent(saved);
    if (!saved) setShow(true);
    const open = () => setShow(true);
    window.addEventListener("open-measurement-settings", open);
    return () => window.removeEventListener("open-measurement-settings", open);
  }, []);

  function choose(choice: Preference) {
    const reload = choice === "decline" && loaded;
    applyConsent(choice);
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      if (reload) window.location.reload();
    } catch {}
    setShow(false);
  }

  if (!show) return null;
  return (
    <section className="measurement" aria-label="Analytics and advertising preferences">
      <p><strong>Analytics and ad measurement</strong><br />Allow Google tags to measure visits and enquiries. <a href="/privacy-policy">Privacy policy</a></p>
      <div className="measurement-actions">
        <button className="button button-outline" type="button" onClick={() => choose("decline")}>Decline</button>
        <button className="button" type="button" onClick={() => choose("allow")}>Allow measurement</button>
      </div>
    </section>
  );
}

export function MeasurementSettings() {
  return ENABLED ? <button type="button" className="footer-button" onClick={() => window.dispatchEvent(new Event("open-measurement-settings"))}>Measurement preferences</button> : null;
}
