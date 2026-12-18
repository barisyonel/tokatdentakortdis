import type { DoctorSlug } from "./doctors";

export type Treatment = {
  slug: string;
  /** Klavyedeki tuş sırası (0–11) */
  note: number;
  /** Tuşun üzerindeki kısa ad */
  keyLabel: string;
  title: string;
  group: "Başlangıç" | "Onarım" | "Cerrahi" | "Estetik" | "Çene";
  short: string;
  intro: string[];
  when: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  doctors: DoctorSlug[];
};

/** Tedavi sayfalarındaki fotoğraflar (üretilmiş temsili görseller). */
export const treatmentPhoto: Record<string, { src: string; alt: string }> = {
  "dis-muayenesi": { src: "/img/aletler.webp", alt: "Ağız aynası, sond ve presel" },
  "protetik-dis-tedavisi": { src: "/img/molar.webp", alt: "Porselen azı dişi modeli" },
  "implant": { src: "/img/implant.webp", alt: "Kron, dayanak ve titanyum implant vidası" },
  "implant-ustu-protez": { src: "/img/implant.webp", alt: "Kron, dayanak ve titanyum implant vidası" },
  "kanal-tedavisi": { src: "/img/kesit.webp", alt: "Kök kanallarını gösteren diş kesiti modeli" },
  "gulus-tasarimi": { src: "/img/lamina.webp", alt: "Porselen laminalar ve seramik kronlar" },
  "agiz-dis-cene-cerrahisi": { src: "/img/aletler.webp", alt: "Ağız aynası, sond ve presel" },
  "zirkonyum-porselen-kaplama": { src: "/img/lamina.webp", alt: "Porselen laminalar ve seramik kronlar" },
  "masseter-botulinum-toksin": { src: "/img/gece-plagi.webp", alt: "Şeffaf gece plağı" },
  "lamina-veneer": { src: "/img/lamina.webp", alt: "Işığı geçiren porselen laminalar" },
  "cene-eklemi-tedavisi": { src: "/img/gece-plagi.webp", alt: "Şeffaf gece plağı" },
  "dis-beyazlatma": { src: "/img/bakim.webp", alt: "Diş fırçası, diş ipi ve ara yüz fırçaları" },
};

const both: DoctorSlug[] = ["samet-kutukcu", "nadir-coskun"];

export const treatments: Treatment[] = [
  {
    slug: "dis-muayenesi",
    note: 0,
    keyLabel: "İlk muayene",
    title: "Diş muayenesi ve tedavi planı",
    group: "Başlangıç",
    short: "Şikâyetinizi dinler, ağzınızı bütün olarak inceler ve seçenekleri sırasıyla anlatırız.",
    intro: [
      "Doğru tedavi, doğru teşhisle başlar. İlk muayenede yalnızca ağrıyan dişe değil; diş etlerine, kapanışa, eski dolgu ve kaplamalara da bakılır.",
      "Muayenenin sonunda elinizde bir yol haritası olur: hangi işlem acil, hangisi bekleyebilir, hangi seçenekleriniz var.",
    ],
    when: ["Ağrı, hassasiyet veya diş eti kanaması varsa", "Uzun süredir diş hekimine gitmediyseniz", "Bir tedavi için ikinci görüş almak istiyorsanız", "Şikâyetiniz yok ama düzenli kontrol zamanı geldiyse"],
    process: ["Şikâyetiniz, genel sağlık durumunuz ve kullandığınız ilaçlar konuşulur.", "Dişler, diş etleri ve kapanış incelenir; gerekirse röntgen istenir.", "Bulgular ve tedavi seçenekleri size açıklanır, sıralama birlikte yapılır."],
    faqs: [
      { q: "Muayeneye gelirken ne getirmeliyim?", a: "Varsa eski röntgenlerinizi ve düzenli kullandığınız ilaçların listesini getirmeniz yeterlidir." },
      { q: "Ne sıklıkla kontrole gelmeliyim?", a: "Kontrol aralığı kişiye göre değişir. Hekiminiz ağız sağlığınıza göre size uygun aralığı söyler." },
    ],
    doctors: both,
  },
  {
    slug: "protetik-dis-tedavisi",
    note: 1,
    keyLabel: "Protez",
    title: "Protetik diş tedavisi",
    group: "Onarım",
    short: "Eksik veya aşırı yıpranmış dişleri kaplama, köprü ya da protezle yeniden işlevine kavuşturur.",
    intro: [
      "Protetik tedavi, kaybedilen diş dokusunun veya eksik dişlerin yerine konmasıdır. Amaç yalnızca boşluğu kapatmak değil; çiğnemeyi, konuşmayı ve yüzün desteğini geri kazandırmaktır.",
      "Birden fazla dişi ilgilendiren durumlarda bütün ağız birlikte planlanır. Buna ağız rehabilitasyonu denir.",
    ],
    when: ["Bir veya daha fazla diş eksikse", "Dişlerde ileri aşınma ya da kırık varsa", "Mevcut protez oynuyor veya vuruyorsa", "Çiğneme tek tarafa kaydıysa"],
    process: ["Kalan dişler, çene kemiği ve kapanış değerlendirilir.", "Sabit, hareketli veya implant destekli seçenekler karşılaştırılır.", "Ölçü alınır, provalar yapılır ve protez ağza uyumlandırılır."],
    faqs: [
      { q: "Sabit protez mi, hareketli protez mi?", a: "Kalan diş sayısı, kemik durumu ve beklentiniz belirleyicidir. Seçenekler muayeneden sonra netleşir." },
      { q: "Yeni proteze alışmak ne kadar sürer?", a: "Süre kişiden kişiye değişir. İlk dönemde kontrol randevularıyla vuran veya rahatsız eden noktalar düzeltilir." },
    ],
    doctors: both,
  },
  {
    slug: "implant",
    note: 2,
    keyLabel: "İmplant",
    title: "İmplant tedavisi",
    group: "Cerrahi",
    short: "Eksik dişin kökü yerine çene kemiğine yerleştirilir; üzerine kaplama, köprü veya protez yapılır.",
    intro: [
      "Dental implant, kaybedilen diş kökünün görevini üstlenen ve çene kemiğine yerleştirilen bir parçadır. Üzerine kaplama, köprü veya protez yapılabilir.",
      "Komşu dişlerin küçültülmesini gerektirmemesi önemli bir özelliğidir. Uygun olup olmadığınızı kemik yapınız ve genel sağlığınız belirler.",
    ],
    when: ["Tek diş eksikliğinde", "Birden fazla yan yana diş eksikliğinde", "Hareketli protezin tutunması zayıfsa", "Komşu sağlam dişlere dokunulmak istenmiyorsa"],
    process: ["Muayene ve röntgenle kemik miktarı, sağlık geçmişi değerlendirilir.", "İmplant, lokal anestezi altında çene kemiğine yerleştirilir.", "Kemikle kaynaşma süresi beklenir; süreyi hekiminiz izler.", "Ölçü alınır ve implantın üzerine dişiniz yapılır."],
    faqs: [
      { q: "İmplant yapılırken ağrı olur mu?", a: "İşlem lokal anestezi altında yapılır. Sonrasında görülebilecek ağrı ve şişlik için hekiminiz önerilerde bulunur." },
      { q: "Herkese implant yapılabilir mi?", a: "Hayır. Kontrolsüz diyabet, bazı ilaçlar, yoğun sigara kullanımı ve yetersiz kemik gibi durumlar ayrıca değerlendirilmelidir." },
    ],
    doctors: ["nadir-coskun"],
  },
  {
    slug: "implant-ustu-protez",
    note: 3,
    keyLabel: "İmplant üstü protez",
    title: "İmplant üstü protez",
    group: "Cerrahi",
    short: "Kemikle kaynaşan implantın üzerine, çiğnemeye uygun kaplama, köprü veya protez yapılır.",
    intro: [
      "İmplant tek başına bir diş değildir; onu kullanılır hâle getiren, üzerine yapılan protezdir. Biçimi, yüksekliği ve temas noktaları implantın ömrünü doğrudan etkiler.",
      "Eksik diş sayısına göre tek kaplama, köprü veya implantlara tutunan hareketli protez planlanabilir.",
    ],
    when: ["İmplantınız iyileşme dönemini tamamladıysa", "Mevcut implant üstü kaplamanız gevşediyse veya kırıldıysa", "Dişsiz çenede daha sabit duran bir protez isteniyorsa"],
    process: ["İmplantın kemikle kaynaşması kontrol edilir.", "Ölçü alınır ve üst yapı planlanır.", "Provada uyum, kapanış ve renk kontrol edilir.", "Protez takılır, bakımının nasıl yapılacağı anlatılır."],
    faqs: [
      { q: "Başka yerde yapılan implantın üzerine diş yapılır mı?", a: "İmplantın markası ve durumu bilinirse çoğu zaman değerlendirilebilir. Varsa implant kartınızı getirin." },
      { q: "Bakımı nasıl yapılır?", a: "Günlük fırçalamaya ek olarak ara yüz temizliği gerekir. Düzenli kontroller implant çevresini korumaya yardımcı olur." },
    ],
    doctors: both,
  },
  {
    slug: "kanal-tedavisi",
    note: 4,
    keyLabel: "Kanal tedavisi",
    title: "Kanal tedavisi",
    group: "Onarım",
    short: "Dişin iltihaplanan iç dokusu temizlenir, kök kanalları doldurulur ve diş ağızda tutulur.",
    intro: [
      "Çürük veya darbe dişin sinirine ulaştığında dolgu tek başına yeterli olmaz. Endodontik tedavide hasta doku çıkarılır, kanallar temizlenip şekillendirilir ve sızdırmaz biçimde doldurulur.",
      "Amaç, çekilmesi gerekebilecek bir dişi ağızda tutmaktır.",
    ],
    when: ["Geceleri artan veya kendiliğinden başlayan ağrıda", "Sıcak ve soğuğa uzun süren hassasiyette", "Diş etinde şişlik veya akıntı varsa", "Darbe sonrası diş renk değiştirdiyse"],
    process: ["Röntgen ve testlerle sorunlu diş belirlenir.", "Diş uyuşturulur ve kanallar temizlenir.", "Kanallar doldurulur.", "Dişin durumuna göre dolgu veya kaplama yapılır."],
    faqs: [
      { q: "Kanal tedavisi kaç seansta biter?", a: "Dişin kök yapısına ve iltihabın durumuna göre tek veya birkaç seans sürebilir." },
      { q: "Kanal tedavili diş kaplanmak zorunda mı?", a: "Her zaman değil. Kalan diş dokusunun miktarına göre dolgu yeterli olabilir ya da kaplama önerilebilir." },
    ],
    doctors: both,
  },
  {
    slug: "gulus-tasarimi",
    note: 5,
    keyLabel: "Gülüş tasarımı",
    title: "Gülüş tasarımı",
    group: "Estetik",
    short: "Dişlerin rengi, biçimi ve diş eti çizgisi yüzünüzle birlikte planlanır.",
    intro: [
      "Gülüş tasarımı tek bir işlem değil, bir planlamadır. Dişlerin boyu, rengi, dizilimi ve diş eti seviyesi; dudak hareketi ve yüz oranlarıyla birlikte ele alınır.",
      "Planda beyazlatma, lamina, zirkonyum veya diş eti düzenlemesi yer alabilir. Bazen de en doğru karar, sağlıklı dişe hiç dokunmamaktır.",
    ],
    when: ["Dişlerinizin rengi veya biçimi sizi rahatsız ediyorsa", "Dişler arasında boşluk varsa", "Gülerken diş eti fazla görünüyorsa", "Eski dolgu ve kaplamalar renk farkı yaratıyorsa"],
    process: ["Beklentiniz dinlenir, yüz ve ağız değerlendirilir.", "Önce diş ve diş eti sağlığıyla ilgili sorunlar çözülür.", "Yapılacak işlemler ve sınırları size açıklanır.", "Onayladığınız plan adım adım uygulanır."],
    faqs: [
      { q: "Gülüş tasarımı kaç gün sürer?", a: "Seçilen işlemlere bağlıdır. Süre, muayeneden sonra planla birlikte söylenir." },
      { q: "Dişlerim kesilir mi?", a: "Kullanılacak yönteme göre değişir. Dişten kaldırılacak doku miktarı işlemden önce size anlatılır." },
    ],
    doctors: both,
  },
  {
    slug: "agiz-dis-cene-cerrahisi",
    note: 6,
    keyLabel: "Cerrahi",
    title: "Ağız, diş ve çene cerrahisi",
    group: "Cerrahi",
    short: "Gömülü yirmi yaş dişi ve komplike çekimler gibi cerrahi uygulamaları kapsar.",
    intro: [
      "Her diş basit bir çekimle alınamaz. Gömülü kalmış, kırılmış veya kökleri zorlu dişlerde küçük bir cerrahi işlem gerekebilir.",
      "Cerrahi kararı, dişin konumu ve çevresindeki yapılar röntgende görüldükten sonra verilir.",
    ],
    when: ["Yirmi yaş dişi ağrı veya şişlik yapıyorsa", "Diş diş eti altında kırıldıysa", "Gömülü diş komşu dişe zarar veriyorsa", "Protez veya implant öncesi hazırlık gerekiyorsa"],
    process: ["Röntgenle dişin konumu ve köklerin yapısı incelenir.", "Bölge uyuşturulur ve işlem yapılır.", "Gerekirse dikiş atılır, bakım önerileri verilir.", "Kontrolde iyileşme izlenir."],
    faqs: [
      { q: "Her yirmi yaş dişi çekilmeli mi?", a: "Hayır. Sorun çıkarmayan, düzgün sürmüş ve temizlenebilen yirmi yaş dişi yerinde kalabilir." },
      { q: "Çekimden sonra nelere dikkat edilir?", a: "İlk saatlerde tamponu ısırmak, sigaradan uzak durmak ve bölgeyi çalkalamamak önemlidir. Ayrıntılı öneriler işlemden sonra verilir." },
    ],
    doctors: both,
  },
  {
    slug: "zirkonyum-porselen-kaplama",
    note: 7,
    keyLabel: "Zirkonyum",
    title: "Zirkonyum ve porselen kaplama",
    group: "Estetik",
    short: "Madde kaybı fazla olan dişi koruyan, doğal görünüme yakın kaplamalardır.",
    intro: [
      "Zirkonyum, metal içermeyen dayanıklı bir altyapı malzemesidir. Işığı geçirme özelliği sayesinde ön bölgede de kullanılabilir.",
      "Malzeme seçimi dişin ağızdaki yerine, gelen çiğneme kuvvetine ve altındaki dişin rengine göre yapılır.",
    ],
    when: ["Dişte dolguyla onarılamayacak kadar madde kaybı varsa", "Kanal tedavisinden sonra diş zayıfladıysa", "Eski metal destekli kaplamalar değişecekse", "Köprüyle eksik diş tamamlanacaksa"],
    process: ["Diş ve diş eti sağlığı kontrol edilir.", "Diş hazırlanır, ölçü alınır ve geçici takılır.", "Provada biçim, renk ve kapanışa bakılır.", "Kaplama kalıcı olarak yapıştırılır."],
    faqs: [
      { q: "Zirkonyum mu, porselen mi?", a: "Zirkonyum altyapının üzerine de porselen işlenebilir. Hangi malzemenin uygun olduğu dişin yerine ve kuvvete göre belirlenir." },
      { q: "Kaplamalı diş çürür mü?", a: "Kaplama çürümez; ancak kenarındaki doğal diş çürüyebilir. Fırçalama, ara yüz temizliği ve kontrol bu yüzden sürmelidir." },
    ],
    doctors: both,
  },
  {
    slug: "masseter-botulinum-toksin",
    note: 8,
    keyLabel: "Diş sıkma",
    title: "Diş sıkma ve masseter botulinum toksin",
    group: "Çene",
    short: "Bruksizmde aşırı çalışan çiğneme kasının gücünü geçici olarak azaltmaya yönelik uygulamadır.",
    intro: [
      "Diş sıkma ve gıcırdatma (bruksizm) dişlerde aşınmaya, kırıklara, sabah yorgun uyanan bir çeneye ve baş ağrısına yol açabilir.",
      "Masseter kasına uygulanan botulinum toksin, uygun hastalarda kasın kuvvetini geçici olarak azaltır. Gece plağı ve alışkanlıkların düzenlenmesi de planın parçası olabilir.",
    ],
    when: ["Sabahları çene veya şakak ağrısıyla uyanıyorsanız", "Dişlerinizde aşınma ya da kırık oluşuyorsa", "Çene kaslarınız belirginleştiyse", "Yakınlarınız gece diş gıcırdattığınızı söylüyorsa"],
    process: ["Kaslar, dişlerdeki aşınma ve çene eklemi değerlendirilir.", "Gece plağı, kas uygulaması veya ikisi birlikte planlanır.", "Uygulama yapılırsa etkisi kontrol randevusunda izlenir."],
    faqs: [
      { q: "Etkisi kalıcı mı?", a: "Hayır, etkisi geçicidir. Tekrar gerekip gerekmediğine kontrolde karar verilir." },
      { q: "Kimlere uygulanmaz?", a: "Hamilelik, emzirme ve bazı kas-sinir hastalıklarında uygulanmaz. Sağlık geçmişinizi ve ilaçlarınızı mutlaka paylaşın." },
    ],
    doctors: both,
  },
  {
    slug: "lamina-veneer",
    note: 9,
    keyLabel: "Lamina",
    title: "Lamina veneer (yaprak porselen)",
    group: "Estetik",
    short: "Dişin ön yüzüne yapıştırılan ince porselen tabakalardır.",
    intro: [
      "Lamina, dişin yalnızca görünen yüzüne yapıştırılan ince bir porselen yapraktır. Renk, biçim ve küçük dizilim sorunlarında kaplamaya göre daha az doku kaldırılmasıyla uygulanabilir.",
      "Her dişe uygun değildir. Büyük madde kaybı, ileri çapraşıklık veya kontrolsüz diş sıkma varsa başka seçenekler konuşulur.",
    ],
    when: ["Beyazlatmayla açılmayan renklenmelerde", "Ön dişlerde küçük kırık ve aşınmalarda", "Dişler arasındaki küçük boşluklarda", "Biçimi diğerlerinden farklı dişlerde"],
    process: ["Uygunluk değerlendirilir, beklenen sonuç konuşulur.", "Gerekiyorsa diş yüzeyi ince biçimde hazırlanır.", "Ölçü alınır, prova yapılır.", "Laminalar yapıştırılır ve kapanış kontrol edilir."],
    faqs: [
      { q: "Lamina ile zirkonyum kaplama arasındaki fark nedir?", a: "Lamina dişin ön yüzünü, kaplama dişin tamamını örter. Seçim kalan sağlam doku miktarına bağlıdır." },
      { q: "Lamina takılınca nelere dikkat edilmeli?", a: "Sert cisimleri ön dişlerle ısırmamak gerekir. Diş sıkma varsa gece plağı önerilebilir." },
    ],
    doctors: both,
  },
  {
    slug: "cene-eklemi-tedavisi",
    note: 10,
    keyLabel: "Çene eklemi",
    title: "Çene eklemi rahatsızlıkları",
    group: "Çene",
    short: "Çenede ses, kilitlenme ve ağrının nedeni araştırılır, buna göre bir yaklaşım belirlenir.",
    intro: [
      "Temporomandibular eklem, alt çeneyi kafatasına bağlar; konuşurken ve çiğnerken sürekli çalışır. Kas, eklem veya kapanış kaynaklı sorunlar ağrı ve hareket kısıtlılığı yapabilir.",
      "Önce sorunun kaynağı bulunur. Gerekli görülürse ilgili uzmanlık alanlarına yönlendirme yapılır.",
    ],
    when: ["Ağzınızı açarken ses geliyorsa", "Çeneniz takılıyor veya kilitleniyorsa", "Kulak önünde, şakakta ya da çenede ağrı varsa", "Ağzınızı eskisi kadar açamıyorsanız"],
    process: ["Çene hareketleri, kaslar ve kapanış incelenir.", "Gerekirse görüntüleme istenir.", "Plak, egzersiz, alışkanlık düzenlemesi veya yönlendirme planlanır.", "Şikâyetler kontrollerle izlenir."],
    faqs: [
      { q: "Çenemden ses geliyor ama ağrı yok, gelmeli miyim?", a: "Ağrısız ses her zaman tedavi gerektirmez. Yine de muayenede baktırmak, zamanla değişip değişmediğini izlemeyi kolaylaştırır." },
      { q: "Çenem kilitlenirse ne yapmalıyım?", a: "Zorlayarak açmaya çalışmayın ve bizi arayın. Ağzınızı hiç kapatamıyorsanız acil servise başvurun." },
    ],
    doctors: both,
  },
  {
    slug: "dis-beyazlatma",
    note: 11,
    keyLabel: "Beyazlatma",
    title: "Diş beyazlatma ve estetik dolgu",
    group: "Estetik",
    short: "Diş rengini hekim kontrolünde açar; küçük kırık ve çürükler diş rengi dolguyla onarılır.",
    intro: [
      "Hekim kontrolündeki beyazlatmada dişin rengi, dokusu aşındırılmadan birkaç ton açılabilir. Sonuç dişin başlangıç rengine ve renklenmenin nedenine bağlıdır.",
      "Estetik restoratif tedavide ise çürük, kırık veya renk değiştirmiş eski dolgular diş rengindeki malzemelerle yenilenir.",
    ],
    when: ["Çay, kahve veya yaşla gelen renklenmelerde", "Ön dişlerde küçük kırıklarda", "Eski dolgular koyulaştıysa", "Lamina veya kaplama öncesi renk belirlenecekse"],
    process: ["Çürük ve diş eti sorunları varsa önce onlar çözülür.", "Diş taşı temizlenir, başlangıç rengi kaydedilir.", "Diş etleri korunarak beyazlatma uygulanır.", "Evde dikkat edilecekler anlatılır."],
    faqs: [
      { q: "Beyazlatma hassasiyet yapar mı?", a: "Geçici hassasiyet görülebilir. Şikâyetiniz sürerse hekiminize haber verin." },
      { q: "Kaplama ve dolgular da beyazlar mı?", a: "Hayır, yalnızca doğal diş dokusu açılır. Görünen dolgu ve kaplamaların sonradan yenilenmesi gerekebilir." },
    ],
    doctors: both,
  },
];

export const groups = ["Başlangıç", "Onarım", "Cerrahi", "Estetik", "Çene"] as const;
export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
