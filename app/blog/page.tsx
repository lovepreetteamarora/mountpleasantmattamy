import { ArrowUpRight } from "lucide-react";
import { GuideCard } from "@/components/GuideCard";
import { Breadcrumbs, JsonLd } from "@/components/SiteChrome";
import { posts, postUrl } from "@/lib/posts";
import { SITE, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Mount Pleasant West Buyer Guides | Brampton New Homes", "Read buyer guides for Mattamy’s Mount Pleasant West, covering release details, floor plans, home types, GO Transit and Orchard Park in Caledon.", "/blog");

export default function Blog() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Mount Pleasant West Buyer Guides", url: SITE.url + "/blog", mainEntity: { "@type": "ItemList", itemListElement: posts.map((post, index) => ({ "@type": "ListItem", position: index + 1, url: SITE.url + postUrl(post.slug) })) } }} />
      <section className="page-intro">
        <div className="shell">
          <Breadcrumbs current="Buyer guides" />
          <h1>Mount Pleasant West buyer guides</h1>
          <p>Read what Mattamy has confirmed, see how to compare the homes and explore the neighbourhood before the first release.</p>
        </div>
      </section>
      <section className="shell section">
        <div className="guide-grid blog-grid">{posts.map((post) => <GuideCard key={post.slug} post={post} />)}</div>
        <a className="button article-cta" href="/#register">Get release updates <ArrowUpRight size={16} /></a>
      </section>
    </>
  );
}
