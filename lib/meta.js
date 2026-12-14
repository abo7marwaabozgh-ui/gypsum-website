import { SITE, T } from "./content";

const path = (l) => (l === "ar" ? "/" : "/en");

export function metaFor(lang) {
  const t = T[lang];
  return {
    metadataBase: new URL(SITE.url),
    title: t.title,
    description: t.description,
    keywords: t.keywords,
    alternates: {
      canonical: path(lang),
      languages: { ar: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url: path(lang),
      siteName: t.name,
      locale: lang === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [{ url: "/images/ceiling.svg", width: 800, height: 560, alt: t.name }],
    },
    robots: { index: true, follow: true },
  };
}

