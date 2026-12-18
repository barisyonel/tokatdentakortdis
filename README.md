# Dentakort web sitesi

Next.js (App Router) ile yapılmış, veritabanı içermeyen statik site. Randevu formu bilgileri sunucuya göndermez, hazır bir WhatsApp mesajı açar.

```bash
npm install
npm run dev
npm run build && npm start
```

- Telefon, adres, çalışma saatleri: `src/lib/clinic.ts`
- Hekimler: `src/lib/doctors.ts`
- Tedaviler, tuş adları ve metinler: `src/lib/treatments.ts`
- Tedavi animasyonları: `src/components/ToothScene.tsx`, kaydırmalı implant bölümü: `src/components/ImplantStory.tsx`
- KVKK, gizlilik, çerez, hasta hakları: `src/lib/corporate.ts` (taslak, hukuki onay gerekir)
- Blog yazıları: `src/lib/posts.ts`
- Menü bağlantıları: `src/lib/navigation.ts`
- Görseller: `public/img/`. Hekim ve klinik fotoğrafları gerçektir, diğerleri yapay zekâ ile üretilmiş temsili görsellerdir.
- Renkler ve stiller: `src/app/globals.css`

Yayına almadan önce `NEXT_PUBLIC_SITE_URL` ortam değişkenine gerçek alan adını yazın (örnek: `https://alanadiniz.com`).
Canonical adresler, site haritası ve yapısal veri bu değeri kullanır.
