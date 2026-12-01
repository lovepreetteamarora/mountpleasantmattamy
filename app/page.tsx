import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, House, MapPin, TrainFront, Trees } from "lucide-react";
import { GuideCard } from "@/components/GuideCard";
import { LeadForm } from "@/components/LeadForm";
import { JsonLd } from "@/components/SiteChrome";
import { CONTACT, FAQ, ORCHARD_LINK, SITE } from "@/lib/site";
import { posts } from "@/lib/posts";

const homeTypes = [
  { title: "WideLot® townhomes", info: "When the plans come out, compare an interior town with an end unit. Look at where the windows are, how much room there is around the dining table and whether your car fits in the garage.", Icon: House },
  { title: "Detached homes", info: "Put the floor plan next to the lot drawing. The floor plan tells you what fits indoors. The lot drawing helps you judge how much driveway and usable backyard space comes with the home.", Icon: House },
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
          <h1 id="project-title">Mount Pleasant West</h1>
          <p className="hero-summary">Mattamy Homes is bringing WideLot® townhomes and detached homes to northwest Brampton, near Mount Pleasant GO.</p>
          <div className="hero-actions">
            <a className="button hero-cta" href="#register">Get release updates <ArrowUpRight size={18} /></a>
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
          <p>Mattamy has announced two home types for Mount Pleasant West. If you’re weighing both, think about where you need the space most. That could be around the kitchen table, in the garage or out in the yard. <a href={SITE.source}>See Mattamy’s project page</a>.</p>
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
          <p><strong>Waiting for the price list?</strong> Mattamy’s public project page still lists Mount Pleasant West as coming soon. Prices, model plans, deposit amounts and closing dates are pending.</p>
          <a className="text-link" href="/blog/mount-pleasant-west-prices-floor-plans-release">Read the release guide <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="register-band" id="register">
        <div className="shell register-grid">
          <div className="register-copy">
            <p className="eyebrow">Mount Pleasant West</p>
            <h2>Get pricing and release updates</h2>
            <p>Tell us which home type you’re looking at and what you’d like to know. Team Arora can follow up about pricing, floor plans or available lots as Mattamy shares the details.</p>
            <a className="text-link" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phoneLabel} <ArrowUpRight size={16} /></a>
          </div>
          <LeadForm />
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
            <h2 id="location-title">Around Mount Pleasant GO</h2>
            <ul className="amenity-list">
              <li><TrainFront size={20} /><div><strong>Mount Pleasant GO</strong><br />Start at 1600 Bovaird Drive West if you’re trying the Kitchener line commute. Brampton Transit also connects at the station.</div></li>
              <li><Trees size={20} /><div><strong>Creditview-Sandalwood Park</strong><br />The park on Creditview Road has cricket and soccer fields. You can also walk the trails around the Activity Hub.</div></li>
              <li><MapPin size={20} /><div><strong>Mount Pleasant Civic Square</strong><br />Stop at the library on Commuter Drive, then check out the playground and the square’s seasonal skating rink.</div></li>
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
    </>
  );
}
