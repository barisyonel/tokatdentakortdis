import type { Metadata } from "next";
import Image from "next/image";
import { PostList } from "@/components/PostList";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Ağız ve Diş Sağlığı Blogu",
  description: "Dentakort Tokat diş kliniğinden implant bakımı, diş sıkma, kanal tedavisi, günlük ağız bakımı ve estetik kaplamalar üzerine yazılar.",
  alternates: { canonical: "/blog" },
};

export default function Page() {
  return (
    <>
      <div className="page-head photo-head compact">
        <Image src="/img/bakim.webp" alt="" fill sizes="100vw" preload style={{ objectPosition: "60% 60%" }} />
        <div className="wrap">
        <h1 className="display">Ağız ve diş sağlığı yazıları</h1>
        <p className="lead">Muayenede en çok konuşulan konuları kısa ve anlaşılır biçimde yazdık.</p>
      </div></div>
      <div className="section wrap"><PostList posts={posts} level="h2" /></div>
    </>
  );
}
