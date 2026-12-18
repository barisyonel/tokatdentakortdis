import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { Visit } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ToothScene } from "@/components/ToothScene";
import { telHref, whatsappHref } from "@/lib/clinic";
import { doctors } from "@/lib/doctors";
import { breadcrumbs, faqSchema, serviceSchema } from "@/lib/schema";
import { getTreatment, treatmentPhoto, treatments } from "@/lib/treatments";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return { title: `Tokat ${t.title.toLocaleLowerCase("tr")}`, description: `${t.short} Tokat Dentakort Diş Kliniği, randevu: 0540 356 60 06.`, alternates: { canonical: `/tedaviler/${t.slug}` } };
}

export default async function Page({ params }: Props) {
  const t = getTreatment((await params).slug);
  if (!t) notFound();
  const team = doctors.filter((d) => t.doctors.includes(d.slug));
  const photo = treatmentPhoto[t.slug];
  const related = treatments.filter((o) => o.group === t.group && o.slug !== t.slug);
  return (
    <>
      <div className="page-head"><div className="wrap split-head"><div>
        <nav aria-label="Sayfa yolu" className="crumbs"><Link href="/tedaviler">Tedaviler</Link><span aria-hidden="true">/</span><span>{t.keyLabel}</span></nav>
        <h1 className="display">{t.title}</h1>
        <p className="lead">{t.short}</p>
        <div className="actions">
          <Link className="btn btn-brass" href={`/randevu?konu=${t.slug}`}>Randevu al</Link>
          <a className="btn btn-line" href={telHref}>Hemen ara</a>
        </div>
      </div><ToothScene treatment={{ slug: t.slug, title: t.title }} large /></div></div>

      <div className="section wrap article">
        <article>
          {t.intro.map((p) => <p key={p} className="intro">{p}</p>)}
          <Image className="article-photo" src={photo.src} alt={photo.alt} width={1536} height={1024} sizes="(max-width: 800px) 92vw, 720px" />
          <h2>Ne zaman gerekir?</h2>
          <ul className="ticks">{t.when.map((w) => <li key={w}>{w}</li>)}</ul>
          <h2>Nasıl ilerler?</h2>
          <ol className="steps">{t.process.map((s) => <li key={s}>{s}</li>)}</ol>
          <h2>Sık sorulanlar</h2>
          <Faq items={t.faqs} />
        </article>
        <aside>
          <h2>Dentakort’ta bu tedaviyi uygulayan {team.length > 1 ? "hekimler" : "hekim"}</h2>
          <ul className="mini-team">
            {team.map((d) => (
              <li key={d.slug}><Link href={`/hekimlerimiz/${d.slug}`}>
                <Image src={d.photo.src} width={d.photo.width} height={d.photo.height} alt="" sizes="96px" />
                <span>{d.name}</span>
              </Link></li>
            ))}
          </ul>
          <Link className="btn btn-green" href={`/randevu?konu=${t.slug}`}>Randevu al</Link>
          <a className="text-link" href={whatsappHref(`Merhaba, Dentakort için randevu almak istiyorum. İlgilendiğim konu: ${t.title}.`)} target="_blank" rel="noopener noreferrer">WhatsApp’tan yazın</a>
          {related.length > 0 && (<>
            <h2>İlgili tedaviler</h2>
            <ul className="related">{related.map((r) => <li key={r.slug}><Link href={`/tedaviler/${r.slug}`}>{r.title}</Link></li>)}</ul>
          </>)}
        </aside>
      </div>
      <Visit />
      <JsonLd data={serviceSchema(t)} />
      <JsonLd data={faqSchema(t.faqs)} />
      <JsonLd data={breadcrumbs([{ name: "Ana sayfa", path: "/" }, { name: "Tedaviler", path: "/tedaviler" }, { name: t.title, path: `/tedaviler/${t.slug}` }])} />
    </>
  );
}
