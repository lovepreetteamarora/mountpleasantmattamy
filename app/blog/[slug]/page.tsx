import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { GuideCard } from "@/components/GuideCard";
import { Breadcrumbs, JsonLd } from "@/components/SiteChrome";
import { posts, postUrl } from "@/lib/posts";
import { CONTACT, SITE, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return pageMetadata(post.title, post.description, postUrl(slug), post.image, "article");
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const url = SITE.url + postUrl(slug);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "BlogPosting", "@id": url + "#article", headline: post.title, description: post.description, image: SITE.url + post.image, datePublished: SITE.reviewed, dateModified: SITE.reviewed, inLanguage: "en-CA", author: { "@type": "Organization", name: CONTACT.team, url: CONTACT.url }, publisher: { "@id": SITE.url + "/#publisher" }, mainEntityOfPage: url },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Buyer guides", item: SITE.url + "/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ] },
      ] }} />
      <article>
        <header className="page-intro">
          <div className="shell">
            <Breadcrumbs blog current={post.category} />
            <h1>{post.title}</h1>
            <p>By {CONTACT.team} · <time dateTime={SITE.reviewed}>December 1, 2026</time></p>
          </div>
        </header>
        <div className="shell article-body">
          <figure className="article-photo">
            <Image src={post.image} alt={post.alt} fill sizes="(max-width: 820px) 94vw, 790px" preload />
            <figcaption className="photo-credit">Lifestyle photo · Mattamy Homes</figcaption>
          </figure>
          <p className="article-lead">{post.intro}</p>
          {post.sections.map(({ title, paragraphs }) => (
            <section key={title}><h2>{title}</h2>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
          ))}
          <section className="article-sources">
            <h2>Sources</h2>
            <ul>{post.sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
          </section>
          <a className="button article-cta" href="/#register">Ask Team Arora for updates <ArrowUpRight size={16} /></a>
        </div>
      </article>
      <section className="related-guides">
        <div className="shell">
          <h2>More buyer guides</h2>
          <div className="guide-grid">
            {posts.filter((item) => item.slug !== slug).map((item) => <GuideCard key={item.slug} post={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
