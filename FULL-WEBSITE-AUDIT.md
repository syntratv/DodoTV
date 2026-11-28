# DODO IPTV: Full Website Audit

**Date:** 28 November 2026
**Type:** Investigation only. No website file was changed, installed, committed or deployed. The only new files are this report and [WEBSITE-OPTIMIZATION-ROADMAP.md](WEBSITE-OPTIMIZATION-ROADMAP.md).

> Keep these two files private. They describe weak points of the site. Do not commit them if the repository is public.

---

## How to read this report

**Two versions of your site exist.** This matters for every finding.

| Version | What it is |
|---|---|
| **Local** | The code on this computer. It includes the fixes from earlier phases: 31 modified files and 5 new files, **not committed, not deployed**. |
| **Live** | `https://dodoiptv.vip`. It still runs the old code. |

Unless a finding says "Live", it was checked on the **Local** version.

**Status words**

| Word | Meaning |
|---|---|
| Confirmed | Shown by code, a browser test, a network response or a DNS answer |
| Verify | Evidence exists, but you or an outside service must confirm it |
| Missing | Searched the project and did not find it |
| Optional | Worth considering, not a defect |

**Evidence letters**

| Letter | Meaning |
|---|---|
| D | I verified it directly (browser, crawl, HTTP, DNS, command output) |
| S | I concluded it from reading the source code |
| E | It needs an external service or account |
| P | It needs testing on the real production site or real devices |

Findings marked **(content)** touch text, prices, brand or claims. Your standing rule is that these are never changed without you, so they are decisions for you.

---

# 1. Executive summary

**64 findings:** 5 critical, 8 high, 25 medium, 26 low.

The technical base is **good**. Every page is pre-built (static), URLs are clean, canonicals and the sitemap are correct in the local version, and there are no broken internal links.

The biggest risks are **not about Next.js**. They are about **trust, accuracy and operations**:

1. The live site still runs the old code.
2. Your published email addresses cannot receive mail.
3. A placeholder phone number is visible to customers.
4. Ratings, reviews and testimonials cannot be verified from the project.
5. The site shows third-party film posters and brand logos, and its legal pages describe the service in two different ways.
6. Channel counts and discounts contradict each other.

I also found **one performance problem that I created myself** in Phase 5 (finding PERF-01). Fix it before deploying.

## Scores

These are my code-audit judgements. They are **not** Google rankings or PageSpeed scores. They describe the Local version.

| Area | Score / 100 | Main reason |
|---|---|---|
| Technical SEO | 74 | Strong basics; structured data has trust and accuracy problems; one orphan page |
| Performance | 70 | Static and much faster than before; menu delay, constant animation, extra background downloads |
| Next.js architecture | 75 | Static generation and Metadata API used well; large client-only pages |
| Code quality | 55 | 16 unused packages, dead files, repeated data, 30 lint problems, no tests |
| Accessibility | 68 | Keyboard and layout good; contrast and non-stop motion weak |
| Security | 62 | No secrets and no server code; missing headers, third-party order link, no email protection |
| User experience | 66 | Clear order path; conflicting numbers, broken video, premature "sent" message |
| **Overall technical health** | **68** | Good foundation, weak on accuracy and operations |

The **Live** site would score lower in Technical SEO and Performance because the fixes are not deployed.

## Answers to your 10 questions

**1. Overall technical quality?** Good foundation, medium overall (68/100). The code works; accuracy, trust signals and housekeeping are behind.

**2. Is the Next.js implementation efficient?** Mostly. All 32 routes are pre-built, so pages need no server work. The weak points are seven large pages that run entirely in the browser, non-stop animations and eager link prefetching.

**3. Is the SEO architecture correct?** Yes in the Local version: unique titles and descriptions, one H1 per page, 17 correct canonicals, a clean sitemap, correct noindex policy. Structured data is the weak part. The Live site still has the old problems.

**4. Can anything stop Google indexing important pages?** On Local code I found no technical block. On Live: `/` and `/support` have no canonical, the sitemap contains a 404, and `/dodo-iptv` has no internal links. Only Search Console can say what Google actually indexed.

**5. Important SEO practices missing?** Internal links to `/dodo-iptv`, structured data that matches visible content, verifiable trust information (business identity, real reviews, real authors) and consistent facts across pages.

**6. What hurts performance?** The slow menu (PERF-01), constant animation on the homepage, 20 to 23 background page downloads, image files that are re-checked on every visit, and about 126 to 191 KB of compressed JavaScript per page.

**7. Unnecessary JavaScript, CSS, packages or components?** 16 unused packages, 5 unused source files, 5 unused functions, 4 unused images. Unused packages mostly do **not** reach visitors; they slow installs and add security warnings.

**8. What can improve without changing the design?** Menu speed, prefetching, caching, image file sizes, security headers, structured data cleanup, accessibility labels, dead code removal.

**9. What can reduce hosting and bandwidth cost?** Turn off prefetch on footer links, cache images longer, shrink source images, return fixed 404s for unknown slugs, remove unused packages. Do not add Cloudflare in front of Vercel without a measured need.

**10. Top 10 improvements, in order**

| # | Action | Finding |
|---|---|---|
| 1 | Make email work and protect the domain | CR-02, SEC-06 |
| 2 | Put your real contact number, or remove the placeholder | CR-03 |
| 3 | Confirm or remove ratings, reviews and testimonials | CR-04, CON-04 |
| 4 | Fix the slow menu | PERF-01 |
| 5 | Deploy the finished fixes and update Search Console | CR-01 |
| 6 | Confirm you control the order link | SEC-01 |
| 7 | Get rights and legal advice on posters, logos and legal wording | CR-05 |
| 8 | Agree one set of channel counts, discounts and currency | CON-01, CON-02, SEO-03 |
| 9 | Replace the unavailable setup video | CON-03 |
| 10 | Reduce prefetching and cache images properly | PERF-03, PERF-04 |

---

# 2. Project architecture

| Item | Finding |
|---|---|
| Framework | Next.js 15.5.29 (newest 15.5 release), App Router |
| React / TypeScript | React 19.2.7, TypeScript 5.9.3 in strict mode |
| Styling | Tailwind CSS 4.1.11, small [globals.css](app/globals.css), `styled-jsx` in two components, one inline style block inside blog content |
| Animation | framer-motion plus CSS |
| Data | Hard-coded TypeScript files: [blog.ts](lib/blog.ts) (2,301 lines), [channels-data.ts](lib/channels-data.ts), [reviews.ts](lib/reviews.ts), [home-faqs.ts](lib/home-faqs.ts), [seo.ts](lib/seo.ts) |
| Server features | None: no API routes, no middleware, no server actions, no database |
| Rendering | 32 routes pre-rendered (7 blog posts, 8 channel pages, fixed pages) |
| Environment variables | Site code reads none. `next.config.ts` reads `DISABLE_HMR`. [.env.example](.env.example) lists `GEMINI_API_KEY` and `APP_URL`, which nothing uses |
| Hosting | Vercel (DNS also on Vercel). No `vercel.json` |
| Public files | About 21 MB, almost all images |

**How a visitor flows:** header or hero button → pricing cards → a WhatsApp link with a pre-filled message → conversation. There is no checkout on the site.

## Already implemented correctly

- All pages statically generated and served from Vercel's edge cache (live responses show `X-Vercel-Cache: HIT`).
- Metadata API with `metadataBase`; each page sets its own canonical.
- `next/image` almost everywhere; every image has an `alt` attribute and size information.
- `next/font` self-hosts Poppins with `display: swap`.
- Homepage, footer and article sidebar keep the large blog and channel data on the server.
- Footer links, header links and blog links all resolve. 30 pages crawled, 77 referenced files loaded, no errors.
- One `<main>` and one `<h1>` per page; `lang="en-US"` set.
- HTTPS, HSTS, HTTP→HTTPS 308, trailing slash 308.
- Type check passes.
- No secrets found by pattern search in tracked files; `.env*` is ignored by Git.

---

# 3. Critical problems

#### CR-01 · Critical · Confirmed · Live
**Category:** Production reliability / Indexing · **Evidence:** D
**Where:** Git working tree (31 modified, 5 new files, nothing committed); live [sitemap.ts](app/sitemap.ts) output
- **Wrong:** The live site runs old code. Live today: the sitemap lists `/channels`, which returns **404**; all 8 channel pages say `index, follow`, against your policy; `/` and `/support` have **no canonical**.
- **Why it matters:** Google keeps seeing the problems that are already fixed locally. A computer failure would also lose all the work.
- **Fix:** Fix PERF-01, commit everything including the 5 new files (the build fails without them), test a Vercel preview, deploy, resubmit the sitemap.
- **Benefit:** Correct indexing signals and the measured speed gains reach visitors.
- **Risk:** Medium. The change set is large and has never run on Vercel or on real devices.
- **External check:** Vercel preview, Search Console, real phones.

#### CR-02 · Critical · Confirmed · Live
**Category:** Business operations · **Evidence:** D (DNS query to a public resolver)
**Where:** `support@`, `dmca@`, `legal@`, `privacy@` addresses in [seo.ts:83](lib/seo.ts#L83), [dmca/page.tsx](app/dmca/page.tsx), [privacy/page.tsx](app/privacy/page.tsx), [terms/page.tsx](app/terms/page.tsx), [refund-policy/page.tsx](app/refund-policy/page.tsx)
- **Wrong:** `dodoiptv.vip` has **no MX record**. These four addresses cannot receive email.
- **Why it matters:** Customers, refund requests, privacy requests and copyright notices are lost.
- **Fix:** Create mailboxes or forwarding at an email provider and add its MX, SPF, DKIM and DMARC records in Vercel DNS.
- **Benefit:** Contact works and legal addresses become real.
- **Risk:** Low. DNS mistakes affect mail only if existing web records stay untouched.
- **External check:** Yes. Send a test message to each address.

#### CR-03 · Critical · Confirmed
**Category:** Trust / Structured data (content) · **Evidence:** D
**Where:** [seo.ts:84](lib/seo.ts#L84) `+1 555 000 0000`; visible on [support/page.tsx:475](app/support/page.tsx#L475); in structured data on all 30 crawled pages ([layout.tsx:208](app/layout.tsx#L208) and page layouts), marked "TollFree"
- **Wrong:** A placeholder number is shown to customers as your WhatsApp number and sent to Google as your phone number.
- **Why it matters:** It looks fake, nobody can call it, and it is false business data.
- **Fix:** Give the real number, or show only "Chat on WhatsApp" and remove `telephone` and `contactOption` from the structured data.
- **Benefit:** Trust and accurate business data.
- **Risk:** Very low. Publishing a real number exposes it to spam.
- **External check:** Confirm the number.

#### CR-04 · Critical · Verify
**Category:** Reviews and structured data (content) · **Evidence:** D + S
**Where:** [reviews.ts:21-36](lib/reviews.ts#L21-L36), [reviews/page.tsx:37](app/reviews/page.tsx#L37), [dodo-iptv/layout.tsx:161-164](app/dodo-iptv/layout.tsx#L161-L164), [dodo-iptv/page.tsx:456](app/dodo-iptv/page.tsx#L456)
- **Wrong:** The site states a **4.9 average from 1,255 reviews**. The project holds **20 hand-written reviews, all 5 stars**, all marked "verified", the newest dated 8 September 2026. No source for 1,255 exists in the project. `/dodo-iptv` marks up the count but does not show it to visitors.
- **Why it matters:** [Google's review guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) require the marked-up rating to be visible and forbid fake or undisclosed incentivised reviews. Violations can bring a manual action, and consumer-protection rules also apply to published reviews.
- **Fix:** If you can prove every review and the totals, keep them, document the source and show the count wherever it is marked up. If you cannot, remove the rating and review markup and the visible numbers.
- **Benefit:** Removes the largest search-policy risk.
- **Risk:** Removing it loses a trust element. Rich results from it are not guaranteed anyway.
- **External check:** Your review records; Search Console → Manual actions.

#### CR-05 · Critical (business risk) · Verify
**Category:** Rights, licensing and legal consistency (content) · **Evidence:** D (images viewed) + S
**Where:** [public/img/sliders/](public/img/sliders/) (film, series and sports artwork), [public/img/partners/](public/img/partners/) (Netflix, Disney, HBO, Sky Sports, ESPN, Premier League and other logos), [channels-data.ts](lib/channels-data.ts), [dmca/page.tsx:151-179](app/dmca/page.tsx#L151-L179), [terms/page.tsx:156](app/terms/page.tsx#L156)
- **Wrong:** The site displays third-party artwork and logos and names premium networks. The DMCA page says the service **only indexes publicly available streams and hosts nothing**. The Terms page says it **provides streaming services with live channels and on-demand content**.
- **Why it matters:** IPTV is a high-scrutiny market. Unlicensed use can cause search removals, hosting or domain suspension and payment problems. **I make no legal conclusion**; I cannot see any licences.
- **Fix:** Confirm your rights for the content, artwork and logos with a qualified lawyer. Make both legal pages describe the real service. Remove artwork you cannot use.
- **Benefit:** Protects the domain, hosting account and search presence.
- **Risk:** Removing artwork changes the look of the homepage.
- **External check:** Yes: legal advice and your agreements.

---

# 4. Technical SEO

## What is already correct (Local)

| Check | Result |
|---|---|
| Titles and descriptions | Unique on every real page |
| Canonicals | All 17 indexable pages point to themselves, `https`, no `www`, no trailing slash |
| Robots meta | Indexable pages `index, follow`; 8 channel and 5 legal pages `noindex` |
| Sitemap | Valid XML, 17 URLs, all 200, no noindex or redirect URLs |
| robots.txt | Allows crawling, blocks only `/api/`, declares the sitemap |
| Open Graph / Twitter | Present on every page; blog posts use `article` and their cover |
| Status codes | 200 for real pages, 404 for unknown and uppercase URLs |
| Redirects | `http`→`https` 308, trailing slash 308, `www`→root 307 (see DEP-01) |
| Structured data syntax | All JSON-LD parses |
| Breadcrumb markup | Present on main sections |

#### SEO-01 · High · Confirmed
**Category:** Internal linking / Duplication · **Evidence:** D
**Where:** [app/dodo-iptv/](app/dodo-iptv/), [dodo-iptv/page.tsx:146](app/dodo-iptv/page.tsx#L146), [HomeClient.tsx:129](app/HomeClient.tsx#L129)
- **Wrong:** `/dodo-iptv` is in the sitemap but **no page links to it**. Its H1 is identical to the homepage ("DODO IPTV PREMIUM IPTV PROVIDER") and 29% of its text (8-word sequences) also appears on the homepage.
- **Why it matters:** Orphan pages rank poorly, and two pages compete for the same brand search.
- **Fix (your decision):** Either give the page its own purpose and heading and link to it, or permanently redirect it to `/`.
- **Benefit:** One clear page for the brand search.
- **Risk:** A redirect removes a page that may already rank. Check its Search Console data first.
- **External check:** Search Console performance for both URLs.

#### SEO-02 · Medium · Confirmed
**Category:** Structured data · **Evidence:** D (compared markup with page text)
**Where:** [pricing/layout.tsx](app/pricing/layout.tsx), [setup/layout.tsx](app/setup/layout.tsx), [dodo-iptv/layout.tsx](app/dodo-iptv/layout.tsx), [reseller/layout.tsx:123](app/reseller/layout.tsx#L123), [support/page.tsx](app/support/page.tsx), [refund-policy/page.tsx:66](app/refund-policy/page.tsx#L66)
- **Wrong:** FAQ markup does not match the visible text.

| Page | Questions visible | Answers matching |
|---|---|---|
| /pricing | 4 of 8 | 1 of 8 |
| /setup | 5 of 8 | 3 of 8 |
| /dodo-iptv | 2 of 6 | 0 of 6 |
| /reseller | 6 of 6 | 1 of 6 |
| /support | 4 of 4 | 3 of 4 |
| /refund-policy | 0 of 3 | 0 of 3 |

- **Why it matters:** Markup must describe visible content. Google also [stopped showing FAQ rich results on 7 May 2026](https://developers.google.com/search/updates), so this markup brings no search feature.
- **Fix:** Remove the mismatched FAQ blocks, or build them from the same data as the visible questions (as the homepage now does).
- **Benefit:** Accurate markup, smaller pages.
- **Risk:** Very low.
- **External check:** Schema Markup Validator.

#### SEO-03 · Medium · Confirmed
**Category:** Structured data vs visible price (content, pricing) · **Evidence:** D
**Where:** [PricingSection.tsx:220](app/components/PricingSection.tsx#L220) (default `EUR`), [pricing/layout.tsx](app/pricing/layout.tsx), [dodo-iptv/layout.tsx](app/dodo-iptv/layout.tsx) (USD offers)
- **Wrong:** Visitors first see euro prices (12 months **€59**). Titles, structured data, the blog sidebar and the setup text use US dollars (12 months **$65**).
- **Why it matters:** Marked-up prices should match what users see, and a US-focused visitor sees euros.
- **Fix (your decision):** Choose the default currency, or add markup that matches the default.
- **Benefit:** Consistent pricing.
- **Risk:** Changes what visitors see first.
- **External check:** Rich Results Test.

#### SEO-04 · Medium · Confirmed
**Category:** Structured data · **Evidence:** D
**Where:** [layout.tsx](app/layout.tsx) plus [pricing](app/pricing/layout.tsx), [setup](app/setup/layout.tsx), [dodo-iptv](app/dodo-iptv/layout.tsx), [reviews](app/reviews/page.tsx)
- **Wrong:** These four pages define Organization (two also WebSite) **twice with the same `@id`**, with different values (`contactOption` differs).
- **Why it matters:** Conflicting entity data; extra bytes.
- **Fix:** Define both only in the root layout and reference them by `@id`.
- **Benefit:** One clear identity.
- **Risk:** Low.
- **External check:** Schema Markup Validator.

#### SEO-05 · Medium · Verify
**Category:** Structured data / Links (content) · **Evidence:** S + D
**Where:** [seo.ts:92-94](lib/seo.ts#L92-L94), [Footer.tsx](app/components/Footer.tsx)
- **Wrong:** Twitter, Instagram and Facebook addresses carry a "Replace" comment in the code. They are linked in the footer and listed as `sameAs`. The addresses answer with redirects, which does not prove the accounts are yours.
- **Why it matters:** You may be pointing visitors and Google to accounts you do not control.
- **Fix:** Enter your real profiles or remove them.
- **Benefit:** Correct identity signals. **Risk:** None. **External check:** Open each profile.

#### SEO-06 · Low · Confirmed
**Category:** hreflang · **Evidence:** D
**Where:** [seo.ts:174-182](lib/seo.ts#L174-L182) and `languages` blocks in page layouts and blog pages
- **Wrong:** Several language codes point to the **same URL**, and the list differs between pages (some include `en-CA`).
- **Why it matters:** [Google's hreflang guide](https://developers.google.com/search/docs/specialty/international/localized-versions) describes it for separate regional URLs. Here it adds nothing.
- **Fix:** Remove the `languages` blocks. **Benefit:** Simpler, consistent heads. **Risk:** Very low. **External check:** No.

#### SEO-07 · Low · Confirmed
**Category:** Structured data maintenance · **Evidence:** S
**Where:** [pricing/layout.tsx:113-160](app/pricing/layout.tsx#L113-L160), [dodo-iptv/layout.tsx:95-175](app/dodo-iptv/layout.tsx#L95-L175), [setup/layout.tsx:141](app/setup/layout.tsx#L141), [blog/[slug]/page.tsx:370](app/blog/[slug]/page.tsx#L370)
- **Wrong:** Offers set `validFrom` to the **build date**, so every deploy changes it. `priceValidUntil` is fixed to 31 December 2027. `/setup` uses HowTo markup (only 3 of 7 step names visible), a type Google no longer shows (2023 change, not re-checked today). Blog posts add `speakable`, a limited news feature.
- **Fix:** Use real fixed dates, set a reminder for the expiry, remove HowTo and `speakable`.
- **Benefit:** Truthful, smaller markup. **Risk:** Low. **External check:** Rich Results Test.

#### SEO-08 · Low · Confirmed
**Category:** Sitemap · **Evidence:** D
**Where:** [sitemap.ts](app/sitemap.ts)
- **Wrong:** [Google ignores `priority` and `changefreq`](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). `lastModified` exists only for blog posts, and equals the publish date.
- **Fix:** Add `lastModified` only where you keep a true update date. One sitemap is enough at this size; no sitemap index is needed.
- **Benefit:** Better recrawl hints. **Risk:** False dates make Google ignore them. **External check:** Search Console → Sitemaps.

#### SEO-09 · Low · Optional
**Category:** Metadata · **Evidence:** D
**Where:** [layout.tsx:163](app/layout.tsx#L163), [seo.ts:169](lib/seo.ts#L169), page layouts
- **Wrong:** Long `keywords` lists (up to about 390 characters). Google ignores them.
- **Fix:** Remove when you next edit these files. **Benefit:** Tidier code. **Risk:** None. **External check:** No.

#### SEO-10 · Low · Confirmed
**Category:** Social sharing · **Evidence:** D
**Where:** [layout.tsx:110](app/layout.tsx#L110), [structer.webp](public/img/structer.webp) (1254×1254)
- **Wrong:** A square image is used with `summary_large_image`, which expects a wide one. Some services also handle WebP poorly (verify).
- **Fix:** Create a 1200×630 PNG or JPG from your existing artwork (needs your approval).
- **Benefit:** Better link previews. **Risk:** Design asset change. **External check:** Facebook and LinkedIn preview tools.

#### SEO-11 · Low · Confirmed
**Category:** Metadata · **Evidence:** D
**Where:** Titles and descriptions
- **Wrong:** Privacy title 68 characters, one blog title 69, reseller description 166, several noindex channel and legal descriptions up to 198. Google may cut them.
- **Fix (content):** Shorten when you revise the text. **Benefit:** Full snippets. **Risk:** Low. **External check:** Search Console snippets.

---

# 5. Google indexing and crawling

## Disposition of every route (Local)

| Route | Should be | Local result |
|---|---|---|
| `/`, `/pricing`, `/setup`, `/dodo-iptv`, `/reseller`, `/reviews`, `/faq`, `/blog`, `/support`, `/about` | index | Correct (10) |
| 7 blog posts | index | Correct |
| 8 channel pages | noindex, not in sitemap | Correct |
| `/privacy`, `/terms`, `/refund-policy`, `/dmca` | noindex, not in sitemap | Correct |
| `/channels` and unknown URLs | 404 | Correct |

`/about` is treated as a trust page, not a legal page, so it stays indexable.

## Your Search Console export of 27 November (from [README.md](README.md))

| URL | Live answer today | After deploying Local | Verdict |
|---|---|---|---|
| `http://dodoiptv.vip/` | 308 to https | same | Normal |
| `/about/`, `/support/`, `/blog/iptv-not-working-fix/` | 308 to no slash | same | Normal |
| `/privacy/`, `/channels/usa/` | 308 to no slash | target is noindex | Intended |
| `/blog`, `/faq` | 200, index, self canonical | same | No block found; request indexing |
| `/channels` | **404, but in live sitemap** | removed from sitemap | Fixed by deploy |
| 6 listed `/channels/...` pages | 200, **index** | noindex | Intended by your policy |

The export also counts 2 "not found", 1 "noindex" and 1 "crawled, not indexed" URL without naming them.

**Why Google may crawl a page and not index it:** similar content on other pages, few internal links, low perceived usefulness, a new domain with little authority, or simple processing delay. **Source code cannot prove which applies.** Use URL Inspection.

#### IDX-01 · Medium · Confirmed
**Category:** Crawlability · **Evidence:** D
**Where:** [AnimatedSection.tsx:9-23](app/components/AnimatedSection.tsx#L9-L23)
- **Wrong:** The server HTML of `/`, `/pricing`, `/dodo-iptv` and `/setup` holds 25 to 41 blocks set to invisible (`opacity:0`) until JavaScript runs.
- **Why it matters:** Text is in the HTML, but users with slow or failed JavaScript see blank areas. Google renders JavaScript, so a block is unlikely, but not proven.
- **Fix:** Reveal with CSS that is visible by default (as the hero now does).
- **Benefit:** Content never depends on JavaScript. **Risk:** Medium: animation feel must be matched. **External check:** URL Inspection screenshot.

#### IDX-02 · Low · Confirmed
**Category:** Crawl efficiency · **Evidence:** D + S
**Where:** [blog/[slug]/page.tsx:187](app/blog/[slug]/page.tsx#L187), [channels/[slug]/page.tsx:294](app/channels/[slug]/page.tsx#L294)
- **Wrong:** Unknown slugs are allowed to render on demand before returning 404.
- **Fix:** Add `export const dynamicParams = false`. **Benefit:** Fixed 404s, no server work from bot guesses. **Risk:** New posts need a new deploy (already true). **External check:** Vercel function usage.

#### IDX-03 · Low · Confirmed · Local and Live
**Category:** 404 page · **Evidence:** D
**Where:** [layout.tsx:88](app/layout.tsx#L88), [not-found.tsx](app/not-found.tsx)
- **Wrong:** The 404 page sends both `noindex` and `index, follow`, and reuses the homepage title.
- **Why it matters:** Little; Google applies the stricter rule. **Fix:** Give the 404 its own metadata. **Risk:** Low.

---

# 6. Content SEO

**Good:** blog guides are long and practical (about 1,600 to 4,000 words in markup), headings are well ordered, anchor texts are descriptive (no "click here"), the setup guide covers several device types, and trial (24 hours) and guarantee (7 days) periods are consistent.

#### CON-01 · High · Confirmed (content)
**Category:** Consistency · **Evidence:** D
**Where:** [HomeClient.tsx:135](app/HomeClient.tsx#L135), [PricingSection.tsx:391](app/components/PricingSection.tsx#L391), [channels-data.ts](lib/channels-data.ts), titles and footer

| Claim | Where |
|---|---|
| 20,000+ channels | Homepage hero and headings, several pages |
| 36,000+ channels | Titles, descriptions, footer, most pages |
| 55,000+ channels and 150,000+ movies | Pricing cards |
| 120,000+ movies | Most pages |
| 29,700 channels | Sum of your eight channel categories |

- **Why it matters:** Visitors cannot trust any number; Google's quality guidance values accuracy.
- **Fix:** Decide the true figures and keep them in one place.
- **Benefit:** Trust and easy updates. **Risk:** Changes visible text. **External check:** Your service records.

#### CON-02 · High · Confirmed (content, pricing)
**Category:** Offer consistency · **Evidence:** D
**Where:** [PricingSection.tsx:47](app/components/PricingSection.tsx#L47), [ArticleScrollSidebar.tsx:189](app/components/ArticleScrollSidebar.tsx#L189), [pricing/layout.tsx:27](app/pricing/layout.tsx#L27)
- **Wrong:** For one device the pricing card says **30% OFF**. The blog sidebar says **Save 60%** for the same $65 plan. The description says "Save up to 60%". No original price is shown to support any discount.
- **Fix:** State one discount that you can justify. **Benefit:** Avoids misleading offers. **Risk:** Marketing change. **External check:** No.

#### CON-03 · High · Confirmed
**Category:** Broken content · **Evidence:** D (YouTube answered 404 for the video ID)
**Where:** [setup/page.tsx:586](app/setup/page.tsx#L586), video `9pZOoS-1NHg`
- **Wrong:** The setup video is not available.
- **Why it matters:** The main help button fails.
- **Fix:** Provide a working video link, or hide the button until you have one. **Benefit:** Working setup help. **Risk:** None. **External check:** Watch it on a phone.

#### CON-04 · High · Verify (content)
**Category:** Testimonials and identities · **Evidence:** D + S
**Where:** [HomeClient.tsx:1326-1400](app/HomeClient.tsx#L1326-L1400), [FloatingWhatsApp.tsx:111](app/components/FloatingWhatsApp.tsx#L111), [blog.ts:300](lib/blog.ts#L300)
- **Wrong:** Three testimonials use **Unsplash stock photos** with "Verified Subscriber" badges. A personal photo ([profile.webp](public/img/profile.webp)) is presented as your customer service representative. All articles are by "Olivia", titled "Specialist", with no author information.
- **Why it matters:** Stock faces on "verified" reviews mislead. Unclear authors weaken E-E-A-T (experience, expertise, authority, trust). A person's photo needs their permission.
- **Fix:** Use real, permitted testimonials and photos or remove photos and badges. Describe the real author or publish as your team.
- **Benefit:** Honest trust signals. **Risk:** Visual change. **External check:** Your permissions.

#### CON-05 · Medium · Confirmed (content)
**Category:** Misleading status · **Evidence:** D + S
**Where:** [support/page.tsx:110](app/support/page.tsx#L110), [support/page.tsx:192](app/support/page.tsx#L192)
- **Wrong:** The form says "Message Sent!" although it only opens WhatsApp. The visitor must still press Send.
- **Fix:** Say that WhatsApp opened and the visitor must press Send. **Benefit:** Fewer lost enquiries. **Risk:** Text change. **External check:** Test on a phone.

#### CON-06 · Medium · Confirmed
**Category:** Image descriptions · **Evidence:** D (all logos viewed)
**Where:** [PartnerSlider.tsx:16-35](app/components/PartnerSlider.tsx#L16-L35), [public/img/partners/](public/img/partners/)
- **Wrong:** **All 10 descriptions are wrong.** Files 01 to 10 show LaLiga, HBO, AMC+, Premier League, NBA, Netflix, ESPN, Hulu, Disney and Sky Sports, but are described as Firestick, Samsung, LG, Apple TV, Android TV, Nvidia Shield, three player apps and MAG. The heading says "Supported Apps & Devices". Screen readers also hear "View 1 of 10" and the duplicated set.
- **Why it matters:** False information for screen readers and search; the heading implies the wrong thing.
- **Fix:** Match each description to its logo and mark the repeated copy decorative. Also see CR-05.
- **Benefit:** Accurate accessibility text. **Risk:** None visually. **External check:** No.

#### CON-07 · Medium · Verify (content)
**Category:** Claims · **Evidence:** D
**Where:** [HomeClient.tsx:125](app/HomeClient.tsx#L125), [GlobalServerMap.tsx:30](app/components/GlobalServerMap.tsx#L30), [blog.ts](lib/blog.ts), [reviews.ts:24](lib/reviews.ts#L24)
- **Wrong:** "#1 Rated", "99.9% uptime" (36 times, once 99.99%), "zero buffering", "guaranteed", "resolve 95% of issues", "50,000+ subscribers", "tested" player rankings. No supporting evidence is in the project.
- **Fix:** Keep what you can prove; soften or remove the rest. **Benefit:** Lower legal and trust risk. **Risk:** Marketing change. **External check:** Your monitoring and records.

#### CON-08 · Low · Confirmed
**Category:** Clean content · **Evidence:** D
**Where:** [blog.ts:341](lib/blog.ts#L341), [blog.ts:496](lib/blog.ts#L496), [blog.ts:834](lib/blog.ts#L834)
- **Wrong:** Image-brief notes ("Image 1 description: …") are published as HTML comments. Alt texts elsewhere repeat keywords, and poster descriptions do not match the posters shown.
- **Fix:** Delete the comments; describe images plainly. **Benefit:** Cleaner pages. **Risk:** None. **External check:** No.

#### CON-09 · Low · Optional (content)
**Category:** Topic overlap · **Evidence:** D
**Where:** `/`, `/dodo-iptv`, `/pricing`, blog posts "why-dodo-iptv-2026" and "dodo-iptv-vs-other-providers-2026"
- **Wrong:** `/pricing` shares 26 to 27% of its text with `/` and `/dodo-iptv`. Two brand articles have similar intent.
- **Fix:** Give each page one clear job; do not add filler. **Benefit:** Less internal competition. **Risk:** Rewrites can lose rankings. **External check:** Search Console queries by page.

**Also reasonable to add (only true facts):** who operates the service (I found no company name or postal address on About, Terms or Privacy), how payment happens after the WhatsApp message, and how refunds are requested once email works.

---

# 7. Performance and Core Web Vitals

## Laboratory measurements (Local code, measured in the previous testing phase)

Chrome, 412 px phone, 4× slower CPU, 150 ms delay, 1.6 Mbps, analytics and Unsplash blocked, font preload emulated, middle value of 7 runs. "Old" is the last commit built with the same Next.js version.

| Page | LCP old → local (ms) | Blocking time old → local (ms) | Weight old → local (KB) |
|---|---|---|---|
| / | 3892 → 2704 | 570 → 852 (noisy) | 1402 → 577 |
| /pricing | 4052 → 2548 | 287 → 258 | 623 → 503 |
| /setup | 3880 → 2304 | 173 → 183 | 614 → 494 |
| /dodo-iptv | 3736 → 2192 | 525 → 400 | 1337 → 514 |
| /reseller | 3676 → 2060 | 263 → 232 | 593 → 475 |
| /support | 3424 → 1860 | 213 → 204 | 585 → 467 |
| /faq | 1700 → 1256 | 230 → 230 | 595 → 478 |
| /blog | 1688 → 1028 | 209 → 309 (unresolved) | 736 → 594 |
| one blog post | 2164 → 1756 | 310 → 227 | 937 → 793 |

- **LCP** (largest content shown): good is 2,500 ms or less. Home (2.70 s) and Pricing (2.55 s) are just above it in this slow-phone test. The largest element is text, so fonts and CSS matter most.
- **CLS** (layout jumping): 0 in all lab runs. Good.
- **INP** (reaction to taps): cannot be measured in a lab as a field value. My tap tests are below.
- A longer homepage run (15 loads) gave blocking time 672 → 479 ms, so the homepage value is inconclusive.
- **Real-user values need Search Console or PageSpeed Insights field data.**

## Page weight today (compressed)

| Item | Amount |
|---|---|
| JavaScript per page | 126 KB (blog) to 191 KB (home) |
| CSS | 18 KB, two files |
| HTML | home 44 KB, reviews 44 KB, blog post 54 KB, channel page 37 KB |
| Images after scrolling the whole homepage on a phone | 488 KB in 62 optimised image requests |

#### PERF-01 · High · Confirmed · Created by my Phase 5 change
**Category:** Interaction speed (INP) · **Evidence:** D
**Where:** [Header.tsx:45-61](app/components/Header.tsx#L45-L61); same technique in [useDialog.ts:23](app/components/useDialog.ts#L23)
- **Wrong:** Opening the mobile menu on the homepage now takes a median **323 ms** to the next frame (range 160 to 446). The old code took **43 ms**. With my `inert` step switched off it takes **34 ms**. On `/about`: 26 → 54 ms. (4× slower CPU, 18 taps each.)
- **Why it matters:** Google rates INP above 200 ms as needing improvement. My earlier tests checked that the menu worked, not how fast it opened. I did not report this then because I had not measured it.
- **Fix:** Keep focus inside the menu with a Tab-key loop instead of marking the whole page `inert`, or apply `inert` only after the menu has painted. Measure again.
- **Benefit:** Menu opens about as fast as before and stays keyboard friendly.
- **Risk:** Low. Keyboard and screen-reader behaviour must be retested. The video and support dialogs were not timed.
- **External check:** Real phone; field INP later.

#### PERF-02 · Medium · Confirmed
**Category:** CPU and battery · **Evidence:** D
**Where:** [MovieSlider.tsx:203](app/components/MovieSlider.tsx#L203), [PartnerSlider.tsx:78-139](app/components/PartnerSlider.tsx#L78-L139), [TargetCountries.tsx:327](app/components/TargetCountries.tsx#L327), pulsing dots and the chat button
- **Wrong:** An idle homepage was busy **3.7 of every 5 seconds** (4× slower CPU), still 2.9 s at the footer. Removing the moving rows lowered it to 1.9 s. The test machine draws without a graphics card, so real phones will probably do less work.
- **Fix:** Pause rows that are off screen, prefer CSS transforms, stop motion when the user asks for reduced motion.
- **Benefit:** Smoother taps, less battery use. **Risk:** Medium: motion must look the same. **External check:** Real mid-range phone.

#### PERF-03 · Medium · Confirmed
**Category:** Bandwidth and requests · **Evidence:** D
**Where:** [Footer.tsx:196-238](app/components/Footer.tsx#L196-L238), [Header.tsx](app/components/Header.tsx)
- **Wrong:** Reading one whole page starts **20 to 23 background page downloads** (252 to 335 KB compressed, 2.5 to 3 MB uncompressed), including noindex channel and legal pages. This existed before; my Phase 3 server footer made each download about 2 to 3 KB larger (202 → 252 KB on `/about`).
- **Fix:** Set `prefetch={false}` on footer channel and legal links.
- **Benefit:** Far fewer requests and less mobile data. **Risk:** Those pages open slightly slower when clicked. **External check:** Vercel usage; measured locally, production may differ.

#### PERF-04 · Medium · Confirmed · Live
**Category:** Caching · **Evidence:** D
**Where:** [next.config.ts](next.config.ts) (no `headers()` or `minimumCacheTTL`)
- **Wrong:** `/img/...` files and `/_next/image` responses are sent with `max-age=0, must-revalidate`, so browsers ask again on every visit.
- **Fix:** Long cache headers for `/img/`, and raise `images.minimumCacheTTL`.
- **Benefit:** Faster repeat visits, fewer requests. **Risk:** A replaced image with the same name stays cached; rename changed files. **External check:** Live headers after deploy.

#### PERF-05 · Medium · Confirmed
**Category:** Image sources · **Evidence:** D
**Where:** [public/img/](public/img/)
- **Wrong:** 39 used images exceed 150 KB (about 15 MB). Examples: movie poster 1,477 KB at 2000×3000 shown at about 200 px; [banner-logo.png](public/img/banner-logo.png) 1,126 KB; [global.png](public/img/global.png) 955 KB; profile photo 649 KB shown at 40 px; [logo.png](public/img/logo.png) 334 KB. 4 images (488 KB) are unused. `favicon.ico` is 107 KB.
- **Why it matters:** Visitors get small optimised copies (the 1.5 MB poster arrives as 9 KB at 256 px), so the cost is first-request delay, optimisation quota and the files served directly (logo in structured data).
- **Fix:** Resize to at most about twice the shown size and recompress; delete unused files.
- **Benefit:** Lower Vercel image usage, faster first load of new sizes. **Risk:** Quality loss if over-compressed. **External check:** Compare visually; Vercel image usage.

#### PERF-06 · Low · Optional
**Category:** JavaScript · **Evidence:** D + S
**Where:** framer-motion in 7 files; [HomeClient.tsx](app/HomeClient.tsx)
- **Wrong:** Simple fades and marquees ship an animation library. `dynamic()` sections are still preloaded, so they save little on first load.
- **Fix:** Replace with CSS where identical. **Benefit:** Less JavaScript. **Risk:** Medium visual risk. **External check:** Bundle report.

#### PERF-07 · Low · Confirmed
**Category:** Fonts and hints · **Evidence:** D + S
**Where:** [layout.tsx:12](app/layout.tsx#L12), [layout.tsx:255-262](app/layout.tsx#L255-L262)
- **Wrong:** (a) Two `preconnect` links point to Google Fonts although fonts are served from your domain. (b) Weight 300 is loaded and preloaded but no class or style uses it. (c) The text uses `font-black` (900) 566 times, but 900 is not loaded, so it shows at 700.
- **Fix:** Remove the preconnects and weight 300. **Do not add 900** unless you want the look to change.
- **Benefit:** Fewer early downloads. **Risk:** Very low; check visually. **External check:** No.

#### PERF-08 · Low · Optional
**Category:** HTML size · **Evidence:** D
**Where:** `/` (367 KB raw), `/reviews` (544 KB), channel pages (264 to 564 KB)
- **Wrong:** Large raw HTML from repeated inline icons and flags, long class lists and Next.js page data. Compressed size is modest (about 44 KB).
- **Fix:** Reuse flag graphics; only if field data shows slow processing. **Risk:** Low.

**Third parties:** only Google Analytics (loaded after the page becomes interactive) and Unsplash photos (testimonials and the 404 fallback). The YouTube frame loads only when opened. No external fonts or chat widget scripts.

---

# 8. Next.js optimization

**Correct:** App Router, static generation everywhere, `generateStaticParams`, Metadata API, `next/image`, `next/font`, custom 404, no unnecessary API routes or dynamic rendering. No revalidation is needed because content changes only with a deploy.

#### NEXT-01 · High · Confirmed (deadline)
**Category:** Support window · **Evidence:** E ([Next.js support policy](https://nextjs.org/support-policy))
**Where:** [package.json](package.json) `next ~15.5.29`
- **Wrong:** Security releases for Next.js 15 end on **31 January 2027**, about 9 weeks away. The current major is 16 (16.4.6).
- **Fix:** Plan an upgrade to 16 as a separate, tested batch after the current work is deployed. [eslint-config-next](package.json) and `@next/third-parties` are already 16.x.
- **Benefit:** Continued security fixes. **Risk:** Medium to high: breaking changes. **External check:** Vercel preview.

#### NEXT-02 · Medium · Confirmed
**Category:** Server and client split · **Evidence:** S
**Where:** `'use client'` on [HomeClient.tsx](app/HomeClient.tsx) (about 1,690 lines), [setup](app/setup/page.tsx), [reseller](app/reseller/page.tsx), [dodo-iptv](app/dodo-iptv/page.tsx), [pricing](app/pricing/page.tsx), [faq](app/faq/page.tsx), [support](app/support/page.tsx)
- **Wrong:** Mostly static pages are hydrated in full. Some data is also duplicated between page and layout.
- **Fix:** Move static sections into server components page by page, keeping only toggles, accordions and forms on the client.
- **Benefit:** Less JavaScript and hydration. **Risk:** Medium; large files, no automated tests. **External check:** Before and after measurement.

#### NEXT-03 · Low · Missing
**Category:** Error handling · **Evidence:** S
**Where:** no `app/error.tsx` or `app/global-error.tsx`
- **Wrong:** A browser error shows the generic Next.js screen. `loading.tsx` is not needed for static pages.
- **Fix:** Add a branded error page. **Benefit:** Recovery option. **Risk:** Low.

#### NEXT-04 · Low · Confirmed
**Category:** Build configuration · **Evidence:** D
**Where:** [next.config.ts:22](next.config.ts#L22) `output: 'standalone'`
- **Wrong:** On this Windows computer `pnpm build` fails at the last step (`EPERM … symlink`). All pages build; a copy without this line builds fully. Vercel does not need it.
- **Fix:** Remove only if you never self-host (your approval needed).
- **Benefit:** Local build works. **Risk:** Breaks any Docker or self-hosting setup. **External check:** Confirm hosting.

#### NEXT-05 · Low · Confirmed
**Category:** Quality gate · **Evidence:** D
**Where:** [next.config.ts:6](next.config.ts#L6)
- **Wrong:** Lint is skipped during builds. `pnpm lint` reports 29 errors and 1 warning (same as the original code): state set inside effects (7), components created during render (7), unescaped characters (15), plain `<img>` (1).
- **Fix:** Fix in small groups, then turn the check on. **Risk:** Low to medium.

#### NEXT-06 · Low · Optional
**Category:** Leftovers · **Evidence:** S
**Where:** [next.config.ts:23-31](next.config.ts#L23-L31), [not-found.tsx](app/not-found.tsx), [components/loading.tsx](app/components/loading.tsx)
- **Wrong:** `transpilePackages: ['motion']` (unused package), an AI Studio webpack hook, a 404 page that uses `<img>` with a remote fallback, and a progress bar named like a Next.js special file.
- **Fix:** Clean up; rename the component. **Risk:** Low.

---

# 9. Security

**Good:** no server code, database or login, so the attack surface is small. No secrets matched in tracked files; Git history search for Google API keys found none. `dangerouslySetInnerHTML` only receives content from your own repository. External links use `rel="noopener noreferrer"`. HSTS is active.

#### SEC-01 · High · Verify
**Category:** Order link safety · **Evidence:** D
**Where:** [seo.ts:86](lib/seo.ts#L86) `https://support-tv.online`
- **Wrong:** Every order, trial and support button goes to a **separate domain** that redirects (302, behind Cloudflare) to `wa.me`, a Moroccan (+212) number ending **0095**. The code comment still says "Replace with your real wa.me link".
- **Why it matters:** If that domain expires or is taken over, someone else receives your customers.
- **Fix:** Confirm you own the domain and the number; enable auto-renew and two-factor login; or link to `wa.me` directly.
- **Benefit:** Protected sales channel. **Risk:** Switching loses any redirect tracking or number rotation you use. **External check:** Domain registrar.

#### SEC-02 · Medium · Confirmed
**Category:** Personal data · **Evidence:** S
**Where:** [support/page.tsx:177-181](app/support/page.tsx#L177-L181)
- **Wrong:** Name, email and message are placed in the web address sent to that redirect domain, where they can be logged.
- **Fix:** Link directly to `wa.me`, and describe this transfer in the privacy policy. **Risk:** Low. **External check:** Legal review.

#### SEC-03 · Medium · Missing · Live
**Category:** Security headers · **Evidence:** D
**Where:** [next.config.ts](next.config.ts)
- **Wrong:** Only HSTS is present. No `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, framing protection or Content Security Policy.
- **Fix:** Add the first four now. Introduce CSP in **report-only** mode first, allowing Next.js inline scripts, Analytics, YouTube and Unsplash.
- **Benefit:** Protection against framing and content sniffing. **Risk:** A strict CSP can break the site. **External check:** securityheaders.com after deploy.

#### SEC-04 · Low · Confirmed
**Category:** New windows · **Evidence:** S
**Where:** [PricingSection.tsx:242-248](app/components/PricingSection.tsx#L242-L248), [FloatingWhatsApp.tsx:84](app/components/FloatingWhatsApp.tsx#L84), [support/page.tsx:199](app/support/page.tsx#L199)
- **Wrong:** `window.open` without `noopener` lets the opened page access yours. The support form already clears this.
- **Fix:** Pass `'noopener,noreferrer'`. **Risk:** Very low.

#### SEC-05 · Medium · Confirmed
**Category:** Dependency vulnerabilities · **Evidence:** D (`pnpm audit`)
**Where:** [package.json](package.json)
- **Wrong:** Production: **64** (1 critical, 22 high, 36 moderate, 5 low). Including development tools: **134** (2 critical, 56 high, 66 moderate, 10 low). The production critical comes through `@google/genai`, which the site never imports. Most others come from `firebase-tools` and build tools.
- **Why it matters:** None was shown to be reachable by a visitor, but the packages are installed on build machines.
- **Fix:** Remove unused packages (CODE-01), then update the rest in a tested batch. **Risk:** Low for removals. **External check:** Audit again.

#### SEC-06 · Medium · Confirmed · Live
**Category:** Email spoofing · **Evidence:** D
**Where:** DNS of `dodoiptv.vip`
- **Wrong:** No SPF and no DMARC record, so others can more easily send mail pretending to be you.
- **Fix:** Add records with your mail provider (CR-02). If you will never send mail, publish `v=spf1 -all` and a DMARC reject policy. **Risk:** Wrong records block your real mail.

#### SEC-07 · Medium · Verify (legal)
**Category:** Privacy and consent · **Evidence:** S
**Where:** [privacy/page.tsx:272](app/privacy/page.tsx#L272), [layout.tsx:275](app/layout.tsx#L275)
- **Wrong:** The policy mentions only functional and anonymised cookies that remember a language preference. Google Analytics loads on every page without a consent choice, and I found no language feature.
- **Why it matters:** You target UK users and mention GDPR; consent rules may apply. This is not a legal conclusion.
- **Fix:** Get advice; make the policy match reality and add consent if required. **Risk:** Less analytics data. **External check:** Yes.

---

# 10. Accessibility and responsive design

**Good (tested in the previous phase):** no cut-off text or sideways scrolling on 30 pages at 6 widths; no overlapping text at 8 widths; every keyboard stop visible; menu, video and popup close with Escape; every image has an alt; no unnamed links or buttons. **Screen readers, Safari, Firefox and real devices were not tested.**

#### A11Y-01 · Medium · Confirmed (design)
**Category:** Colour contrast · **Evidence:** D (solid backgrounds only; gradients were not measured)
**Where:** [HomeClient.tsx:197](app/HomeClient.tsx#L197), [HomeClient.tsx:398](app/HomeClient.tsx#L398) and green buttons, small labels
- **Wrong:** "3 SIMPLE STEPS" yellow on cream **1.3:1**; white on WhatsApp green **2:1**; large "Q." markers 1.8:1; many 10 to 12 px labels at 3 to 4:1 (66 items on `/reviews`, 29 on `/setup`, 24 on `/pricing`). Minimum is 4.5:1, or 3:1 for large text.
- **Fix:** Darker shades or darker text. This changes colours, so **you must approve**. **Benefit:** Readable text. **Risk:** Brand appearance. **External check:** axe or Lighthouse.

#### A11Y-02 · Medium · Missing
**Category:** Motion · **Evidence:** S (searched; no reduced-motion handling)
**Where:** all marquees, pulses, [FloatingWhatsApp.tsx:38-47](app/components/FloatingWhatsApp.tsx#L38-L47)
- **Wrong:** Content moves forever with no pause; the chat bubble reappears every 10 seconds.
- **Fix:** Honour `prefers-reduced-motion`; show the bubble once. **Benefit:** Meets WCAG expectations, saves CPU. **Risk:** Low.

#### A11Y-03 · Low · Confirmed
**Category:** Form label · **Evidence:** D
**Where:** [faq/page.tsx:196](app/faq/page.tsx#L196)
- **Wrong:** The search box has only placeholder text. **Fix:** Add an `aria-label`. **Risk:** None.

#### A11Y-04 · Low · Confirmed
**Category:** Markup · **Evidence:** D
**Where:** `pricing-section` twice on `/`, `/pricing`, `/dodo-iptv` ([HomeClient.tsx:438](app/HomeClient.tsx#L438), [dodo-iptv/page.tsx:498](app/dodo-iptv/page.tsx#L498), [PricingSection.tsx:253](app/components/PricingSection.tsx#L253)); repeated flag IDs in [reviews/page.tsx:66](app/reviews/page.tsx#L66); [USFlag.tsx](app/components/USFlag.tsx) is unused
- **Wrong:** Duplicate IDs; headings jump from H2 to H4 on pricing cards, and on a few other places.
- **Fix:** Keep one ID; use correct heading levels with the same styling. **Risk:** Low; test scroll buttons.

#### A11Y-05 · Low · Optional
**Category:** Tap targets and chat window · **Evidence:** D + S
**Where:** [Footer.tsx](app/components/Footer.tsx), [FloatingWhatsApp.tsx:153-158](app/components/FloatingWhatsApp.tsx#L153-L158)
- **Wrong:** Footer and text links are 16 to 20 px tall (spacing likely satisfies the minimum rule, but they are small for thumbs). Closing the chat window does not return focus.
- **Fix:** Add vertical padding; restore focus. **Risk:** Slightly taller footer.

---

# 11. IPTV conversion and user experience

| Element | Assessment |
|---|---|
| Homepage structure | Clear hero with "Buy" and "Free trial", then setup steps, content, pricing, trust, FAQ |
| Plans | 3, 6 and 12 months; 1 to 3 devices; per-month price shown. Clear |
| Order message | Pre-filled with plan, devices, price and currency. **Good** |
| Trial and guarantee | 24 hours and 7 days, consistent across pages |
| Reseller packages | $299, $549, $749 match their per-year figures |
| Devices and setup | Detailed guide with device tabs; video broken (CON-03) |
| Contact | WhatsApp button everywhere; email broken (CR-02); phone placeholder (CR-03) |
| Trust | Weakened by CR-04, CON-01, CON-02, CON-04, CON-07 |

#### UX-01 · Medium · Confirmed (content)
**Category:** Checkout clarity · **Evidence:** S
**Where:** [PricingSection.tsx:236-243](app/components/PricingSection.tsx#L236-L243), [setup/page.tsx:76](app/setup/page.tsx#L76), [PricingSection.tsx:86](app/components/PricingSection.tsx#L86)
- **Wrong:** Buttons say "Order" but open a chat. Pricing does not say what happens next. The setup text promises prices "in USD" while euro is the default. Payment icons on cards include SEPA; the footer does not.
- **Fix:** A short true line near the buttons about the next step and payment methods. **Benefit:** Less hesitation. **Risk:** Text change. **External check:** No.

#### UX-02 · Low · Missing
**Category:** Measurement · **Evidence:** S
**Where:** all WhatsApp buttons
- **Wrong:** No Analytics event records order or trial clicks (no tracking calls found).
- **Fix:** Send one event per click, after consent rules are settled. **Benefit:** You learn what converts. **Risk:** Privacy rules. **External check:** GA4.

#### UX-03 · Low · Optional
**Category:** Navigation · **Evidence:** D
**Where:** [Header.tsx:72-77](app/components/Header.tsx#L72-L77)
- **Wrong:** FAQ, Support and Reviews are only in the footer. **Fix:** Consider a header link (design decision). **Risk:** Crowded menu.

---

# 12. Deployment and infrastructure

## What the live responses show

| Resource | Cache behaviour today | Recommendation |
|---|---|---|
| HTML pages | Edge cache HIT; browser revalidates | Keep. Every deploy refreshes it automatically |
| `/_next/static` CSS, JS, fonts | 1 year, immutable | Correct |
| `/img/*` and `/_next/image` | `max-age=0` | Cache longer (PERF-04) |
| Sitemap, robots | Edge cache HIT; browser revalidates | Keep |
| Preview and development | Not inspected | Check that previews are protected or not indexed |

**Cloudflare:** DNS and CDN are already on Vercel. Putting Cloudflare in front adds a second cache that can serve old pages after a deploy and complicates debugging. I recommend **not** adding it unless Vercel bandwidth cost proves to be a problem.

**Server functions:** none are needed for current pages. Cost drivers are bandwidth, requests (prefetch) and image optimisation.

#### DEP-01 · Medium · Confirmed · Live
**Category:** Redirect · **Evidence:** D
**Where:** Vercel domain settings
- **Wrong:** `www` → root uses **307 (temporary)**. `http://www` needs two hops.
- **Fix:** Set the `www` redirect to permanent (308). **Benefit:** Clear canonical host. **Risk:** Very low. **External check:** Re-test headers.

#### DEP-02 · Medium · Verify
**Category:** Account and runtime · **Evidence:** E
**Where:** Vercel project settings; [package.json](package.json) has no `engines` or `packageManager`
- **Wrong:** Plan, Node.js version and environment variables could not be seen. Vercel's free Hobby plan is meant for non-commercial use (check current terms).
- **Fix:** Confirm the plan, choose a supported Node version, pin it and pnpm in `package.json`, remove unused variables. **Risk:** Version change needs a preview test.

#### DEP-03 · Low · Missing
**Category:** Safety net · **Evidence:** S
**Where:** repository
- **Wrong:** No automated tests or build check before deploy; no uptime or error monitoring seen.
- **Fix:** Use Vercel previews for each change; add a small build-and-type check and an uptime monitor. **Risk:** None.

---

# 13. Dependencies and code quality

#### CODE-01 · Medium · Confirmed
**Category:** Unused packages · **Evidence:** D (import search)
**Where:** [package.json](package.json)
- **Wrong:** No code or configuration imports these **16**:
  - Runtime (12): `@google/genai`, `@hookform/resolvers`, `@next/bundle-analyzer`, `@vnedyalk0v/react19-simple-maps`, `class-variance-authority`, `d3-geo`, `motion`, `react-countup`, `react-simple-maps`, `react-svg-worldmap`, `swr`, `topojson-client`
  - Development (4): `firebase-tools`, `tw-animate-css`, `@tailwindcss/typography`, `@types/react-simple-maps`
  - `clsx` and `tailwind-merge` are used only by an unused file.
- **Why it matters:** Slower installs and most audit warnings. They do not enlarge pages.
- **Fix:** Remove in one batch, then build and compare pages; delete matching lines in [pnpm-workspace.yaml](pnpm-workspace.yaml). **Risk:** Low. **External check:** Preview build.

#### CODE-02 · Low · Confirmed
**Category:** Dead code · **Evidence:** D
**Where:** [lib/channels.ts](lib/channels.ts), [lib/epg.ts](lib/epg.ts), [lib/utils.ts](lib/utils.ts), [hooks/use-mobile.ts](hooks/use-mobile.ts), [USFlag.tsx](app/components/USFlag.tsx); five unused schema functions in [seo.ts:232-377](lib/seo.ts#L232-L377) (`generateOrganizationSchema`, `generateProductSchema`, `generateLocalBusinessSchema`, `generateFAQSchema`, `generateBreadcrumbSchema`); 4 unused images
- **Fix:** Delete. **Benefit:** Less confusion. **Risk:** Low; the type check catches mistakes.

#### CODE-03 · Medium · Confirmed
**Category:** Repeated data · **Evidence:** D + S
**Where:** prices in [PricingSection.tsx:33-44](app/components/PricingSection.tsx#L33-L44), two layout files, the sidebar and articles; counts across more than 15 files; similar sections in the homepage and `/dodo-iptv`
- **Wrong:** One fact lives in many places. This caused CON-01 and CON-02.
- **Fix:** One constants file for prices and counts, read everywhere. **Risk:** Medium; compare page text before and after.

#### CODE-04 · Low · Confirmed
**Category:** Maintainability · **Evidence:** D
**Where:** `any` types (15 places), very large files, inline style block inside blog data, repeated page "clamp" helpers; leftovers: package name `ai-studio-applet`, [metadata.json](metadata.json) names another project ("MariniosIPTV Dashboard"), [.env.example](.env.example), [.eslintrc.json](.eslintrc.json) duplicates [eslint.config.mjs](eslint.config.mjs)
- **Fix:** Tidy when touching each file. **Risk:** Low. The title shortening helper can also cut titles mid-sentence without warning.

**Outdated versions:** safe minor updates exist (React 19.3, Tailwind 4.3, postcss, tailwind-merge). Major updates (framer-motion 14, eslint 10, Next 16) need separate testing. Nothing was updated.

---

# 14. Missing implementations

| Missing | Finding |
|---|---|
| Email (MX), SPF, DMARC | CR-02, SEC-06 |
| Security headers beyond HSTS | SEC-03 |
| Consent choice (if required) | SEC-07 |
| Reduced-motion support | A11Y-02 |
| Image cache rules | PERF-04 |
| Error pages | NEXT-03 |
| Conversion events | UX-02 |
| Verifiable business and author information | CON-04, section 6 |
| Internal link to `/dodo-iptv` | SEO-01 |
| Wide social share image | SEO-10 |
| Tests, build check, monitoring | DEP-03 |

---

# 15. External verification requirements

## What I verified, inferred and could not check

| Verified directly | Inferred from source | Needs external service | Needs production or real devices |
|---|---|---|---|
| 30 local pages: tags, headings, links, files, markup; live headers, redirects, 20 URLs, sitemap; DNS; order-link redirect; video availability; dependency audit; type check and lint; lab speed and tap timing | `window.open` risk, data in order link, error handling, consent wording, client/server split | Search Console, indexing, field Core Web Vitals, rich results, Vercel settings, rights and legal matters | Local changes on Vercel, Safari, Firefox, phones, screen readers, WhatsApp delivery, Analytics |

I have **no access to Search Console or Google's index**. I did **not** run Lighthouse, PageSpeed Insights, the Rich Results Test or the Schema Validator.

## Checklist for you

| Tool | What to check |
|---|---|
| Search Console | Indexing report, manual actions, URL Inspection for `/`, `/blog`, `/faq`, `/dodo-iptv`; resubmit sitemap after deploy |
| PageSpeed Insights / Lighthouse | `/`, `/pricing`, `/setup`, one blog post, on mobile |
| Core Web Vitals report | LCP, INP, CLS from real users (needs enough traffic) |
| Rich Results Test and Schema Validator | Home, pricing, reviews, one blog post |
| Real phones | Menu, pricing buttons, support form, tables, video |
| Vercel | Plan, Node version, usage, domain redirect, preview protection |
| securityheaders.com | After adding headers |
| Email test | All four addresses |

---

# 16. Recommended action plan

Full steps are in [WEBSITE-OPTIMIZATION-ROADMAP.md](WEBSITE-OPTIMIZATION-ROADMAP.md).

## Group A: must fix

| ID | Short name |
|---|---|
| CR-01 | Deploy finished fixes |
| CR-02, SEC-06 | Email and domain protection |
| CR-03 | Placeholder phone |
| CR-04, CON-04 | Reviews and testimonials |
| CR-05 | Rights and legal wording |
| PERF-01 | Slow menu |
| SEC-01 | Order link ownership |
| CON-01, CON-02 | Conflicting numbers and discounts |
| CON-03 | Broken video |
| NEXT-01 | Next.js support deadline |
| DEP-02 | Vercel plan and Node version |

## Group B: important improvements

SEO-01, SEO-02, SEO-03, SEO-04, SEO-05, IDX-01, CON-05, CON-06, CON-07, PERF-02, PERF-03, PERF-04, PERF-05, SEC-02, SEC-03, SEC-05, SEC-07, A11Y-01, A11Y-02, UX-01, DEP-01, NEXT-02, CODE-01, CODE-03

## Group C: optional or small

SEO-06 to SEO-11, IDX-02, IDX-03, CON-08, CON-09, PERF-06, PERF-07, PERF-08, NEXT-03 to NEXT-06, SEC-04, A11Y-03, A11Y-04, A11Y-05, UX-02, UX-03, DEP-03, CODE-02, CODE-04

**Not recommended:** a redesign, a CDN in front of Vercel, new libraries, more keyword text, more schema types, or moving to server rendering. None solves a problem found here.
