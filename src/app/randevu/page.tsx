import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { clinic, telHref } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Randevu Al",
  description: "Dentakort Tokat Diş Kliniği’nden randevu isteyin: konuyu, hekimi ve size uygun zamanı seçin. Telefon: 0540 356 60 06.",
  alternates: { canonical: "/randevu" },
};

export default function Page() {
  return (
    <>
      <div className="page-head photo-head compact">
        <Image src="/img/aletler.webp" alt="" fill sizes="100vw" preload style={{ objectPosition: "60% 35%" }} />
        <div className="wrap">
        <h1 className="display">Randevu alın</h1>
        <p className="lead">Konuyu ve size uygun zamanı seçin, isteğinizi WhatsApp’tan bize gönderin.</p>
      </div></div>
      <div className="section wrap article">
        <Suspense fallback={<p>Form yükleniyor. Beklemek istemezseniz {clinic.phone} numarasını arayabilirsiniz.</p>}><BookingForm /></Suspense>
        <aside>
          <h2>Telefonla daha hızlı</h2>
          <p>Ağrınız varsa veya bugün için yer soracaksanız bizi arayın.</p>
          <a className="btn btn-green" href={telHref}>Hemen ara: {clinic.phone}</a>
          <p>{clinic.hoursDays}<br />{clinic.hoursTime}<br />{clinic.hoursClosed}</p>
        </aside>
      </div>
    </>
  );
}
