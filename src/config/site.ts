/**
 * Sitenin genel ayarları. Sosyal medya linkleri, alan adı ve dış servisler burada.
 * Bir link değişirse sadece bu dosyayı güncelleyin.
 */
export const siteConfig = {
  name: "GDG on Campus DOU",
  /**
   * Sitenin yayınlandığı tam adres, sonunda "/" olmadan. Deploy workflow'u bunu GitHub Pages
   * ayarından verir; özel alan adı bağlanınca kendiliğinden değişir. Buradaki değer yerel build içindir.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gdg-dogus.github.io/gdg-dou-web-26",
  repoUrl: "https://github.com/gdg-dogus/gdg-dou-web-26",
  /** gdg.community.dev üzerindeki chapter sayfası; etkinlik kayıtları burada. */
  chapterUrl: "https://gdg.community.dev/gdg-on-campus-dogus-university-istanbul-turkiye/",
  /** gdg.community.dev üzerindeki chapter numarası; etkinlikler buradan çekilir. */
  communityChapterId: 2744,
  /** Blog sayfasına yazıları eklenen Medium hesapları; RSS akışları build sırasında okunur. */
  mediumFeeds: ["@gdscdogus", "@muratcanates"],
  /** Hakkımızda sayfasındaki "aktif üye" sayısı (sonuna "+" eklenir). Elle güncellenir. */
  communityMembers: 400,
  socials: {
    whatsapp: "https://chat.whatsapp.com/JL2FcOdXFxgGb72P6BxvP9",
    instagram: "https://www.instagram.com/gdgoncampusdou",
    x: "https://x.com/gdgoncampusdou",
    linkedin: "https://www.linkedin.com/company/gdg-on-campus-dogus/",
    medium: "https://medium.com/@gdscdogus",
  },
} as const;

/** Header ve footer'daki sayfa linkleri. Sıra burada belirlenir. */
export const navItems = [
  { href: "/events", key: "events" },
  { href: "/team", key: "team" },
  { href: "/projects", key: "projects" },
  { href: "/blog", key: "blog" },
  { href: "/offers", key: "offers" },
  { href: "/about", key: "about" },
] as const;
