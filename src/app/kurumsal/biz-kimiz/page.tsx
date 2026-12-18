import type { Metadata } from "next";
import Image from "next/image";
import { CorporateNav } from "@/components/CorporateNav";
import { DoctorPair } from "@/components/Doctors";
import { Visit } from "@/components/Footer";
import { clinic } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Biz Kimiz",
  description: "Dentakort, Dt. Samet Kütükcü ve Dt. Nadir Coşkun’un birlikte çalıştığı Tokat diş kliniği. Nasıl çalıştığımızı ve hekimlerimizi tanıyın.",
  alternates: { canonical: "/kurumsal/biz-kimiz" },
};

export default function Page() {
  return (
    <>
      <div className="page-head photo-head">
        <Image src="/img/molar.webp" alt="" fill sizes="100vw" preload />
        <div className="wrap">
          <h1 className="display">Biz kimiz?</h1>
          <p className="lead">{clinic.slogan}</p>
        </div>
      </div>
      <div className="section wrap article">
        <article>
          <p className="intro">Dentakort, Tokat Merkez’de Dt. Samet Kütükcü ve Dt. Nadir Coşkun’un birlikte hasta kabul ettiği özel ağız ve diş sağlığı polikliniğidir.</p>
          <p>İki hekimimiz de Tokat’ta yıllarca hasta baktıktan sonra aynı çatı altında çalışmaya karar verdi. Muayeneden cerrahiye, kanal tedavisinden estetik uygulamalara kadar planı birlikte konuşuyorlar.</p>
          <h2>Nasıl çalışıyoruz?</h2>
          <ul className="ticks">
            <li><strong>Önce teşhis.</strong> Tedaviye, muayene bulgularını ve seçenekleri size anlattıktan sonra başlarız.</li>
            <li><strong>Sağlam dokuyu korumak.</strong> Aynı sonuca daha az işlemle ulaşılabiliyorsa onu öneririz.</li>
            <li><strong>Anlaşılır plan.</strong> Kaç randevu gerektiğini, sürecin sınırlarını ve bakımını baştan konuşuruz.</li>
            <li><strong>Takip.</strong> İşlem bittiğinde kontrol randevunuzu da planlarız.</li>
          </ul>
          <h2>Hekimlerimiz</h2>
          <DoctorPair />
        </article>
        <CorporateNav current="/kurumsal/biz-kimiz" />
      </div>
      <Visit />
    </>
  );
}
