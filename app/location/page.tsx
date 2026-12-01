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
          <p>If you’re thinking of moving here, try your usual commute from the area. Then take a walk through Civic Square or spend some time at the park.</p>
        </div>
      </section>
      <section className="shell section location-detail">
        <div className="location-photo">
          <Image src="/images/go-train.webp" alt="A passenger looking out a train window" fill sizes="(max-width: 860px) 94vw, 46vw" preload />
          <span className="photo-credit">Lifestyle photo · Mattamy Homes</span>
        </div>
        <div className="location-copy">
          <h2>Three stops to make when you visit</h2>
          <ul className="amenity-list">
            <li><TrainFront size={21} /><div><strong>Mount Pleasant GO, 1600 Bovaird Drive West</strong><br />Catch the Kitchener line here or transfer to Brampton Transit. If you plan to use the 505 Züm Bovaird, check both directions for the hours you’ll actually travel. <a href={GO_STATION}>Check GO Transit for station details</a>.</div></li>
            <li><Trees size={21} /><div><strong>Creditview-Sandalwood Park, 10510 Creditview Road</strong><br />Brampton lists soccer and cricket fields, an Activity Hub and about three kilometres of walking trails. <a href="https://www.google.com/maps/search/?api=1&query=Creditview+Sandalwood+Park+Brampton">Open park directions</a>.</div></li>
            <li><MapPin size={21} /><div><strong>Mount Pleasant Civic Square, 100 Commuter Drive</strong><br />You’ll find the Mount Pleasant Village library branch here. Outside, there’s a playground and a rink that operates in winter when conditions allow. <a href={CITY_PLAN}>View Brampton’s area plan</a>.</div></li>
          </ul>
        </div>
      </section>
      <section className="shell section sales-section">
        <h2>Try your usual route</h2>
        <p>Time the whole trip from the neighbourhood to work, including getting to the station and waiting for a connection. Check the ride home too, especially if you work late or need to pick someone up along the way.</p>
        <p>Once you have a lot address, try the route from that address and check which schools serve it. A visit to the sales office gives you a starting point for getting to know the area.</p>
      </section>
      <section className="shell section sales-section">
        <div><p className="eyebrow">Mattamy store · Coming soon</p><h2>Sales office</h2><p>{STORE_ADDRESS}</p><p>Mattamy lists this as the sales office address. Check with the builder for opening hours and confirm your lot’s location separately.</p>
        <div className="inline-actions"><a className="button" href={STORE_MAP}>Get directions <ArrowUpRight size={16} /></a><a className="text-link" href={SITE.source}>Check the builder page <ArrowUpRight size={16} /></a></div></div>
      </section>
    </>
  );
}
