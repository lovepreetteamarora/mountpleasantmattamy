import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquiry Status | Mount Pleasant West",
  robots: { index: false, follow: true },
  alternates: { canonical: "/enquiry" },
};

export default async function EnquiryStatus({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const success = status === "received" && (await cookies()).get("mpw-enquiry")?.value === "received";
  return (
    <section className="page-intro">
      <div className="shell">
        <h1>{success ? "Thank you for registering" : "Your enquiry needs another step"}</h1>
        <p>{success ? "Team Arora will follow up using the contact details you provided." : status === "invalid" ? "Check your contact details and the required fields before submitting again." : "We could not confirm the enquiry. Please try again or call Team Arora."}</p>
        <div className="inline-actions">
          <a className="button" href={success ? "/blog" : "/#register"}>{success ? "Read the buyer guides" : "Return to the enquiry form"}</a>
          <a className="text-link" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phoneLabel}</a>
        </div>
      </div>
    </section>
  );
}
