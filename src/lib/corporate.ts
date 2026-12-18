import { clinic } from "./clinic";

export type LegalPage = { slug: string; title: string; description: string; lead: string; sections: { h: string; p?: string[]; list?: string[] }[] };

const address = `${clinic.district} ${clinic.street}, ${clinic.postalCode} Merkez/${clinic.city}`;

/** TASLAK: hukuki metinler yayından önce kliniğin hukuk danışmanınca onaylanmalıdır. */
export const legalPages: LegalPage[] = [
  {
    slug: "hasta-haklari",
    title: "Hasta hakları",
    description: "Dentakort Tokat diş kliniğinde hastaların bilgi alma, hekim seçme, mahremiyet, onay ve başvuru hakları.",
    lead: "Kliniğimize geldiğinizde hangi haklara sahip olduğunuzu ve bunları nasıl kullanacağınızı burada bulabilirsiniz.",
    sections: [
      { h: "Temel haklarınız", p: ["Hasta hakları, Hasta Hakları Yönetmeliği ile güvence altındadır. Başlıca haklarınız şunlardır:"], list: ["Sağlık durumunuz, önerilen tedavi, seçenekleri ve riskleri hakkında anlaşılır biçimde bilgi almak", "Sizi tedavi edecek hekimi tanımak, seçmek ve değiştirmek", "Muayene ve tedavi sırasında mahremiyetinizin korunmasını istemek", "Bilgilendirildikten sonra tedaviyi kabul etmek, reddetmek veya durdurmak", "Kayıtlarınızı incelemek ve bir örneğini istemek", "İkinci bir hekimden görüş almak"] },
      { h: "Sizden beklediklerimiz", list: ["Geçirdiğiniz hastalıkları, alerjilerinizi ve kullandığınız ilaçları eksiksiz bildirmek", "Randevunuza gelemeyecekseniz bizi önceden aramak", "Tedavi sonrası önerilere ve kontrol randevularına uymak"] },
      { h: "Başvuru yolları", p: [`Öneri ve şikâyetlerinizi kliniğimize yüz yüze, yazılı olarak veya ${clinic.phone} numarasından iletebilirsiniz.`, "Ayrıca Sağlık Bakanlığı İletişim Merkezi’ni (SABİM) 184 numaradan arayabilir ya da İl Sağlık Müdürlüğü’ne başvurabilirsiniz."] },
    ],
  },
  {
    slug: "kvkk-aydinlatma-metni",
    title: "KVKK aydınlatma metni",
    description: "Dentakort’un 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki aydınlatma metni.",
    lead: "6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi uyarınca, kişisel verilerinizi neden ve nasıl işlediğimizi açıklıyoruz.",
    sections: [
      { h: "Veri sorumlusu", p: [`Veri sorumlusu, ${address} adresinde bulunan ${clinic.legalName}’dir.`] },
      { h: "Hangi verileri işliyoruz?", list: ["Kimlik ve iletişim bilgileri: ad, soyad, telefon numarası", "Randevu bilgileri: ilgilendiğiniz konu, hekim ve zaman tercihi", "Tedavi sürecinde sağlık bilgileri: şikâyet, muayene bulguları, röntgen ve tedavi kayıtları", "İşlem ve ödeme bilgileri: fatura için gereken bilgiler"] },
      { h: "İşleme amaçları", list: ["Randevunuzu planlamak ve sizinle iletişim kurmak", "Teşhis, tedavi ve bakım hizmetlerini yürütmek", "Mevzuatın istediği kayıtları tutmak ve bildirimleri yapmak", "Fatura ve muhasebe işlemlerini yürütmek"] },
      { h: "Hukuki sebepler", p: ["Genel nitelikli verileriniz, Kanun’un 5. maddesindeki sözleşmenin kurulması veya ifası, hukuki yükümlülük ve ilgili kişinin haklarına zarar vermemek kaydıyla meşru menfaat sebeplerine dayanarak işlenir.", "Sağlık verileriniz, Kanun’un 6. maddesi kapsamında, sır saklama yükümlülüğü altındaki kişilerce tıbbi teşhis, tedavi ve bakım hizmetlerinin yürütülmesi amacıyla; bunun dışındaki durumlarda açık rızanızla işlenir."] },
      { h: "Toplama yöntemi", p: ["Verileriniz; telefon görüşmeleri, WhatsApp mesajları, klinikte doldurulan formlar, muayene ve görüntüleme işlemleri yoluyla toplanır.", "Bu internet sitesindeki randevu formu bilgilerinizi sunucumuza kaydetmez. Yazdıklarınız, siz gönderdiğinizde WhatsApp üzerinden bize ulaşır."] },
      { h: "Aktarım", p: ["Verileriniz yasal yükümlülükler kapsamında Sağlık Bakanlığı’na ve yetkili kamu kurumlarına, tedavinizin gerektirdiği ölçüde diş laboratuvarlarına ve mali işlemler için yetkili hizmet sağlayıcılara aktarılabilir.", "WhatsApp, yurt dışında yerleşik bir şirketin hizmetidir. Bu kanalı kullanmak istemezseniz bizi telefonla arayabilirsiniz. Sağlık bilgilerinizi WhatsApp’tan göndermemenizi öneririz."] },
      { h: "Saklama süresi", p: ["Verileriniz ilgili mevzuatta öngörülen süre boyunca, süre öngörülmemişse işleme amacının gerektirdiği süre kadar saklanır; ardından silinir, yok edilir veya anonim hâle getirilir."] },
      { h: "Haklarınız", p: ["Kanun’un 11. maddesine göre aşağıdaki haklara sahipsiniz:"], list: ["Verilerinizin işlenip işlenmediğini öğrenmek ve bilgi istemek", "İşleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenmek", "Aktarıldığı üçüncü kişileri bilmek", "Eksik veya yanlış verilerin düzeltilmesini istemek", "Şartları oluştuğunda silinmesini veya yok edilmesini istemek", "Otomatik analiz sonucu aleyhinize çıkan sonuca itiraz etmek", "Kanuna aykırı işleme nedeniyle zararınızın giderilmesini istemek"] },
      { h: "Başvuru", p: [`Taleplerinizi kimliğinizi doğrulayan bilgilerle birlikte yazılı olarak ${address} adresine iletebilirsiniz. Başvurunuz en geç otuz gün içinde sonuçlandırılır.`] },
    ],
  },
  {
    slug: "gizlilik-politikasi",
    title: "Gizlilik politikası",
    description: "Dentakort internet sitesini kullanırken hangi bilgilerin işlendiği ve işlenmediği.",
    lead: "Bu sayfa yalnızca internet sitemizi kapsar. Klinikteki veri işleme süreçleri KVKK aydınlatma metninde anlatılır.",
    sections: [
      { h: "Üyelik ve kayıt yok", p: ["Sitemizde üyelik, ödeme veya dosya yükleme bulunmaz. Siteyi kimliğinizi bildirmeden gezebilirsiniz."] },
      { h: "Randevu formu", p: ["Formdaki bilgiler tarayıcınızda bir WhatsApp mesajına dönüştürülür. Sunucumuza gönderilmez ve sitede saklanmaz.", "Mesajı WhatsApp’ta siz gönderene kadar bize hiçbir bilgi ulaşmaz."] },
      { h: "Dış bağlantılar", p: ["WhatsApp, Google Haritalar ve Instagram bağlantılarına dokunduğunuzda bu hizmetlerin kendi gizlilik koşulları geçerli olur."] },
      { h: "Teknik kayıtlar", p: ["Sitenin barındırıldığı altyapı, güvenlik amacıyla IP adresi ve erişim zamanı gibi standart sunucu kayıtları tutabilir."] },
    ],
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez politikası",
    description: "Dentakort internet sitesinin çerez kullanımı hakkında bilgi.",
    lead: "Sitemiz şu anda çerez kullanmıyor. Bu yüzden sizden çerez onayı da istemiyoruz.",
    sections: [
      { h: "Çerez nedir?", p: ["Çerez, bir internet sitesinin tarayıcınıza kaydettiği küçük metin dosyasıdır. Tercihleri hatırlamak, ziyaretleri ölçmek veya reklam göstermek için kullanılabilir."] },
      { h: "Sitemizdeki durum", p: ["Reklam, analiz veya sosyal medya çerezi yerleştirmiyoruz. Yazı tipleri ve görseller kendi sunucumuzdan gelir."] },
      { h: "Değişiklik olursa", p: ["İleride analiz veya reklam aracı eklersek bu sayfayı güncelleriz ve zorunlu olmayan çerezler için önceden onayınızı isteriz."] },
    ],
  },
];

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug);
