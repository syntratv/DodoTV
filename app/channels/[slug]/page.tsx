import {
  channelsData,
  getChannelCategoryBySlug,
  getAllCategorySlugs,
  type CountryCode,
} from '@/lib/channels-data';
import { CONSTANTS } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  Tv,
  ShieldCheck,
  Zap,
  ArrowLeft,
  Sparkles,
  HelpCircle,
  Activity,
  Cpu,
  MonitorSmartphone,
  MessageCircle,
  Users,
  Globe,
  Film,
  Trophy,
  Baby,
  Star,
} from 'lucide-react';
import ShareButtons from '../../components/ShareButtons';

const SITE_URL = CONSTANTS.SITE_URL;
const BRAND = CONSTANTS.BRAND_NAME;

// ---------------------------------------------------------------------------
// CATEGORY HEADING HELPER — prevents "UK & Europe Channels Channels"
// ---------------------------------------------------------------------------
function getCategoryHeading(name: string) {
  return `${name.replace(/\s+channels$/i, '').trim()} Channels`;
}

// ---------------------------------------------------------------------------
// COUNTRY FLAG — complete support for every country in channels-data.ts
// ---------------------------------------------------------------------------
function CountryFlag({
  country,
  size = 'md',
  uid = '0',
}: {
  country: CountryCode;
  size?: 'sm' | 'md' | 'lg';
  uid?: string | number;
}) {
  const dim = size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-6 h-6';
  const cls = `${dim} rounded-full shadow-md shrink-0 border-2 border-white/20 overflow-hidden`;
  const cid = `cf-${country}-${uid}`;

  const wrap = (children: React.ReactNode) => (
    <svg className={cls} viewBox="0 0 32 32" aria-label={`${country} flag`}>
      <clipPath id={cid}>
        <circle cx="16" cy="16" r="16" />
      </clipPath>
      <g clipPath={`url(#${cid})`}>{children}</g>
    </svg>
  );

  switch (country) {
    case 'US':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          {[0, 4.57, 9.14, 13.71, 18.29, 22.86, 27.43].map((y, i) => (
            <path key={i} fill="#B22234" d={`M0 ${y}h32v2.29H0z`} />
          ))}
          <path fill="#3C3B6E" d="M0 0h13.7v14.86H0z" />
        </>
      );
    case 'UK':
      return wrap(
        <>
          <path fill="#012169" d="M0 0h32v32H0z" />
          <path stroke="#FFF" strokeWidth="6" d="M0 0l32 32M32 0L0 32" />
          <path stroke="#C8102E" strokeWidth="3" d="M0 0l32 32M32 0L0 32" />
          <path stroke="#FFF" strokeWidth="10" d="M16 0v32M0 16h32" />
          <path stroke="#C8102E" strokeWidth="6" d="M16 0v32M0 16h32" />
        </>
      );
    case 'CA':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          <path fill="#D80621" d="M0 0h8v32H0zM24 0h8v32h-8z" />
          <path
            fill="#D80621"
            d="M16 7l1.2 2.4 2.6-.6-.9 2.5 2.3 1.3-2.1 1.5.8 2.5-2.5-.7L16 18l-1.4-2.1-2.5.7.8-2.5-2.1-1.5 2.3-1.3-.9-2.5 2.6.6L16 7z"
          />
        </>
      );
    case 'AU':
      return wrap(
        <>
          <path fill="#012169" d="M0 0h32v32H0z" />
          <path stroke="#FFF" strokeWidth="4" d="M0 0l16 16M16 0L0 16" />
          <path stroke="#C8102E" strokeWidth="2" d="M0 0l16 16M16 0L0 16" />
          <path stroke="#FFF" strokeWidth="6" d="M8 0v16M0 8h16" />
          <path stroke="#C8102E" strokeWidth="3" d="M8 0v16M0 8h16" />
          <circle cx="24" cy="8" r="1.5" fill="#FFF" />
          <circle cx="24" cy="24" r="1.5" fill="#FFF" />
          <circle cx="20" cy="18" r="1.5" fill="#FFF" />
          <circle cx="28" cy="18" r="1.5" fill="#FFF" />
          <circle cx="16" cy="26" r="1.5" fill="#FFF" />
        </>
      );
    case 'EU':
      return wrap(
        <>
          <path fill="#003399" d="M0 0h32v32H0z" />
          {[
            { cx: 16, cy: 6 },
            { cx: 22.7, cy: 8.8 },
            { cx: 25.5, cy: 15.4 },
            { cx: 22.7, cy: 22 },
            { cx: 16, cy: 24.8 },
            { cx: 9.3, cy: 22 },
            { cx: 6.5, cy: 15.4 },
            { cx: 9.3, cy: 8.8 },
          ].map((star, i) => (
            <circle key={i} cx={star.cx} cy={star.cy} r="1.3" fill="#FFCC00" />
          ))}
        </>
      );
    case 'CN':
      return wrap(
        <>
          <path fill="#DE2910" d="M0 0h32v32H0z" />
          <path
            fill="#FFDE00"
            d="M6 5l1.6 4.9 5.1 0-4.1 3 1.6 4.9-4.2-3-4.2 3 1.6-4.9-4.1-3 5.1 0z"
          />
          <circle cx="15" cy="5" r="1.2" fill="#FFDE00" />
          <circle cx="19" cy="8" r="1.2" fill="#FFDE00" />
          <circle cx="19" cy="13" r="1.2" fill="#FFDE00" />
          <circle cx="15" cy="16" r="1.2" fill="#FFDE00" />
        </>
      );
    case 'IN':
      return wrap(
        <>
          <path fill="#FF9933" d="M0 0h32v10.7H0z" />
          <path fill="#FFF" d="M0 10.7h32v10.6H0z" />
          <path fill="#138808" d="M0 21.3h32V32H0z" />
          <circle cx="16" cy="16" r="3" fill="none" stroke="#000080" strokeWidth="0.8" />
          <circle cx="16" cy="16" r="1" fill="#000080" />
        </>
      );
    case 'PK':
      return wrap(
        <>
          <path fill="#01411C" d="M0 0h32v32H0z" />
          <path fill="#FFF" d="M0 0h8v32H0z" />
          <circle cx="19" cy="14" r="6" fill="#FFF" />
          <circle cx="21" cy="13" r="5.2" fill="#01411C" />
          <path
            fill="#FFF"
            d="M23.5 9l.7 1.6 1.7.1-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.1z"
          />
        </>
      );
    case 'JP':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          <circle cx="16" cy="16" r="8" fill="#BC002D" />
        </>
      );
    case 'KR':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          <circle cx="16" cy="16" r="7" fill="#CD2E3A" />
          <path fill="#0047A0" d="M16 9a3.5 3.5 0 000 7 3.5 3.5 0 000-7z" />
        </>
      );
    case 'ME':
      return wrap(
        <>
          <path fill="#00732F" d="M0 0h32v32H0z" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill="#FFFFFF"
            fontFamily="Arial"
          >
            ﷲ
          </text>
        </>
      );
    case 'PH':
      return wrap(
        <>
          <path fill="#0038A8" d="M0 0h32v16H0z" />
          <path fill="#CE1126" d="M0 16h32v16H0z" />
          <path fill="#FFF" d="M0 0l16 16L0 32z" />
          <circle cx="5" cy="16" r="1.6" fill="#FCD116" />
          <circle cx="9" cy="11" r="1" fill="#FCD116" />
          <circle cx="9" cy="21" r="1" fill="#FCD116" />
        </>
      );
    case 'TH':
      return wrap(
        <>
          <path fill="#A51931" d="M0 0h32v32H0z" />
          <path fill="#F4F5F8" d="M0 5.3h32v21.4H0z" />
          <path fill="#2D2A4A" d="M0 10.7h32v10.6H0z" />
        </>
      );
    case 'VN':
      return wrap(
        <>
          <path fill="#DA251D" d="M0 0h32v32H0z" />
          <path
            fill="#FF0"
            d="M16 7l2 6.2h6.5l-5.3 3.8 2 6.2-5.2-3.8-5.2 3.8 2-6.2L7.5 13.2H14z"
          />
        </>
      );
    case 'ID':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          <path fill="#CE1126" d="M0 0h32v16H0z" />
        </>
      );
    case 'MY':
      return wrap(
        <>
          <path fill="#FFF" d="M0 0h32v32H0z" />
          {[0, 3.2, 6.4, 9.6, 12.8, 16, 19.2, 22.4, 25.6, 28.8].map((y, i) => (
            <path key={i} fill="#CC0001" d={`M0 ${y}h32v1.6H0z`} />
          ))}
          <path fill="#010066" d="M0 0h16v17H0z" />
          <circle cx="8" cy="8.5" r="4" fill="#FFCC00" />
          <circle cx="10" cy="8.5" r="3.3" fill="#010066" />
          <path
            fill="#FFCC00"
            d="M12 5.5l.6 1.4 1.5.1-1.1 1 .3 1.5-1.3-.8-1.3.8.3-1.5-1.1-1 1.5-.1z"
          />
        </>
      );
    case 'NZ':
      return wrap(
        <>
          <path fill="#012169" d="M0 0h32v32H0z" />
          <path stroke="#FFF" strokeWidth="4" d="M0 0l16 16M16 0L0 16" />
          <path stroke="#C8102E" strokeWidth="2" d="M0 0l16 16M16 0L0 16" />
          <path stroke="#FFF" strokeWidth="6" d="M8 0v16M0 8h16" />
          <path stroke="#C8102E" strokeWidth="3" d="M8 0v16M0 8h16" />
          <circle cx="24" cy="6" r="1" fill="#C8102E" stroke="#FFF" strokeWidth="0.6" />
          <circle cx="24" cy="12" r="1" fill="#C8102E" stroke="#FFF" strokeWidth="0.6" />
          <circle cx="24" cy="20" r="1" fill="#C8102E" stroke="#FFF" strokeWidth="0.6" />
          <circle cx="24" cy="26" r="1" fill="#C8102E" stroke="#FFF" strokeWidth="0.6" />
          <circle cx="19" cy="16" r="0.7" fill="#C8102E" stroke="#FFF" strokeWidth="0.5" />
        </>
      );
    default:
      return wrap(<path fill="#888" d="M0 0h32v32H0z" />);
  }
}

// ---------------------------------------------------------------------------
// CATEGORY ICONS
// ---------------------------------------------------------------------------
const categoryIcons: Record<string, any> = {
  sports: Trophy,
  usa: Users,
  canadian: Users,
  uk: Users,
  europe: Globe,
  'asia-middle-east': Globe,
  'movies-vod': Film,
  'kids-family': Baby,
};

// ---------------------------------------------------------------------------
// TYPES
// ---------------------------------------------------------------------------
type Props = { params: Promise<{ slug: string }> };

// ---------------------------------------------------------------------------
// STATIC PARAMS
// ---------------------------------------------------------------------------
// Only the slugs listed below exist. Any other address gets the prebuilt 404
// instead of being rendered on the server.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

// ---------------------------------------------------------------------------
// METADATA
// ---------------------------------------------------------------------------
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const category = getChannelCategoryBySlug(resolvedParams.slug);

  if (!category) {
    return {
      title: 'Channel Category Not Found',
      robots: { index: false, follow: false },
    };
  }

  const categoryHeading = getCategoryHeading(category.name);
  const categoryUrl = `${SITE_URL}/channels/${category.slug}`;

  const featuredChannels = category.channels
    .slice(0, 3)
    .map((c) => c.name)
    .join(', ');

  const title = `${categoryHeading} | ${BRAND}`;

  const description =
    `Explore ${categoryHeading.toLowerCase()} with ${BRAND}. ` +
    `${category.totalChannels.toLocaleString('en-US')}+ listed channels, ` +
    `including ${featuredChannels}. Browse available channels and streaming options.`;

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    keywords: category.keywords.join(', '),
    alternates: {
      canonical: categoryUrl,
    },
    openGraph: {
      title,
      description,
      url: categoryUrl,
      type: 'website',
      locale: 'en_US',
      siteName: BRAND,
      images: [
        {
          url: `${SITE_URL}/img/background.webp`,
          width: 1200,
          height: 630,
          alt: `${categoryHeading} - ${BRAND}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/img/background.webp`],
    },
    // Owner policy: channel pages are not indexed. They stay crawlable so the directive is seen.
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// ---------------------------------------------------------------------------
// MAIN PAGE
// ---------------------------------------------------------------------------
export default async function ChannelCategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const category = getChannelCategoryBySlug(resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const whatsappBaseUrl = CONSTANTS.CONTACT.whatsappUrl;
  const Icon = categoryIcons[category.slug] || Tv;
  const categoryHeading = getCategoryHeading(category.name);
  const categoryUrl = `${SITE_URL}/channels/${category.slug}`;

  // Sort so popular channels appear first
  const popularChannels = category.channels.filter((c) => c.popular);
  const otherChannels = category.channels.filter((c) => !c.popular);
  const sortedChannels = [...popularChannels, ...otherChannels];

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${categoryUrl}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryHeading,
            item: categoryUrl,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${categoryUrl}/#collection`,
        url: categoryUrl,
        name: categoryHeading,
        description: category.description,
        inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${categoryUrl}/#channel-list` },
      },
      {
        '@type': 'ItemList',
        '@id': `${categoryUrl}/#channel-list`,
        name: categoryHeading,
        numberOfItems: category.channels.length,
        itemListElement: category.channels.map((ch, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: ch.name,
          description: ch.description,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${categoryUrl}/#faq`,
        mainEntity: category.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#04208B] text-[#EDEADE] overflow-hidden">

      <script
        type="application/ld+json"
        id="channel-category-schema"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph).replace(/</g, '\\u003c'),
        }}
      />

      {/* HERO */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#1C65CE]/20 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#1C65CE]/20 blur-[140px] rounded-full" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(to right, #1C65CE 1px, transparent 1px), linear-gradient(to bottom, #1C65CE 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-6 text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#EDEADE]/50 flex-wrap">
            <Link href="/" className="hover:text-[#FFD532] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#EDEADE]/80">Channels</span>
            <span>/</span>
            <span className="text-[#FFD532]">{categoryHeading}</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-[#1C65CE] px-4 py-2 rounded-full mb-6 shadow-lg border border-[#FFD532]/30">
            <Icon className="w-4 h-4 text-[#FFD532]" />
            <span className="text-[#EDEADE] font-black text-xs uppercase tracking-widest">
              Live Stream Hub
            </span>
          </div>

          {/* FIXED H1 — no duplicate "Channels" */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#EDEADE] tracking-tighter uppercase mb-6 leading-none whitespace-normal break-words">
            {category.name.replace(/\s+channels$/i, '').trim()}{' '}
            <br className="hidden sm:block" />
            <span className="text-[#FFD532]">Channels</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#EDEADE]/75 font-bold max-w-3xl mx-auto leading-relaxed mb-6">
            {category.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm text-[#EDEADE]/70 font-black uppercase tracking-widest mt-6">
            <span className="flex items-center gap-2 bg-[#EDEADE]/5 px-4 py-2 rounded-full border border-white/10">
              <Zap className="w-4 h-4 text-[#FFD532]" /> {category.totalChannels.toLocaleString('en-US')}+ Channels
            </span>
            <span className="flex items-center gap-2 bg-[#EDEADE]/5 px-4 py-2 rounded-full border border-white/10">
              <ShieldCheck className="w-4 h-4 text-[#FFD532]" /> Anti Freeze 60FPS
            </span>
            <span className="flex items-center gap-2 bg-[#EDEADE]/5 px-4 py-2 rounded-full border border-white/10">
              <Activity className="w-4 h-4 text-[#FFD532]" /> 99.9% Server Uptime
            </span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              href="/pricing"
              className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-[#FFD532] text-[#04208B] font-black text-sm uppercase tracking-widest hover:bg-[#E5BE1F] transition-transform hover:scale-105 shadow-xl border border-[#04208B]/20"
            >
              Choose a Plan
            </Link>
            <a
              href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi ${BRAND}, I would like a free 24 hour trial for the ${category.name} package.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-[#EDEADE] text-[#04208B] font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-xl"
            >
              Free 24h Trial
            </a>
          </div>
        </div>
      </section>

      {/* CHANNELS GRID */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#EDEADE] uppercase tracking-tight">
              Available <span className="text-[#FFD532]">{categoryHeading}</span>
            </h2>
            <p className="text-[#EDEADE]/70 font-bold text-sm sm:text-base mt-2">
              Popular channels shown first. Every channel streams in FHD or 4K with low latency and 7 day catch up.
            </p>
          </div>
          <div className="text-xs uppercase font-black tracking-widest text-[#EDEADE]/60 bg-[#EDEADE]/5 px-4 py-2 rounded-xl border border-white/10 w-fit">
            Automatic EPG TV Guide Included
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedChannels.map((channel, idx) => (
            <div
              key={idx}
              style={{
                contentVisibility: 'auto',
                containIntrinsicSize: '420px',
              }}
              className="group relative bg-[#EDEADE] border-2 border-[#1C65CE]/20 rounded-2xl overflow-hidden hover:border-[#FFD532] hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(255,213,50,0.25)] transition-all duration-500 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 p-4 pb-2">
                <div className="flex flex-col items-start gap-1.5">
                  <span className="px-2.5 py-1 bg-[#1C65CE] text-[#EDEADE] text-[10px] font-black uppercase tracking-wider rounded-md shadow-sm">
                    {channel.quality}
                  </span>
                  {channel.popular && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#04208B] text-[#EDEADE] text-[9px] font-black uppercase tracking-wider rounded-md shadow-sm">
                      <Star className="w-2.5 h-2.5 fill-[#FFD532] text-[#FFD532]" />
                      Popular
                    </span>
                  )}
                </div>
                <CountryFlag country={channel.country ?? 'US'} size="md" uid={`card-${idx}`} />
              </div>

              <div className="px-4 flex items-start gap-3 mb-2">
                <div className="w-11 h-11 rounded-xl bg-[#04208B] flex items-center justify-center shrink-0 group-hover:bg-[#1C65CE] transition-colors shadow-md">
                  <Tv className="w-5 h-5 text-[#EDEADE]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-[#04208B] text-base uppercase tracking-tight leading-tight">
                    {channel.name}
                  </h3>
                  {channel.genre && (
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#1C65CE] mt-0.5">
                      {channel.genre}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-4 pb-4 flex flex-col flex-1">
                <p className="text-[#04208B]/80 text-xs font-bold leading-relaxed mb-3">
                  {channel.description}
                </p>

                {channel.whyWatch && (
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[#1C65CE]/5 border border-[#1C65CE]/20 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-[#1C65CE] shrink-0 mt-0.5" />
                    <p className="text-[11px] font-black text-[#1C65CE] leading-snug">
                      {channel.whyWatch}
                    </p>
                  </div>
                )}

                <div className="mt-auto pt-3 border-t border-[#04208B]/10 flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-[#1C65CE]">
                  <span>✓ 50/60 FPS Smooth</span>
                  <span>7 Day Catch Up</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY + TRUST + FAQ + CTA */}
      <section className="py-16 bg-[#04208B] border-t border-[#1C65CE]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#EDEADE] border-4 border-[#FFD532] rounded-3xl p-6 sm:p-10 mb-12 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl font-black text-[#04208B] uppercase tracking-tight mb-4">
              Why stream {category.name} with {BRAND}?
            </h2>
            <div className="text-[#04208B]/85 font-medium text-sm sm:text-base leading-relaxed space-y-4">
              <p>{category.longDescription}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <div className="p-6 bg-[#EDEADE]/5 border border-white/10 rounded-2xl text-center hover:border-[#FFD532] transition-colors">
              <Cpu className="w-8 h-8 text-[#FFD532] mx-auto mb-2" />
              <h3 className="font-black text-sm uppercase text-[#EDEADE]">H.265 / HEVC</h3>
              <p className="text-xs text-[#EDEADE]/60 font-bold mt-1">
                Sharp 4K picture with minimal data usage
              </p>
            </div>
            <div className="p-6 bg-[#EDEADE]/5 border border-white/10 rounded-2xl text-center hover:border-[#FFD532] transition-colors">
              <MonitorSmartphone className="w-8 h-8 text-[#FFD532] mx-auto mb-2" />
              <h3 className="font-black text-sm uppercase text-[#EDEADE]">Universal Compatibility</h3>
              <p className="text-xs text-[#EDEADE]/60 font-bold mt-1">
                Smart TV, Firestick, Android, Apple TV and PC
              </p>
            </div>
            <div className="p-6 bg-[#EDEADE]/5 border border-white/10 rounded-2xl text-center hover:border-[#FFD532] transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#FFD532] mx-auto mb-2" />
              <h3 className="font-black text-sm uppercase text-[#EDEADE]">Anti Freeze Load Balancing</h3>
              <p className="text-xs text-[#EDEADE]/60 font-bold mt-1">
                No buffering during peak viewing hours
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-[#EDEADE] uppercase tracking-tight mb-8 text-center">
              Frequently Asked Questions about <span className="text-[#FFD532]">{categoryHeading}</span>
            </h2>

            <div className="space-y-4">
              {category.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#EDEADE] border-4 border-[#FFD532] rounded-2xl p-6 shadow-xl">
                  <h3 className="text-base sm:text-lg font-black text-[#04208B] uppercase tracking-tight mb-3 flex items-start gap-2">
                    <HelpCircle className="w-5 h-5 text-[#1C65CE] shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-[#04208B]/85 text-sm font-medium leading-relaxed pl-7 border-l-4 border-[#1C65CE] ml-1 py-1">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border-2 border-[#FFD532]/40 bg-gradient-to-br from-[#1C65CE] via-[#04208B] to-[#1C65CE] p-8 md:p-10 text-center shadow-2xl mb-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,213,50,0.12),_transparent_70%)] pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#EDEADE] uppercase tracking-tighter leading-tight mb-4">
                Ready to Watch {categoryHeading}?
              </h3>
              <p className="text-[#EDEADE]/90 text-sm sm:text-base font-bold max-w-xl mx-auto mb-6">
                Message our team on WhatsApp. We will activate IPTV Smarters Pro for you and set up your subscription in under 10 minutes.
              </p>
              <a
                href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi ${BRAND}, I would like to subscribe to the ${category.name} package.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#FFD532] text-[#04208B] font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl border-2 border-[#04208B]/20"
              >
                <MessageCircle className="w-5 h-5" />
                Get Started on WhatsApp
              </a>
            </div>
          </div>

          <div className="w-full flex justify-center items-center my-10">
            <ShareButtons
              title={`${categoryHeading} - ${BRAND}`}
              url={categoryUrl}
            />
          </div>

          <div className="mt-16 pt-10 border-t border-[#1C65CE]/20">
            <h3 className="text-xl font-black text-[#EDEADE] uppercase tracking-tight mb-6 text-center">
              Explore Other Channel Packages
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {channelsData
                .filter((c) => c.slug !== category.slug)
                .map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/channels/${cat.slug}`}
                    className="p-4 bg-[#EDEADE]/5 border border-white/10 rounded-xl hover:border-[#FFD532] hover:bg-[#1C65CE]/20 transition-all text-center group"
                  >
                    <span className="text-xs sm:text-sm font-black uppercase text-[#EDEADE] group-hover:text-[#FFD532] transition-colors block">
                      {cat.name}
                    </span>
                    <span className="text-[10px] text-[#EDEADE]/50 font-bold mt-1 block">
                      {cat.totalChannels.toLocaleString('en-US')}+ Channels
                    </span>
                  </Link>
                ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#FFD532] hover:text-[#EDEADE] transition-colors font-black text-xs uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" /> Back to homepage
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}