export type Post = { slug: string; title: string; summary: string; date: string; image: string; alt: string; treatment: string; sections: { h?: string; p: string[]; list?: string[] }[] };

export const posts: Post[] = [
  {
    slug: "implant-sonrasi-bakim", title: "İmplanttan sonraki ilk günlerde nelere dikkat edilir?", date: "2026-12-18", image: "/img/implant.webp", alt: "Parçalarına ayrılmış diş implantı: kron, dayanak ve titanyum vida", treatment: "implant",
    summary: "İlk 24 saat, beslenme, temizlik ve hekimi aramanız gereken durumlar.",
    sections: [
      { p: ["İmplant cerrahisinden sonra vücut iki işi birlikte yapar: diş eti yarası kapanır, kemik implantın yüzeyine tutunmaya başlar. İlk günlerdeki bakımın amacı bu süreci rahat bırakmaktır."] },
      { h: "İlk 24 saat", p: ["Hekiminizin verdiği tamponu önerilen süre boyunca ısırın. Yanağa dışarıdan, bezle sarılmış buzla aralıklı soğuk uygulamak şişliği azaltmaya yardımcı olabilir."], list: ["Ağzınızı kuvvetle çalkalamayın ve tükürmeyin", "Pipet kullanmayın", "Sıcak yiyecek ve içecekten uzak durun", "Sigara içmeyin"] },
      { h: "Beslenme ve temizlik", p: ["İlk günlerde ılık ve yumuşak yiyecekleri, ameliyat olmayan tarafla çiğneyin. Diğer dişlerinizi fırçalamaya devam edin; işlem bölgesinin temizliği için hekiminizin tarifine uyun."] },
      { h: "Ne zaman aramalısınız?", p: ["Hafif sızı ve şişlik beklenen bir durumdur. Aşağıdakilerden biri varsa beklemeden bizi arayın."], list: ["Tampona rağmen durmayan kanama", "Üçüncü günden sonra artan ağrı veya şişlik", "Ateş ya da kötü kokulu akıntı", "Geçmeyen uyuşukluk"] },
    ],
  },
  {
    slug: "gece-dis-sikma-belirtileri", title: "Gece dişlerinizi sıktığınızı nasıl anlarsınız?", date: "2026-12-18", image: "/img/gece-plagi.webp", alt: "Yeşil taş üzerinde şeffaf gece plağı", treatment: "masseter-botulinum-toksin",
    summary: "Bruksizmin sabah verdiği ipuçları ve kullanılan tedavi yolları.",
    sections: [
      { p: ["Diş sıkma ya da tıptaki adıyla bruksizm, çoğu zaman uykuda olur. Bu yüzden kişi durumu kendisi değil, yakınları veya diş hekimi fark eder."] },
      { h: "Sabah verilen ipuçları", p: ["Tek bir belirti kesin sonuç vermez; ama birkaçı bir aradaysa muayene olmakta yarar var."], list: ["Çenede yorgunluk ve sertlik", "Şakaklarda baş ağrısı", "Dişlerde soğuğa hassasiyet", "Dilin kenarında veya yanağın içinde diş izleri", "Kırılan dolgu ya da kısalan dişler"] },
      { h: "Neden olur?", p: ["Stres, uyku düzensizliği, bazı ilaçlar, yoğun kafein ve alkol etkili olabilir. Genellikle tek bir neden yoktur."] },
      { h: "Ne yapılabilir?", p: ["Kişiye özel gece plağı, dişleri aşınmadan korur. Kasın çok güçlü çalıştığı uygun hastalarda masseter kasına botulinum toksin uygulaması değerlendirilebilir. Gündüz dişlerinizi birbirine değdirmemeye dikkat etmek de işe yarar: dudaklar kapalı, dişler aralık."] },
    ],
  },
  {
    slug: "dis-agrisi-kanal-tedavisi", title: "Her diş ağrısı kanal tedavisi gerektirir mi?", date: "2026-12-18", image: "/img/kesit.webp", alt: "Mine, dentin ve kök kanallarını gösteren diş kesiti modeli", treatment: "kanal-tedavisi",
    summary: "Ağrının tipi ne söyler, hangi durumda dolgu yeter, ne zaman beklememek gerekir?",
    sections: [
      { p: ["Hayır. Diş ağrısının nedeni çürük, diş eti, çatlak, hatta sinüs bile olabilir. Kanal tedavisi, dişin içindeki canlı doku (pulpa) geri dönmeyecek biçimde iltihaplandığında veya öldüğünde gerekir."] },
      { h: "Ağrı ne anlatıyor olabilir?", p: ["Bu ipuçları yol gösterir, ama teşhis muayene ve röntgenle konur."], list: ["Soğukta başlayıp hemen geçen ağrı: hassasiyet veya başlangıç çürüğü olabilir", "Dakikalarca süren, kendiliğinden başlayan ağrı: pulpa iltihabı olabilir", "Üzerine basınca artan ağrı: kök ucunda sorun olabilir", "Şişlikle gelen zonklama: apse olabilir"] },
      { h: "Ağrı kendiliğinden geçtiyse", p: ["Şiddetli bir ağrının aniden kesilmesi iyileşme anlamına gelmeyebilir. Dişin siniri ölmüş, iltihap ise sürüyor olabilir. Bu yüzden ağrı geçse de baktırmak gerekir."] },
      { h: "Beklememeniz gereken durum", p: ["Yüze yayılan şişlik, ateş, yutma veya nefes alma güçlüğü varsa acil servise başvurun."] },
    ],
  },
  {
    slug: "gunluk-agiz-bakimi", title: "Fırça yetmez: günlük ağız bakımı nasıl yapılır?", date: "2026-12-18", image: "/img/bakim.webp", alt: "Buzlu cam bardakta diş fırçası, diş ipi ve ara yüz fırçaları", treatment: "dis-muayenesi",
    summary: "Fırçalama süresi, diş ipi ve ara yüz fırçasının görev paylaşımı.",
    sections: [
      { p: ["Diş fırçası dişlerin ön, arka ve çiğneme yüzeylerini temizler. Dişlerin birbirine baktığı yüzeylere ise ulaşamaz. Oysa çürükler sık sık buralarda başlar."] },
      { h: "Fırçalama", p: ["Günde iki kez, ikişer dakika, florürlü macun ve yumuşak kıllı fırça yeterlidir. Fırçayı diş etine doğru hafif eğik tutun ve bastırmadan küçük hareketlerle ilerleyin."] },
      { h: "Dişlerin arası", p: ["Günde bir kez, tercihen gece, dişlerin arasını da temizleyin."], list: ["Dişler sıkışıksa diş ipi", "Aralık varsa uygun kalınlıkta ara yüz fırçası", "Köprü veya implant varsa hekiminizin önerdiği özel ip ya da fırça"] },
      { h: "Sık yapılan üç hata", p: [], list: ["Asitli içecekten hemen sonra fırçalamak: yarım saat kadar beklemek mineyi korur", "Sert fırçayla bastırmak: diş eti çekilmesine yol açabilir", "Kanayan bölgeyi atlamak: kanama çoğu zaman oranın temizlenmesi gerektiğini gösterir"] },
    ],
  },
  {
    slug: "lamina-mi-zirkonyum-mu", title: "Lamina mı, zirkonyum kaplama mı?", date: "2026-12-18", image: "/img/lamina.webp", alt: "Işığı geçiren porselen laminalar ve seramik kronlar", treatment: "lamina-veneer",
    summary: "İki yöntem arasındaki fark ve hangi dişe hangisinin uyduğu.",
    sections: [
      { p: ["İkisi de seramiktir, ama farklı sorunları çözer. Lamina dişin ön yüzünü örten ince bir yapraktır. Zirkonyum kaplama ise dişi her yandan sarar."] },
      { h: "Lamina ne zaman düşünülür?", p: [], list: ["Diş sağlamsa, sorun renk veya biçimdeyse", "Küçük kırık ya da aralık varsa", "Kapanış uygunsa ve diş sıkma kontrol altındaysa"] },
      { h: "Zirkonyum kaplama ne zaman düşünülür?", p: [], list: ["Dişte büyük dolgu veya kırık varsa", "Kanal tedavisinden sonra diş zayıfladıysa", "Eksik diş köprüyle tamamlanacaksa"] },
      { h: "Karar nasıl verilir?", p: ["Belirleyici soru şudur: geriye ne kadar sağlam diş dokusu kaldı? Sağlam dokuyu en çok koruyan seçenek çoğu zaman önceliklidir. Bazen beyazlatma ya da küçük bir estetik dolgu da yeterli olur."] },
    ],
  },
  {
    slug: "ilk-muayeneye-hazirlik", title: "İlk diş muayenesine nasıl hazırlanılır?", date: "2026-12-18", image: "/img/aletler.webp", alt: "Keten örtü üzerinde ağız aynası, sond ve presel", treatment: "dis-muayenesi",
    summary: "Yanınızda getirecekleriniz, soracağınız sorular ve diş hekimi korkusu.",
    sections: [
      { p: ["Kısa bir hazırlık, muayeneden daha net bir planla çıkmanızı sağlar."] },
      { h: "Yanınızda getirin", p: [], list: ["Düzenli kullandığınız ilaçların listesi", "Varsa eski röntgenler ve implant kartı", "Alerjileriniz ve geçirdiğiniz ameliyatlar hakkında bilgi"] },
      { h: "Sorabileceğiniz sorular", p: [], list: ["Bu tedavinin seçenekleri neler?", "Yaptırmazsam ne olur?", "Kaç randevu gerekir?", "Sonrasında nasıl bakım yapacağım?"] },
      { h: "Diş hekiminden korkuyorsanız", p: ["Bunu randevu alırken veya muayenenin başında söyleyin. Adımların önceden anlatılması ve elinizi kaldırdığınızda işlemin durması gibi basit anlaşmalar çok kişiye iyi gelir."] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
