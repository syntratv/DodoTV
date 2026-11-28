import type { Metadata } from 'next';
import { CONSTANTS } from '@/lib/seo';

const SITE_URL = CONSTANTS.SITE_URL;
const BRAND = CONSTANTS.BRAND_NAME;
const PAGE_URL = `${SITE_URL}/support`;

// Wording matches the ContactPage name and description already published by page.tsx.
const PAGE_TITLE = `${BRAND} Support`;
const PAGE_DESCRIPTION = `Contact ${BRAND} for 24/7 customer support. WhatsApp, email, and live chat help for IPTV subscriptions, setup, and billing.`;
const SHARE_IMAGE = `${SITE_URL}/img/structer.webp`;

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: BRAND,
    locale: CONSTANTS.LOCALE,
    type: 'website',
    images: [{ url: SHARE_IMAGE, width: 1254, height: 1254, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
