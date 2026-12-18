"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { whatsappHref } from "@/lib/clinic";
import { doctors } from "@/lib/doctors";
import { getTreatment, treatments } from "@/lib/treatments";

const days = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const times = ["Sabah (08:00 – 12:00)", "Öğleden sonra (12:00 – 16:00)", "Akşamüstü (16:00 – 18:30)"];

/** Hiçbir veri sunucuya gitmez: form, WhatsApp'ta açılacak mesajı hazırlar. */
export function BookingForm() {
  const params = useSearchParams();
  const [topic, setTopic] = useState(getTreatment(params.get("konu") ?? "")?.slug ?? "");
  const [doctor, setDoctor] = useState(doctors.find((d) => d.slug === params.get("hekim"))?.slug as string ?? "");
  const treatment = getTreatment(topic);
  const team = doctors.filter((d) => !treatment || treatment.doctors.includes(d.slug));
  const chosen = team.find((d) => d.slug === doctor);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      "Merhaba, Dentakort’tan randevu almak istiyorum.",
      `Ad soyad: ${String(data.get("ad")).trim()}`,
      treatment && `Konu: ${treatment.title}`,
      chosen && `Hekim: ${chosen.name}`,
      data.get("gun") && `Gün: ${data.get("gun")}`,
      data.get("saat") && `Saat: ${data.get("saat")}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="booking" onSubmit={submit}>
      <label>Adınız soyadınız<input name="ad" required maxLength={80} autoComplete="name" pattern=".*\S.*" title="Adınızı yazın" /></label>
      <label>Konu
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">Emin değilim, muayene olmak istiyorum</option>
          {treatments.map((t) => <option key={t.slug} value={t.slug}>{t.title}</option>)}
        </select>
      </label>
      <fieldset><legend>Hekim tercihiniz</legend>
        {[{ slug: "", name: "Fark etmez" }, ...team].map((d) => (
          <label key={d.slug} className="choice"><input type="radio" name="hekim" checked={(chosen?.slug ?? "") === d.slug} onChange={() => setDoctor(d.slug)} /><span>{d.name}</span></label>
        ))}
      </fieldset>
      <fieldset><legend>Size uygun gün</legend>
        {days.map((d) => <label key={d} className="choice"><input type="radio" name="gun" value={d} /><span>{d}</span></label>)}
      </fieldset>
      <fieldset><legend>Size uygun saat</legend>
        {times.map((t) => <label key={t} className="choice"><input type="radio" name="saat" value={t} /><span>{t}</span></label>)}
      </fieldset>
      <button className="btn btn-green" type="submit">WhatsApp’ta gönder</button>
      <p className="form-note">Mesajınız WhatsApp’ta hazır açılır, siz göndermeden bize ulaşmaz. Randevunuz, biz size dönüp saati onayladığımızda kesinleşir. Bilgilerinizi nasıl işlediğimizi <Link className="text-link" href="/kurumsal/kvkk-aydinlatma-metni">KVKK aydınlatma metninde</Link> okuyabilirsiniz.</p>
    </form>
  );
}
