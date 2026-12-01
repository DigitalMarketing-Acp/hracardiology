import { useEffect } from "react";
import { site, addressLine } from "./site";
import { physicians } from "./physicians";

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Sets title, description, canonical, Open Graph and optional JSON-LD for the current page. */
export function usePageMeta(title: string, description: string, path: string, jsonLd?: object[]) {
  useEffect(() => {
    const full = title.includes("Heart Rhythm Associates") ? title : `${title} | Heart Rhythm Associates`;
    document.title = full;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", full);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[property="og:url"]', "property", "og:url", site.url + path);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = site.url + path;

    document.head.querySelectorAll("script[data-jsonld]").forEach((n) => n.remove());
    (jsonLd ?? []).forEach((obj) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.jsonld = "1";
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }, [title, description, path, jsonLd]);
}

// Only verified facts: name, phone, email, address, founding date, physicians. No hours, ratings or reviews.
export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "MedicalBusiness"],
  "@id": `${site.url}/#clinic`,
  name: site.name,
  url: site.url,
  telephone: "+1-252-317-3030",
  email: site.email,
  foundingDate: site.founded,
  medicalSpecialty: "Cardiovascular",
  image: `${site.url}/images/logo.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: "US",
  },
  sameAs: [site.facebook],
  employee: physicians.map((p) => ({
    "@type": "Physician",
    name: p.name,
    jobTitle: p.role,
    medicalSpecialty: "Cardiovascular",
    worksFor: { "@id": `${site.url}/#clinic` },
  })),
};
export { addressLine };
