import { useEffect } from "react";

const SITE_ORIGIN = "https://britech.ispflow.co.ke";

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "BRITECH Technologies",
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/favicon.svg`,
  description:
    "BRITECH Technologies builds professional websites, e-commerce platforms, custom software, business automation and MikroTik networking solutions in Kenya.",
  founder: { "@id": `${SITE_ORIGIN}/#brian-inyanya` },
  areaServed: { "@type": "Country", name: "Kenya" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+254-181-314-971",
    url: `${SITE_ORIGIN}/contact`,
  },
};

const PERSON = {
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/#brian-inyanya`,
  name: "Brian Inyanya",
  jobTitle: "Founder",
  worksFor: { "@id": `${SITE_ORIGIN}/#organization` },
  description:
    "Brian Inyanya is the founder of BRITECH Technologies and builds websites, software, automation and networking solutions in Kenya.",
  url: `${SITE_ORIGIN}/about-brian`,
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#website`,
  name: "BRITECH Technologies",
  url: `${SITE_ORIGIN}/`,
  publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  inLanguage: "en-KE",
};

export const baseSchema = { "@graph": [ORGANIZATION, PERSON, WEBSITE] };

export function pageJsonLd(node) {
  return { "@context": "https://schema.org", "@graph": [ORGANIZATION, PERSON, WEBSITE, node] };
}

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertJsonLd(data) {
  let el = document.getElementById("ld-json");
  if (!el) {
    el = document.createElement("script");
    el.id = "ld-json";
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function useMeta({
  title,
  description,
  canonical,
  ogImage = `${SITE_ORIGIN}/og-cover.png`,
  type = "website",
  jsonLd,
}) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "author", "Brian Inyanya - BRITECH Technologies");
    upsertLink("canonical", canonical);

    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", "BRITECH Technologies");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", ogImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);

    if (jsonLdString) upsertJsonLd(JSON.parse(jsonLdString));

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [title, description, canonical, ogImage, type, jsonLdString]);
}