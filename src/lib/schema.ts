import { clinic, siteUrl } from "./clinic";
import { doctors, type Doctor } from "./doctors";
import type { Post } from "./posts";
import { treatments, type Treatment } from "./treatments";

const clinicId = `${siteUrl}/#klinik`;

export const person = (d: Doctor) => ({
  "@type": "Person",
  "@id": `${siteUrl}/hekimlerimiz/${d.slug}#kisi`,
  name: d.name.replace("Dt. ", ""),
  honorificPrefix: "Dt.",
  jobTitle: "Diş hekimi",
  url: `${siteUrl}/hekimlerimiz/${d.slug}`,
  image: `${siteUrl}${d.photo.src}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: d.school },
  worksFor: { "@id": clinicId },
  sameAs: [d.instagram],
});

export const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": clinicId,
  name: clinic.legalName,
  alternateName: ["Dentakort", "Dentakort Diş Kliniği"],
  slogan: clinic.slogan,
  url: siteUrl,
  telephone: clinic.phoneE164,
  image: `${siteUrl}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.district}, ${clinic.street}`,
    addressLocality: "Tokat Merkez",
    addressRegion: clinic.city,
    postalCode: clinic.postalCode,
    addressCountry: "TR",
  },
  geo: { "@type": "GeoCoordinates", latitude: clinic.lat, longitude: clinic.lng },
  hasMap: clinic.mapUrl,
  areaServed: { "@type": "City", name: clinic.city },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: clinic.opens,
    closes: clinic.closes,
  },
  sameAs: [clinic.instagram],
  employee: doctors.map(person),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tedaviler",
    itemListElement: treatments.map((t) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: t.title, url: `${siteUrl}/tedaviler/${t.slug}` },
    })),
  },
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path}` })),
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (t: Treatment) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: t.title,
  description: t.short,
  url: `${siteUrl}/tedaviler/${t.slug}`,
  areaServed: { "@type": "City", name: clinic.city },
  provider: { "@id": clinicId },
});

export const articleSchema = (p: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.summary,
  image: `${siteUrl}${p.image}`,
  datePublished: p.date,
  inLanguage: "tr",
  mainEntityOfPage: `${siteUrl}/blog/${p.slug}`,
  author: { "@id": clinicId },
  publisher: { "@id": clinicId },
});
