import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DoctorPair } from "@/components/Doctors";
import { Faq } from "@/components/Faq";
import { Visit } from "@/components/Footer";
import { ImplantStory } from "@/components/ImplantStory";
import { JsonLd } from "@/components/JsonLd";
import { Keyboard } from "@/components/Keyboard";
import { PostList } from "@/components/PostList";
import { TreatmentTiles } from "@/components/TreatmentTiles";
import { posts } from "@/lib/posts";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const faqs = [
  { q: "Dentakort Diş Kliniği Tokat’ta nerede?", a: "Tokat Merkez’de, Kaşıkcıbağları Mahallesi Vali Ayhan Çevik Bulvarı 69/A adresindeyiz." },
  { q: "Dentakort’ta hangi diş doktorları çalışıyor?", a: "Kliniğimizde iki diş hekimi hasta kabul ediyor: Dt. Samet Kütükcü ve Dt. Nadir Coşkun." },
  { q: "Cumartesi günü açık mısınız?", a: "Evet. Pazartesiden cumartesiye 08:00 – 18:30 arasında açığız. Pazar günleri kapalıyız." },
  { q: "Nasıl randevu alabilirim?", a: "0540 356 60 06 numarasını arayabilir ya da Randevu al sayfasından konuyu ve size uygun zamanı seçip bize WhatsApp’tan yazabilirsiniz." },
];

const visitSteps = [
  { t: "Dinleriz", d: "Şikâyetinizi, beklentinizi ve sağlık geçmişinizi konuşuruz." },
  { t: "İnceleriz", d: "Dişlere, diş etlerine ve kapanışa birlikte bakarız. Gerekirse röntgen isteriz." },
  { t: "Anlatırız", d: "Seçenekleri, süreyi ve sınırlarını açıklarız. Kararı birlikte veririz." },
  { t: "İzleriz", d: "Tedavi bittikten sonra kontrollerle sonucu takip ederiz." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Keyboard>
          <h1 className="display">Tokat’ta güzel gülüşler doğru dokunuşlardan geçer.</h1>
          <p className="lead">Dentakort, Vali Ayhan Çevik Bulvarı’nda iki diş hekiminin birlikte çalıştığı bir Tokat diş kliniği.</p>
        </Keyboard>
      </section>

      <section className="section wrap doctors-section">
        <div className="doctors-intro">
          <h2 className="display">Aynı planda buluşan iki diş hekimi</h2>
          <p>İyi bir tedavi planında sağlık, işlev ve görünüm birbirini tamamlar. Bu yüzden planı tek başımıza değil, birlikte konuşarak yaparız.</p>
          <p>Dt. Samet Kütükcü ve Dt. Nadir Coşkun, Tokat’ta yıllarca hasta baktıktan sonra Dentakort çatısı altında bir araya geldi.</p>
          <p><Link className="text-link" href="/kurumsal/biz-kimiz">Bizi yakından tanıyın</Link></p>
        </div>
        <DoctorPair />
      </section>

      <ImplantStory />

      <section className="section wrap">
        <h2 className="display">Tokat’ta sunduğumuz diş tedavileri</h2>
        <TreatmentTiles />
      </section>

      <section className="section measure">
        <div className="wrap">
          <div className="measure-top">
            <h2 className="display">İlk randevudan son kontrole</h2>
            <Image src="/img/aletler.webp" alt="Keten örtü üzerinde ağız aynası, sond ve presel" width={1920} height={1080} sizes="(max-width: 800px) 92vw, 620px" />
          </div>
          <ol className="bars">
            {visitSteps.map((s) => (<li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>))}
          </ol>
        </div>
      </section>

      <section className="section wrap">
        <div className="title-row"><h2 className="display">Diş sağlığı üzerine yazılar</h2><Link className="text-link" href="/blog">Tüm yazıları görün</Link></div>
        <PostList posts={posts.slice(0, 3)} />
      </section>

      <section className="section wrap faq-section">
        <h2 className="display">Gelmeden önce sorulanlar</h2>
        <Faq items={faqs} />
      </section>

      <Visit />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
