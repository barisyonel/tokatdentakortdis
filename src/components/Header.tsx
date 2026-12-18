"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clinic, telHref } from "@/lib/clinic";
import { corporateLinks } from "@/lib/navigation";
import { groups, treatments } from "@/lib/treatments";
import { Credit } from "./Credit";
import { Wordmark } from "./Wordmark";

type Menu = "kurumsal" | "tedaviler";

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<Menu | null>(null);
  const path = usePathname();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) { setMenu(null); setOpen(false); } };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  const close = () => { setMenu(null); setOpen(false); };
  const link = (href: string, label: string) => (
    <Link className="nav-link" href={href} aria-current={path.startsWith(href) ? "page" : undefined} onClick={close}>{label}</Link>
  );
  const drop = (id: Menu, label: string, base: string, children: React.ReactNode) => (
    <div
      className={menu === id ? `drop drop-${id} is-open` : `drop drop-${id}`}
      onPointerEnter={(e) => { if (e.pointerType === "mouse" && !open) setMenu(id); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse" && !open) setMenu(null); }}
    >
      <button type="button" className={path.startsWith(base) ? "nav-link current" : "nav-link"} aria-expanded={menu === id} aria-controls={`menu-${id}`}
        // Farede üzerine gelmek zaten açar; tıklama yalnızca klavye, dokunma ve mobil menüde açıp kapatır.
        onClick={(e) => { const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setMenu(mouse && !open ? id : menu === id ? null : id); }}>
        {label}<svg viewBox="0 0 12 8" width="11" height="8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
      </button>
      <div className="panel" id={`menu-${id}`}>{children}</div>
    </div>
  );

  return (
    <>
      <div className="topbar"><div className="wrap">
        <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">{clinic.street}, {clinic.city}</a>
        <span>{clinic.hoursDays} {clinic.hoursTime}</span>
        <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
      </div></div>
      <header className="header" ref={ref} onKeyDown={(e) => e.key === "Escape" && close()}>
        <div className="wrap header-row">
          <Link href="/" aria-label="Dentakort ana sayfa" onClick={close}><Wordmark /></Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => { setOpen(!open); setMenu(null); }}>{open ? "Kapat" : "Menü"}</button>
          <nav id="menu" aria-label="Ana menü" className={open ? "nav open" : "nav"}>
            {drop("kurumsal", "Kurumsal", "/kurumsal", (
              <ul>{corporateLinks.map((l) => <li key={l.href}><Link href={l.href} onClick={close}>{l.label}</Link></li>)}</ul>
            ))}
            {drop("tedaviler", "Tedaviler", "/tedaviler", (<>
              {groups.map((g) => (
                <div key={g}><p>{g}</p><ul>{treatments.filter((t) => t.group === g).map((t) => <li key={t.slug}><Link href={`/tedaviler/${t.slug}`} onClick={close}>{t.title}</Link></li>)}</ul></div>
              ))}
              <Link className="text-link" href="/tedaviler" onClick={close}>Tüm tedavileri görün</Link>
            </>))}
            {link("/hekimlerimiz", "Hekimlerimiz")}
            {link("/blog", "Blog")}
            {link("/iletisim", "İletişim")}
            <span className="nav-cta">
              <a className="btn btn-line" href={telHref}>Hemen ara</a>
              <Link className="btn btn-brass" href="/randevu" onClick={close}>Randevu al</Link>
            </span>
            <Credit />
          </nav>
        </div>
      </header>
    </>
  );
}
