import "./globals.css";
import { notFound } from "next/navigation";
import { SITE, T } from "../../lib/content";

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}

const path = (l) => (l === "ar" ? "/" : "/en");

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = T[lang];
  if (!t) return {};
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

export const viewport = { themeColor: "#17212B", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = T[lang];
  if (!t) notFound();
  return (
    <html lang={lang} dir={t.dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
