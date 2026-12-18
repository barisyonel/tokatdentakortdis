export type DoctorSlug = "samet-kutukcu" | "nadir-coskun";

export type Doctor = {
  slug: DoctorSlug;
  name: string;
  school: string;
  year: number;
  photo: { src: string; width: number; height: number };
  instagram: string;
  summary: string;
  bio: string[];
};

export const doctors: Doctor[] = [
  {
    slug: "samet-kutukcu",
    name: "Dt. Samet Kütükcü",
    school: "Gazi Üniversitesi Diş Hekimliği Fakültesi",
    year: 2015,
    photo: { src: "/img/samet-kutukcu.webp", width: 974, height: 1299 },
    instagram: "https://www.instagram.com/dt.sametkutukcu/",
    summary: "Yaklaşık 10 yıl Tokat ve ilçelerinde görev yaptı.",
    bio: [
      "2015 yılında Gazi Üniversitesi Diş Hekimliği Fakültesi’nden mezun oldu. Yaklaşık 10 yıl boyunca Tokat ve ilçelerinde diş hekimi olarak görev yaptı.",
      "Protetik diş tedavileri, cerrahi uygulamalar, endodonti ve estetik diş hekimliği başta olmak üzere diş hekimliğinin farklı alanlarında hizmet veriyor. Tedaviyi planlarken işlevi, biyolojiyi ve estetiği birlikte değerlendiriyor; her hastaya özel bir plan hazırlıyor.",
      "Mesleki gelişimi, bilimsel yenilikleri takip etmeyi ve hasta odaklı yaklaşımı temel ilkeleri arasında sayıyor.",
    ],
  },
  {
    slug: "nadir-coskun",
    name: "Dt. Nadir Coşkun",
    school: "Trakya Üniversitesi Diş Hekimliği Fakültesi",
    year: 2021,
    photo: { src: "/img/nadir-coskun.webp", width: 884, height: 1179 },
    instagram: "https://www.instagram.com/dt.nadircoskun/",
    summary: "Yaklaşık 4 yıl Tokat Ağız ve Diş Sağlığı Merkezi’nde çalıştı.",
    bio: [
      "2021 yılında Trakya Üniversitesi Diş Hekimliği Fakültesi’nden mezun oldu. Yaklaşık 4 yıl Tokat Ağız ve Diş Sağlığı Merkezi’nde görev yaptı.",
      "Protetik diş tedavileri, implantoloji, implant üstü protez, cerrahi işlemler, endodontik tedaviler ve estetik diş hekimliği alanlarında hizmet veriyor.",
      "Hastanın ihtiyaçlarını bir bütün olarak ele alıyor; işlevsel, biyolojik ve estetik beklentileri aynı planda buluşturuyor. Güven ilişkisini ve uzun vadeli ağız sağlığını ön planda tutuyor.",
    ],
  },
];

export const getDoctor = (slug: string) => doctors.find((d) => d.slug === slug);
