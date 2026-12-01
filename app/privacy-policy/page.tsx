import { Breadcrumbs } from "@/components/SiteChrome";
import { CONTACT, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Privacy Policy | Mount Pleasant West", "How Team Arora handles enquiries, campaign attribution and Google measurement preferences on this website.", "/privacy-policy");

export default function Privacy() {
  return (
    <>
      <header className="page-intro"><div className="shell"><Breadcrumbs current="Privacy policy" /><h1>Privacy policy</h1><p>Updated December 1, 2026</p></div></header>
      <div className="shell article-body">
        <section><h2>Who operates this site?</h2><p>{CONTACT.team}, {CONTACT.brokerage}, operates this independent real estate information website. The form sends your enquiry to {CONTACT.team}.</p></section>
        <section><h2>What we collect</h2><p>We collect the name, email, phone number, home preferences and other answers you submit. The form records your permission to respond to the enquiry, the submission page, a browser user agent and a protected IP hash when available for abuse prevention. Permission to respond to an enquiry is separate from permission to send marketing email or SMS.</p></section>
        <section><h2>How the enquiry is used</h2><p>{CONTACT.team} uses your details to reply and follow up about the project you selected. The form saves submissions to the team’s private Google Sheets intake. The team may pass those enquiries through Zapier to Follow Up Boss for contact management and follow-up.</p></section>
        <section><h2>Campaign attribution and Google measurement</h2><p>The site keeps first and latest campaign context in browser storage for up to 30 days per recorded visit. Campaign tags, the page path, referring domain and the presence of ad click signals can be included with an enquiry. This attribution feature stores no form contact details or raw ad click IDs in browser storage.</p><p>When Google measurement is enabled, you can choose whether to allow analytics and advertising measurement. Use Measurement preferences in the footer to change your choice. The Google lead event contains the project, form name and a random submission ID.</p></section>
        <section><h2>Questions and requests</h2><p>For a privacy question or a request to access or correct the details you submitted, email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneLabel}</a>.</p></section>
      </div>
    </>
  );
}
