"use client";

import { useRef } from "react";
import { ArrowUpRight, Menu } from "lucide-react";

export function MobileMenu({ links }: { links: { label: string; href: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="site-menu" ref={menu}>
      <summary aria-label="Navigation menu"><Menu size={23} /></summary>
      <nav aria-label="Mobile navigation">
        {links.map(({ label, href }) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a href="/#register" onClick={close}>Get updates <ArrowUpRight size={16} /></a>
      </nav>
    </details>
  );
}
