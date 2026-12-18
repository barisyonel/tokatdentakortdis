import Image from "next/image";
import Link from "next/link";
import { clinic, telHref, whatsappHref } from "@/lib/clinic";
import { corporateLinks } from "@/lib/navigation";
import { treatments } from "@/lib/treatments";
import { Credit } from "./Credit";
import { Wordmark } from "./Wordmark";

export function Visit({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="visit">
      <div className="wrap visit-grid">
        <div className="glass-key">
          <Image src="/img/klinik-cam.webp" alt="Dentakort’un buzlu camlı, pirinç şeritli koridorundan ayrıntı" fill sizes="(max-width: 800px) 30vw, 260px" />
        </div>
        <div className="visit-main">
          <Heading className="display">Tokat’ta, Vali Ayhan Çevik Bulvarı’ndayız.</Heading>
          <a className="big-phone" href={telHref}>{clinic.phone}</a>
          <dl className="facts">
            <div><dt>Adres</dt><dd>{clinic.district}<br />{clinic.street}<br />{clinic.postalCode} Merkez, {clinic.city}</dd></div>
            <div><dt>Çalışma saatleri</dt><dd>{clinic.hoursDays}<br />{clinic.hoursTime}<br />{clinic.hoursClosed}</dd></div>
          </dl>
          <div className="actions">
            <Link className="btn btn-brass" href="/randevu">Randevu al</Link>
            <a className="btn btn-line" href={telHref}>Hemen ara</a>
            <a className="text-link" href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">Yol tarifi alın</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Üst bölümün rengi, alt bilgiye diş kronları hâlinde iner. */
function CrownEdge() {
  return (
    <svg className="crown-edge" aria-hidden="true" width="100%" height="38">
      <defs><pattern id="crowns" width="72" height="38" patternUnits="userSpaceOnUse"><path d="M1 0H71V12C71 28 62 37 52 37C44 37 42 32 36 32C30 32 28 37 20 37C10 37 1 28 1 12Z" fill="var(--olive)" /></pattern></defs>
      <rect width="100%" height="38" fill="url(#crowns)" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <CrownEdge />
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <p className="footer-slogan">{clinic.slogan}</p>
          <div className="actions">
            <Link className="btn btn-brass" href="/randevu">Randevu al</Link>
            <a className="btn btn-line" href={telHref}>Hemen ara</a>
          </div>
        </div>
        <nav aria-label="Kurumsal"><h2>Kurumsal</h2><ul>
          {corporateLinks.slice(0, 2).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
          <li><Link href="/hekimlerimiz">Hekimlerimiz</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/iletisim">İletişim</Link></li>
        </ul></nav>
        <nav aria-label="Tedaviler" className="footer-treatments"><h2>Tedaviler</h2><ul>
          {treatments.map((t) => <li key={t.slug}><Link href={`/tedaviler/${t.slug}`}>{t.keyLabel}</Link></li>)}
        </ul></nav>
        <div><h2>Bize ulaşın</h2>
          <address>
            <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer">{clinic.district}<br />{clinic.street}<br />{clinic.postalCode} Merkez, {clinic.city}</a>
            <a href={telHref}>{clinic.phone}</a>
            <a href={whatsappHref("Merhaba, Dentakort hakkında bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </address>
          <p className="footer-hours">{clinic.hoursDays}<br />{clinic.hoursTime}</p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>{clinic.legalName}. Bu sitedeki bilgiler genel bilgilendirme amaçlıdır; teşhis ve tedavi için hekim muayenesi gerekir.</p>
        <ul>{corporateLinks.slice(2).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        <Credit />
      </div>
    </footer>
  );
}

export function CallBar() {
  return (
    <div className="callbar">
      <a href={telHref}>Hemen ara</a>
      <Link href="/randevu">Randevu al</Link>
    </div>
  );
}
