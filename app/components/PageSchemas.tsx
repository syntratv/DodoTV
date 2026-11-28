// components/PageSchemas.tsx
import React from 'react';
import { CONSTANTS } from '@/lib/seo';
import { faqs } from '@/lib/home-faqs';

const SITE_URL = CONSTANTS.SITE_URL;

// ---------------------------------------------------------------------------
// SERVICE SCHEMA (replaces old ProductSchema)
//
// Why Service instead of Product:
//   • You sell a digital IPTV service, not a physical product.
//   • Product schema requires review, aggregateRating, or offers to trigger
//     a rich result — you have none that are legitimate.
//   • The old file contained a fake aggregateRating (4.9 / 1255) and 9
//     hardcoded offers with shipping details for a digital service. Both
//     are structured-data policy violations that can trigger a manual action.
//   • Service is semantically correct for an IPTV subscription.
// ---------------------------------------------------------------------------
export function ServiceSchema() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/#service`,
    name: `${CONSTANTS.BRAND_NAME} IPTV Service`,
    serviceType: 'IPTV Streaming Service',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'Worldwide',
    description: `Premium IPTV streaming from ${CONSTANTS.BRAND_NAME}. Live TV channels and on-demand movies in 4K Ultra HD, with instant setup and free trial.`,
    url: SITE_URL,
  };

  return (
    <script
      type="application/ld+json"
      id="service-schema"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// FAQ SCHEMA
// Built from the same data the homepage FAQ renders, so the two cannot drift apart.
// ---------------------------------------------------------------------------
export function FAQSchema() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      id="faq-schema"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
      }}
    />
  );
}