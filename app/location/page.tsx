import Image from "next/image";
import { ArrowUpRight, MapPin, TrainFront, Trees } from "lucide-react";
import { Breadcrumbs, JsonLd } from "@/components/SiteChrome";
import { CITY_PLAN, GO_STATION, SITE, STORE_ADDRESS, STORE_MAP, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Mount Pleasant West Location | Northwest Brampton & GO Transit", "Explore the northwest Brampton area around Mount Pleasant West, including the GO station, nearby parks and Mattamy’s listed sales office.", "/location", "/images/go-train.webp");

export default function Location() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Neighbourhood", item: SITE.url + "/location" },
      ] }} />
      <section className="page-intro">
        <div className="shell">
          <Breadcrumbs current="Neighbourhood" />
          <h1>Mount Pleasant West in northwest Brampton</h1>
          <p>Explore the GO connection, local parks and the area around Mattamy’s planned community.</p>
        </div>
      </section>
      <section className="shell section location-detail">
        <div className="location-photo">
          <Image src="/images/go-train.webp" alt="A passenger looking out a train window" fill sizes="(max-width: 860px) 94vw, 46vw" preload />
          <span className="photo-credit">Lifestyle photo · Mattamy Homes</span>
        </div>
        <div className="location-copy">
          <h2>Places to visit</h2>
          <ul className="amenity-list">
            <li><TrainFront size={21} /><div><strong>Mount Pleasant GO</strong><br />The Mount Pleasant station is served by the Kitchener line. <a href={GO_STATION}>Check GO Transit for station details</a>.</div></li>
            <li><Trees size={21} /><div><strong>Creditview-Sandalwood Park</strong><br />Find outdoor recreation near Creditview Road and Sandalwood Parkway West. <a href="https://www.google.com/maps/search/?api=1&query=Creditview+Sandalwood+Park+Brampton">Open park directions</a>.</div></li>
            <li><MapPin size={21} /><div><strong>Mount Pleasant Civic Square</strong><br />Explore the village centre and its public gathering spaces near the library. <a href={CITY_PLAN}>View Brampton’s area plan</a>.</div></li>
          </ul>
        </div>
      </section>
      <section className="shell section sales-section">
        <div><p className="eyebrow">Mattamy store · Coming soon</p><h2>Sales office</h2><p>{STORE_ADDRESS}</p><p>Mattamy lists this as the sales office address. Check with the builder for opening hours and confirm your lot’s location separately.</p>
        <div className="inline-actions"><a className="button" href={STORE_MAP}>Get directions <ArrowUpRight size={16} /></a><a className="text-link" href={SITE.source}>Check the builder page <ArrowUpRight size={16} /></a></div></div>
      </section>
    </>
  );
}
