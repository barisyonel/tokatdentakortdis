import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/clinic";
import { doctors } from "@/lib/doctors";
import { corporateLinks } from "@/lib/navigation";
import { posts } from "@/lib/posts";
import { treatments } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tedaviler", "/hekimlerimiz", "/iletisim", "/randevu", "/blog", ...corporateLinks.map((l) => l.href), ...posts.map((p) => `/blog/${p.slug}`), ...doctors.map((d) => `/hekimlerimiz/${d.slug}`), ...treatments.map((t) => `/tedaviler/${t.slug}`)].map((p) => ({ url: `${siteUrl}${p || "/"}` }));
}
