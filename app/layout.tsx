import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@/app/globals.css";
import { CONTACT, SITE, pageMetadata } from "@/lib/site";
import { JsonLd, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Measurement } from "@/components/Measurement";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...pageMetadata(
    "Mount Pleasant West by Mattamy Homes | Brampton New Homes",
    "Explore Mount Pleasant West by Mattamy Homes. Get release, price and floor plan updates for WideLot® townhomes and detached homes in northwest Brampton.",
    "/",
  ),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "WebSite", "@id": SITE.url + "/#website", url: SITE.url, name: "Mount Pleasant West by Mattamy Homes | Team Arora", inLanguage: "en-CA", publisher: { "@id": SITE.url + "/#publisher" } },
          { "@type": "RealEstateAgent", "@id": SITE.url + "/#publisher", name: CONTACT.team, url: CONTACT.url, telephone: CONTACT.phone, email: CONTACT.email, areaServed: "Brampton, Ontario" },
        ] }} />
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        <Measurement />
      </body>
    </html>
  );
}
