import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT, SITE } from "@/lib/site";
import { MeasurementSettings } from "./Measurement";
import { MobileMenu } from "./MobileMenu";

const nav = [
  { label: "The homes", href: "/#homes" },
  { label: "Neighbourhood", href: "/location" },
  { label: "Buyer guides", href: "/blog" },
  { label: "FAQ", href: "/#faq" },
];

function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-icon" aria-hidden="true"><i></i><i></i><i></i></span>
      <span><strong>Mount Pleasant West</strong><small>Brampton · Mattamy Homes</small></span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="/" aria-label="Mount Pleasant West home"><Wordmark /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a href="/#register" className="button header-cta">Get updates <ArrowUpRight size={15} /></a>
          <MobileMenu links={nav} />
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <a href="/" aria-label="Mount Pleasant West home"><Wordmark /></a>
            <p>Independent project information by {CONTACT.team}. Registration requests information from {CONTACT.team} and does not reserve a home.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="/#homes">The homes</a>
            <a href="/location">Neighbourhood</a>
            <a href="/blog">Buyer guides</a>
            <a href={SITE.source}>Official Mattamy Homes project <ArrowUpRight size={14} /></a>
          </nav>
          <div className="footer-contact">
            <strong>{CONTACT.agent} · {CONTACT.team}</strong>
            <span>{CONTACT.brokerage}</span>
            <a href={`tel:${CONTACT.phone}`}><Phone size={15} /> {CONTACT.phoneLabel}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {CONTACT.team}. Lifestyle photography via Mattamy Homes.</span>
          <a href="/privacy-policy">Privacy policy</a>
          <MeasurementSettings />
        </div>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ current, blog }: { current: string; blog?: boolean }) {
  const items = [{ label: "Home", path: "/" }, ...(blog ? [{ label: "Buyer guides", path: "/blog" }] : [])];
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {items.map(({ label, path }) => <a key={path} href={path}>{label}</a>)}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
