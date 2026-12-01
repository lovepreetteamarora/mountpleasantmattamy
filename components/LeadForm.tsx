"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CONTACT, HEARD_ABOUT, HOME_INTERESTS, REALTOR_RELATIONSHIPS } from "@/lib/site";
import { publishLead, readAttribution } from "./Measurement";

export function LeadForm() {
  const title = useId();
  const submissionId = useRef("");
  const pending = useRef(false);
  const [state, setState] = useState<"idle" | "pending" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = new URLSearchParams();

    for (const [key, value] of fields) {
      if (typeof value === "string") body.set(key, value);
    }

    submissionId.current ||= crypto.randomUUID();
    body.set("submissionId", submissionId.current);
    body.set("pageUrl", window.location.href);
    body.set("referrer", document.referrer);
    body.set("attribution", JSON.stringify(readAttribution()));

    pending.current = true;
    setState("pending");
    setMessage("");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      const result = await response.json();
      if (!response.ok || result.leadAccepted !== true) {
        setMessage(result.error || "Your enquiry could not be confirmed. Please try again.");
        setState("error");
        return;
      }

      setState("success");
      if (result.track === true) publishLead(submissionId.current);
    } catch {
      setMessage("Your enquiry could not be confirmed. Please try again or call Team Arora.");
      setState("error");
    } finally {
      pending.current = false;
    }
  }

  if (state === "success") {
    return (
      <div className="enquiry-form success-panel" role="status" tabIndex={-1} ref={(element) => { element?.focus(); }}>
        <CheckCircle2 size={34} aria-hidden="true" />
        <h3>Thank you for registering.</h3>
        <p>Team Arora received your Mount Pleasant West enquiry and will follow up using the details you provided.</p>
        <a className="text-link" href="/blog">Read the buyer guides <ArrowUpRight size={15} /></a>
      </div>
    );
  }

  return (
    <form action="/api/register" method="post" onSubmit={submit} className="enquiry-form" aria-labelledby={title}>
      <h3 id={title}>Request project updates</h3>
      <p>All fields marked * are required.</p>
      <div className="form-grid">
        <label>First name *<input name="firstName" autoComplete="given-name" required maxLength={80} /></label>
        <label>Last name *<input name="lastName" autoComplete="family-name" required maxLength={80} /></label>
        <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Phone *<input name="phone" type="tel" autoComplete="tel" required minLength={10} maxLength={40} /></label>
        <label>Home type *
          <select name="interest" required defaultValue="">
            <option value="" disabled>Select home type</option>
            {HOME_INTERESTS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>Are you a REALTOR®? *
          <select name="isRealtor" required defaultValue="">
            <option value="" disabled>Select an answer</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </label>
        <label>Working with a REALTOR®?
          <select name="workingWithRealtor" defaultValue="">
            <option value="">Select an answer</option>
            {REALTOR_RELATIONSHIPS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>How did you hear about us?
          <select name="heardAbout" defaultValue="">
            <option value="">Select a source</option>
            {HEARD_ABOUT.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <label className="message-field">What would you like to know? <textarea name="message" rows={3} maxLength={1500} /></label>
      <div hidden><label>Leave this field blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="check-label">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree that Team Arora can contact me about this enquiry. I have read the <a href="/privacy-policy">privacy policy</a>. *</span>
      </label>
      <button className="button form-button" type="submit" disabled={state === "pending"}>
        {state === "pending" ? "Sending enquiry…" : "Send my enquiry"} <ArrowUpRight size={17} />
      </button>
      {state === "error" && (
        <p className="form-error" role="alert">{message} <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneLabel}</a></p>
      )}
    </form>
  );
}
