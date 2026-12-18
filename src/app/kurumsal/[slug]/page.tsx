import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CorporateNav } from "@/components/CorporateNav";
import { JsonLd } from "@/components/JsonLd";
import { getLegalPage, legalPages } from "@/lib/corporate";
import { breadcrumbs } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => legalPages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getLegalPage((await params).slug);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `/kurumsal/${p.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const page = getLegalPage((await params).slug);
  if (!page) notFound();
  const path = `/kurumsal/${page.slug}`;
  return (
    <>
      <div className="page-head"><div className="wrap">
        <h1 className="display">{page.title}</h1>
        <p className="lead">{page.lead}</p>
      </div></div>
      <div className="section wrap article">
        <article className="legal-text">
          {page.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul className="ticks">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
        </article>
        <CorporateNav current={path} />
      </div>
      <JsonLd data={breadcrumbs([{ name: "Ana sayfa", path: "/" }, { name: page.title, path }])} />
    </>
  );
}
