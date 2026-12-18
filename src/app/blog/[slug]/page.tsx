import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PostList } from "@/components/PostList";
import { telHref } from "@/lib/clinic";
import { getPost, posts } from "@/lib/posts";
import { articleSchema, breadcrumbs } from "@/lib/schema";
import { getTreatment } from "@/lib/treatments";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.summary, publishedTime: p.date, images: [p.image] } };
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const treatment = getTreatment(post.treatment);
  const i = posts.indexOf(post);
  const more = [posts[(i + 1) % posts.length], posts[(i + 2) % posts.length]];
  return (
    <>
      <div className="page-head post-head"><div className="wrap">
        <nav aria-label="Sayfa yolu" className="crumbs"><Link href="/blog">Blog</Link><span aria-hidden="true">/</span><time dateTime={post.date}>{new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></nav>
        <h1 className="display">{post.title}</h1>
        <p className="lead">{post.summary}</p>
      </div></div>
      <div className="wrap post-cover"><Image src={post.image} alt={post.alt} width={1536} height={1024} sizes="(max-width: 1440px) 92vw, 1312px" preload /></div>
      <div className="section wrap article">
        <article>
          {post.sections.map((s, n) => (
            <section key={s.h ?? n}>
              {s.h && <h2>{s.h}</h2>}
              {s.p.map((t) => <p key={t} className={s.h ? undefined : "intro"}>{t}</p>)}
              {s.list && <ul className="ticks">{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <p className="note-box">Bu yazı genel bilgi verir, muayenenin yerini tutmaz. Şikâyetiniz varsa bir diş hekimine başvurun.</p>
        </article>
        <aside>
          <h2>Bu konuyu hekimimizle konuşun</h2>
          <Link className="btn btn-green" href={`/randevu?konu=${post.treatment}`}>Randevu al</Link>
          <a className="text-link" href={telHref}>Hemen ara</a>
          {treatment && (<><h2>İlgili tedavi</h2><ul className="related"><li><Link href={`/tedaviler/${treatment.slug}`}>{treatment.title}</Link></li></ul></>)}
        </aside>
      </div>
      <section className="section wrap more-posts"><h2 className="display">Okumaya devam edin</h2><PostList posts={more} /></section>
      <JsonLd data={articleSchema(post)} />
      <JsonLd data={breadcrumbs([{ name: "Ana sayfa", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])} />
    </>
  );
}
