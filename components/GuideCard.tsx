import { ArrowUpRight } from "lucide-react";
import { postUrl, posts } from "@/lib/posts";

export function GuideCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <article className="guide-card">
      <p className="eyebrow">{post.category}</p>
      <h3><a href={postUrl(post.slug)}>{post.title}</a></h3>
      <p>{post.description}</p>
      <a className="round-link" aria-label={`Read ${post.title}`} href={postUrl(post.slug)}><ArrowUpRight size={19} /></a>
    </article>
  );
}
