import { SITE, T, IMAGES } from "../../lib/content";

const WA = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.waText)}`;

function Buttons({ t, className = "" }) {
  return (
    <div className={`btns ${className}`}>
      <a className="btn call" href={`tel:${SITE.phone}`} dir="ltr">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z" /></svg>
        <span dir={t.dir}>{t.call}</span>
      </a>
      <a className="btn wa" href={WA(t)} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm4.9 14.2c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-3.1-.7-2.6-1.100-4.300-3.700-4.400-3.900-.1-.2-1-1.300-1-2.500s.6-1.800.9-2c.2-.2.5-.3.700-.3h.5c.2 0 .4 0 .6.5l.8 1.900c.1.200.1.400 0 .5l-.4.600c-.1.100-.3.300-.1.600.2.300.8 1.200 1.700 2 1.100 1 2 1.300 2.300 1.400.3.100.4.100.6-.1l.7-.9c.2-.2.4-.2.600-.1l1.800.9c.3.100.4.200.5.300.1.200.1.700-.1 1.300z" /></svg>
        <span dir={t.dir}>{t.wa}</span>
      </a>
    </div>
  );
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = T[lang];
  const other = lang === "ar" ? "/en" : "/";
  const home = lang === "ar" ? "/" : "/en";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "@id": `${SITE.url}/#business`,
      name: t.name,
      url: SITE.url + home,
      telephone: SITE.phone,
      image: `${SITE.url}/images/ceiling.svg`,
      description: t.description,
      address: { "@type": "PostalAddress", addressLocality: "Dammam", addressRegion: "Eastern Province", addressCountry: "SA" },
      areaServed: ["Dammam", "Khobar", "Dhahran", "Qatif"].map((n) => ({ "@type": "City", name: n })),
      availableLanguage: ["ar", "en"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.servicesTitle,
        itemListElement: t.services.map(([n, d]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n, description: d } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="top">
        <a href={home} className="brand">{t.name}</a>
        <nav aria-label="main">
          <a href="#services">{t.nav.services}</a>
          <a href="#works">{t.nav.works}</a>
          <a href="#process">{t.nav.process}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <a className="lang" href={other} hrefLang={lang === "ar" ? "en" : "ar"} lang={lang === "ar" ? "en" : "ar"}>{t.langLabel}</a>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <h1>{t.h1}</h1>
            <p className="lead">{t.lead}</p>
            <Buttons t={t} />
            <p className="num" dir="ltr">{SITE.phoneDisplay}</p>
          </div>
        </section>

        <section id="services" className="wrap sec">
          <h2>{t.servicesTitle}</h2>
          <ul className="services">
            {t.services.map(([n, d]) => (
              <li key={n}><h3>{n}</h3><p>{d}</p></li>
            ))}
          </ul>
        </section>

        <section id="works" className="sec alt">
          <div className="wrap">
            <h2>{t.worksTitle}</h2>
            <p className="muted">{t.worksNote}</p>
            <div className="gallery">
              {IMAGES.map((img, i) => (
                <figure key={img}>
                  <img src={`/images/${img}.svg`} width="800" height="560" loading={i < 2 ? "eager" : "lazy"} alt={`${t.workLabels[i]} - ${t.name}`} />
                  <figcaption>{t.workLabels[i]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="wrap sec">
          <h2>{t.processTitle}</h2>
          <ol className="steps">
            {t.steps.map(([n, d], i) => (
              <li key={n}><b>{i + 1}</b><div><h3>{n}</h3><p>{d}</p></div></li>
            ))}
          </ol>
          <h2 className="areas-h">{t.areasTitle}</h2>
          <p>{t.areas}</p>
        </section>

        <section id="faq" className="sec alt">
          <div className="wrap narrow">
            <h2>{t.faqTitle}</h2>
            {t.faq.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section className="cta">
          <div className="wrap">
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            <Buttons t={t} />
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {t.name}. {t.footer}.</footer>
      <Buttons t={t} className="float" />
    </>
  );
}
