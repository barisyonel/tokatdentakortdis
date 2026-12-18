import Link from "next/link";
import { corporateLinks } from "@/lib/navigation";

export function CorporateNav({ current }: { current: string }) {
  return (
    <aside>
      <nav aria-label="Kurumsal sayfalar">
        <h2>Kurumsal</h2>
        <ul className="side-nav">
          {corporateLinks.map((l) => <li key={l.href}><Link href={l.href} aria-current={l.href === current ? "page" : undefined}>{l.label}</Link></li>)}
        </ul>
      </nav>
      <Link className="btn btn-green" href="/randevu">Randevu al</Link>
    </aside>
  );
}
