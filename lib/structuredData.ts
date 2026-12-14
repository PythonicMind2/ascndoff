import { contact, site, siteUrl } from "@/content/site";
import type { Service } from "@/content/services";

/**
 * Structured data.
 *
 * Only facts that are actually established go in here. Unverified contact
 * details (see content/site.ts) are omitted rather than published to search
 * engines, and no aggregateRating, review or award is emitted anywhere —
 * there is no verified proof to support one.
 */

export function organizationSchema() {
  const contactPoint: Record<string, unknown>[] = [];

  if (contact.email.verified || contact.phone.verified) {
    contactPoint.push({
      "@type": "ContactPoint",
      contactType: "sales",
      ...(contact.email.verified ? { email: contact.email.value } : {}),
      ...(contact.phone.verified ? { telephone: contact.phone.value } : {}),
      availableLanguage: ["en"],
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    slogan: site.tagline,
    description: site.shortDescription,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/brand/ascnd-lockup.png`,
    },
    ...(contactPoint.length ? { contactPoint } : {}),
    ...(contact.social.length
      ? { sameAs: contact.social.map((entry) => entry.href) }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.name,
    description: site.shortDescription,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@id": `${siteUrl}/#organization` },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} deliverables`,
      itemListElement: service.deliverables.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item.title, description: item.body },
      })),
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${siteUrl}${entry.path === "/" ? "" : entry.path}`,
    })),
  };
}
