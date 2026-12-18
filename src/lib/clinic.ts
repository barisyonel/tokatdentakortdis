/** Klinik bilgileri tek yerden yönetilir. Kaynak: klinik Instagram profili ve Google işletme kaydı. */
export const clinic = {
  name: "Dentakort",
  legalName: "Özel Dentakort Ağız ve Diş Sağlığı Polikliniği",
  slogan: "Güzel gülüşler, doğru dokunuşlardan geçer.",
  phone: "0540 356 60 06",
  phoneE164: "+905403566006",
  street: "Vali Ayhan Çevik Bulvarı 69/A",
  district: "Kaşıkcıbağları Mahallesi",
  postalCode: "60100",
  city: "Tokat",
  hoursDays: "Pazartesi – Cumartesi",
  hoursTime: "08:00 – 18:30",
  hoursClosed: "Pazar günleri kapalı",
  opens: "08:00",
  closes: "18:30",
  lat: 40.3469595,
  lng: 36.5438507,
  mapUrl: "https://maps.app.goo.gl/LSqDrLKMs6yevHs48",
  instagram: "https://www.instagram.com/dentakort/",
} as const;

export const telHref = `tel:${clinic.phoneE164}`;

export const whatsappHref = (message: string) =>
  `https://wa.me/${clinic.phoneE164.replace("+", "")}?text=${encodeURIComponent(message)}`;

/** Alan adı netleşince NEXT_PUBLIC_SITE_URL ile verilir. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
