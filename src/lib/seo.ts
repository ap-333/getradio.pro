export const SITE_URL = "https://getradio.pro";
export const PHONE_E164 = "+18887105972";

/** Canonical link + breadcrumb JSON-LD for a route. `path` must end with "/" (except home). */
export function seo(path: string, name: string) {
  const url = `${SITE_URL}${path}`;
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }];
  if (path !== "/") items.push({ "@type": "ListItem", position: 2, name, item: url });
  return {
    links: [{ rel: "canonical", href: url }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items }),
    }],
  };
}

export const siteSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Get Radio Pro",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      description: "Satellite radio and car audio equipment with setup and compatibility guidance.",
      contactPoint: { "@type": "ContactPoint", telephone: PHONE_E164, contactType: "customer service", availableLanguage: "English" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Get Radio Pro",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});
