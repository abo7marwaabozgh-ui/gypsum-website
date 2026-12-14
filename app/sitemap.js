import { SITE } from "../lib/content";
export default function sitemap() {
  const alternates = { languages: { ar: `${SITE.url}/`, en: `${SITE.url}/en` } };
  return [
    { url: `${SITE.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1, alternates },
    { url: `${SITE.url}/en`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8, alternates },
  ];
}
