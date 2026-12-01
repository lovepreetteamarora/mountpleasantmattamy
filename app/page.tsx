import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, House, MapPin, TrainFront, Trees } from "lucide-react";
import { GuideCard } from "@/components/GuideCard";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/SiteChrome";
import { CONTACT, FAQ, ORCHARD_LINK, SITE } from "@/lib/site";
import { posts } from "@/lib/posts";

const homeTypes = [
  { title: "WideLot® townhomes", info: "Compare room widths, parking and interior versus end-unit layouts when the model plans are released.", Icon: House },
  { title: "Detached homes", info: "Look at lot depth, garage space and how the floor plan works for your household as release details become available.", Icon: House },
];

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": SITE.url + "/#project-guide",
        url: SITE.url + "/",
        name: "Mount Pleasant West by Mattamy Homes in Brampton",
        isPartOf: { "@id": SITE.url + "/#website" },
        primaryImageOfPage: { "@type": "ImageObject", url: SITE.url + SITE.image },
        about: {
          "@type": "Place",
          name: SITE.name,
          url: SITE.source,
          containedInPlace: { "@type": "City", name: "Brampton, Ontario" },
        },
        mentions: { "@type": "Organization", name: SITE.builder, url: "https://mattamyhomes.com/" },
      }} />
      <section className="hero" aria-labelledby="project-title">
        <Image className="hero-image" src={SITE.image} alt={SITE.imageAlt} fill sizes="100vw" preload quality={82} />
        <div className="hero-shade" />
        <div className="shell hero-content">
          <p className="hero-status"><span></span> Coming soon · Northwest Brampton</p>
          <h1 id="project-title">Mount Pleasant<br />West</h1>
          <p className="hero-summary">New WideLot® townhomes and detached homes by Mattamy Homes in northwest Brampton.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#register">Get release updates <ArrowUpRight size={18} /></a>
            <a className="hero-secondary" href="#homes">Explore the homes <ArrowDown size={16} /></a>
          </div>
        </div>
        <span className="photo-credit">Lifestyle photo · Mattamy Homes</span>
      </section>

      <div className="fact-band">
        <dl className="shell facts">
          <div><dt>Builder</dt><dd>Mattamy Homes</dd></div>
          <div><dt>Home types</dt><dd>WideLot® towns & detached</dd></div>
          <div><dt>Neighbourhood</dt><dd>Northwest Brampton</dd></div>
          <div><dt>Transit</dt><dd>Mount Pleasant GO</dd></div>
        </dl>
      </div>

      <section className="shell section homes-section" id="homes">
        <div className="section-head">
          <div><p className="eyebrow">The homes</p><h2>Townhomes and detached homes</h2></div>
          <p>Mattamy has announced two home types for Mount Pleasant West. The builder’s public page lists the community as coming soon. <a href={SITE.source}>See Mattamy’s project page</a>.</p>
        </div>
        <div className="home-grid">
          {homeTypes.map(({ title, info, Icon }) => (
            <article className="home-card" key={title}>
              <div className="icon-badge"><Icon aria-hidden="true" size={25} strokeWidth={1.55} /></div>
              <h3>{title}</h3>
              <p>{info}</p>
              <a className="text-link" href="#register">Ask for availability <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
        <div className="release-note">
          <p><strong>Looking for prices or floor plans?</strong> Mattamy has yet to publish the price list, floor plans and closing dates on its public project page.</p>
          <a className="text-link" href="/blog/mount-pleasant-west-prices-floor-plans-release">Read the release guide <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="location-band" aria-labelledby="location-title">
        <div className="shell location-grid">
          <div className="location-photo">
            <Image src="/images/brampton-recreation.webp" alt="Cricket players walking across a field" fill sizes="(max-width: 860px) 95vw, 48vw" />
            <span className="photo-credit">Lifestyle photo · Mattamy Homes</span>
          </div>
          <div className="location-copy">
            <p className="eyebrow">The neighbourhood</p>
            <h2 id="location-title">Northwest Brampton, near Mount Pleasant GO</h2>
            <ul className="amenity-list">
              <li><TrainFront size={20} /><div><strong>Mount Pleasant GO</strong><br />Kitchener line service toward Union Station.</div></li>
              <li><Trees size={20} /><div><strong>Creditview-Sandalwood Park</strong><br />Local recreation and outdoor space.</div></li>
              <li><MapPin size={20} /><div><strong>Mount Pleasant Civic Square</strong><br />A village gathering place near the library.</div></li>
            </ul>
            <a className="text-link" href="/location">See the area and sales office <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="shell section" id="guides">
        <div className="section-head">
          <div><p className="eyebrow">Buyer guides</p><h2>Before you choose a home</h2></div>
          <a className="text-link" href="/blog">All buyer guides <ArrowUpRight size={17} /></a>
        </div>
        <div className="guide-grid">
          {posts.slice(0, 3).map((post) => <GuideCard key={post.slug} post={post} />)}
        </div>
        <aside className="compare-strip" aria-label="Compare with Orchard Park">
          <div>
            <h3>Also looking in Caledon?</h3>
            <p>Compare Mount Pleasant West with Orchard Park, Caivan’s planned community of towns and detached homes near Mayfield and Chinguacousy.</p>
          </div>
          <div>
            <a className="text-link" href="/blog/mount-pleasant-west-vs-orchard-park-caledon">Compare the communities <ArrowUpRight size={15} /></a>
            <a className="text-link" href={ORCHARD_LINK}>Visit Orchard Park by Caivan <ArrowUpRight size={15} /></a>
          </div>
        </aside>
      </section>

      <section className="faq-band" id="faq">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Project FAQ</p><h2>Frequently asked questions</h2></div>
          <div className="questions">
            {FAQ.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}<span aria-hidden="true"></span></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="register-band" id="register">
        <div className="shell register-grid">
          <div className="register-copy">
            <p className="eyebrow">Mount Pleasant West</p>
            <h2>Get pricing and release updates</h2>
            <p>Tell Team Arora which homes you’re considering. Ask about prices, floor plans and availability as Mattamy releases the details.</p>
            <a className="text-link" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phoneLabel} <ArrowUpRight size={16} /></a>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
