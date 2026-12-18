import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Visit } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { telHref } from "@/lib/clinic";
import { doctors, getDoctor } from "@/lib/doctors";
import { breadcrumbs, person } from "@/lib/schema";
import { treatments } from "@/lib/treatments";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => doctors.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDoctor((await params).slug);
  if (!d) return {};
  return { title: `${d.name}, Tokat Diş Hekimi`, description: `${d.name}: ${d.school} mezunu (${d.year}). ${d.summary} Tokat Dentakort Diş Kliniği’nde hasta kabul ediyor.`, alternates: { canonical: `/hekimlerimiz/${d.slug}` } };
}

export default async function Page({ params }: Props) {
  const d = getDoctor((await params).slug);
  if (!d) notFound();
  const areas = treatments.filter((t) => t.note > 0 && t.doctors.includes(d.slug));
  return (
    <>
      <div className="profile"><div className="wrap profile-grid">
        <div className="portrait"><Image src={d.photo.src} width={d.photo.width} height={d.photo.height} alt={`${d.name}, Tokat diş hekimi`} sizes="(max-width: 800px) 92vw, 460px" preload /></div>
        <div className="profile-copy">
          <nav aria-label="Sayfa yolu" className="crumbs"><Link href="/hekimlerimiz">Hekimlerimiz</Link><span aria-hidden="true">/</span><span>{d.name}</span></nav>
          <h1 className="display">{d.name}</h1>
          <p className="lead">{d.school}, {d.year}</p>
          {d.bio.map((p) => <p key={p}>{p}</p>)}
          <div className="actions">
            <Link className="btn btn-brass" href={`/randevu?hekim=${d.slug}`}>Randevu al</Link>
            <a className="btn btn-line" href={telHref}>Hemen ara</a>
            <a className="text-link" href={d.instagram} target="_blank" rel="noopener noreferrer">Instagram’da görün</a>
          </div>
        </div>
      </div></div>
      <section className="section wrap">
        <h2 className="display">Çalışma alanları</h2>
        <ul className="areas">{areas.map((t) => <li key={t.slug}><Link href={`/tedaviler/${t.slug}`}>{t.title}</Link></li>)}</ul>
      </section>
      <Visit />
      <JsonLd data={{ "@context": "https://schema.org", ...person(d) }} />
      <JsonLd data={breadcrumbs([{ name: "Ana sayfa", path: "/" }, { name: "Hekimlerimiz", path: "/hekimlerimiz" }, { name: d.name, path: `/hekimlerimiz/${d.slug}` }])} />
    </>
  );
}
