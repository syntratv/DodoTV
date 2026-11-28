# DODO IPTV: Optimization Roadmap

**Date:** 28 November 2026 · **Status:** Plan only. Nothing here has been implemented. Waiting for your approval.

Finding IDs refer to [FULL-WEBSITE-AUDIT.md](FULL-WEBSITE-AUDIT.md).

## Rules for every batch

1. One batch at a time, on its own Git branch.
2. Text, prices, brand, colours and logos change **only** with your written answer.
3. After each code batch run: type check, lint (no new problems), build, and an address check (17 sitemap pages answer 200, noindex pages stay noindex, unknown pages answer 404).
4. Compare visible page text and layout before and after.
5. Test on a Vercel preview before publishing.
6. Roll back the batch if a check fails.

## Order and timing

| Batch | Name | Who | When |
|---|---|---|---|
| 0 | Business actions | You | Start now |
| 1 | Menu fix and release | Code + you | First |
| 2 | Accurate facts | Your answers, then code | Soon |
| 3 | Structured data cleanup | Code | After batch 2 |
| 4 | Speed and hosting cost | Code | After batch 1 |
| 5 | Security and privacy | Code + you | After batch 1 |
| 6 | Dependencies and dead code | Code | Before batch 7 |
| 7 | Next.js 16 | Code | **Finish before 31 January 2027** |
| 8 | Accessibility and motion | Your approval, then code | Any time after 1 |
| 9 | SEO structure | Your decision, then code | After Search Console data |
| 10 | Optional refactoring | Code | Later |

---

## Batch 0: Business actions (no code)

| Task | Priority | Related files / place | What to do | Depends on | Risk | How to test | Expected result |
|---|---|---|---|---|---|---|---|
| T0.1 (CR-02, SEC-06) | Critical | Vercel DNS | Set up mailboxes or forwarding; add MX, SPF, DKIM, DMARC | Email provider | Low; do not touch web records | Send and receive on all 4 addresses | Email works and is protected |
| T0.2 (SEC-01) | Critical | `support-tv.online` registrar | Confirm domain and number are yours; auto-renew; two-factor login | None | None | Press an order button and see your own chat | Sales channel secured |
| T0.3 (CR-04, CON-04) | Critical | Your records | Decide which reviews, totals, testimonials and photos are real and permitted | None | None | Evidence for each | Clear keep or remove list |
| T0.4 (CR-05) | Critical | Lawyer, agreements | Confirm rights for content, posters, logos and legal wording | None | May require changes | Written advice | Known legal position |
| T0.5 (DEP-02) | High | Vercel settings | Check plan, Node version, environment variables, preview protection | None | Plan change costs money | Settings screenshot | Compliant, supported setup |
| T0.6 (DEP-01) | Medium | Vercel Domains | Make `www` redirect permanent | None | Very low | `www` answers 308 | Clear main host |

---

## Batch 1: Menu fix and release

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T1.1 (PERF-01) | High, do first | [Header.tsx](app/components/Header.tsx), [useDialog.ts](app/components/useDialog.ts) | Replace page-wide `inert` with a Tab focus loop, or apply it after paint; time the two dialogs too | None | Low | Time 18 taps at 4× slower CPU; Tab, Shift+Tab, Escape; no focus behind menu | Home menu well under 200 ms (old code: 43 ms) with same keyboard behaviour |
| T1.2 (CR-01) | Critical | All 31 modified and 5 new files | Commit to a branch, **including the 5 new files**; keep these two report files out if the repository is public | T1.1; your permission to commit | Medium | Vercel preview builds | Safe copy and preview |
| T1.3 | Critical | Preview | Test on iPhone Safari and Android: menu, pricing buttons, form, tables, video | T1.2 | None | Manual checklist | Real-device confidence |
| T1.4 (CR-01) | Critical | Production | Publish; check sitemap, canonicals, noindex live; resubmit sitemap; inspect `/`, `/blog`, `/faq` | T1.3 | Medium; keep previous deployment for rollback | Repeat live header and URL checks | Live site matches Local; `/channels` leaves the sitemap |

---

## Batch 2: Accurate facts (needs your answers)

**Please prepare:** real phone (or none), social profiles, true channel and movie counts, true discount, default currency, working video link, which claims you can prove.

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T2.1 (CR-03) | Critical | [seo.ts](lib/seo.ts), layouts, [support](app/support/page.tsx) | Real number, or remove it | Your answer | Very low | Search build for `555 000` | No placeholder |
| T2.2 (CR-04) | Critical | [reviews.ts](lib/reviews.ts), [reviews](app/reviews/page.tsx), [dodo-iptv](app/dodo-iptv/layout.tsx) | Keep only provable reviews and markup | T0.3 | Visible change | Rich Results Test | Markup matches real, visible data |
| T2.3 (CON-04) | High | [HomeClient.tsx](app/HomeClient.tsx), [FloatingWhatsApp.tsx](app/components/FloatingWhatsApp.tsx), [blog.ts](lib/blog.ts) | Real permitted photos and author, or remove | T0.3 | Visual change | Screenshots | Honest trust elements |
| T2.4 (CON-01, CODE-03) | High | New constants in `lib/`, all files with counts | One source for counts | Your figures | Medium, many files | Search for old numbers; compare page text | One figure everywhere |
| T2.5 (CON-02, SEO-03) | High | [PricingSection.tsx](app/components/PricingSection.tsx), [sidebar](app/components/ArticleScrollSidebar.tsx), price layouts | One discount; agreed default currency; markup reads the same price table | Your answer | Medium: pricing | Check all 18 price combinations and WhatsApp messages | Visible and marked-up prices agree |
| T2.6 (CON-03) | High | [setup](app/setup/page.tsx) | New video ID, or hide the button | Your video | Low | Play on phone | Working help |
| T2.7 (CON-05, UX-01) | Medium | [support](app/support/page.tsx), [PricingSection.tsx](app/components/PricingSection.tsx) | Accurate "press Send" message and next-step line | Your wording approval | Low | Submit form on phone | Clear expectations |
| T2.8 (CON-06) | Medium | [PartnerSlider.tsx](app/components/PartnerSlider.tsx) | Descriptions that match logos; repeated copy empty alt | T0.4 decides which logos stay | Low | Inspect alt list | Accurate descriptions |
| T2.9 (CON-07, CR-05) | Medium | Claim locations, legal pages | Apply proven claims and legal advice | T0.4 | Content change | Review diff line by line | Defensible statements |

---

## Batch 3: Structured data cleanup

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T3.1 (SEO-02) | Medium | pricing, setup, dodo-iptv, reseller layouts; support; refund policy | Remove mismatched FAQ blocks or generate from visible data | Batch 2 | Low | Script compares markup with page text | 100% match or no block |
| T3.2 (SEO-04) | Medium | [layout.tsx](app/layout.tsx) and page layouts | One Organization and WebSite; reference by `@id` | None | Low | Schema Validator | No duplicate entities |
| T3.3 (SEO-05) | Medium | [seo.ts](lib/seo.ts) | Real profiles or none | Your links | None | Open links | Correct `sameAs` |
| T3.4 (SEO-07) | Low | price layouts, setup layout, blog page | Fixed true dates; remove HowTo and `speakable`; calendar reminder for price expiry | T2.5 | Low | Rich Results Test | Truthful, smaller markup |

---

## Batch 4: Speed and hosting cost

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T4.1 (PERF-03) | Medium | [Footer.tsx](app/components/Footer.tsx) | `prefetch={false}` on channel and legal links | Batch 1 | Low | Count `_rsc` requests | About 12 fewer requests per page read |
| T4.2 (PERF-04) | Medium | [next.config.ts](next.config.ts) | Cache headers for `/img/`; higher `minimumCacheTTL` | Rename-on-change habit | Low | Check headers on preview | Repeat visits reuse images |
| T4.3 (PERF-05) | Medium | [public/img/](public/img/) | Resize and recompress large files under new names; delete 4 unused | T2.8, T0.4 | Visual quality | Side-by-side screenshots | Large size reduction from about 15 MB |
| T4.4 (PERF-07) | Low | [layout.tsx](app/layout.tsx) | Remove 2 preconnects and weight 300 | None | Very low | Screenshots; network list | Fewer early downloads |
| T4.5 (IDX-02) | Low | blog and channel route files | `dynamicParams = false` | None | Low | Unknown slug returns 404 | No on-demand work |
| T4.6 (PERF-02) | Medium | Slider components | Pause off-screen rows; CSS transforms; reduced motion | T8.2 shares code | Medium, visual | Repeat idle CPU test (today 3.7 s per 5 s) | Clearly lower idle work |

---

## Batch 5: Security and privacy

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T5.1 (SEC-03) | Medium | [next.config.ts](next.config.ts) | `nosniff`, Referrer-Policy, frame protection, Permissions-Policy | None | Low | Headers; video and analytics still work | Basic protection |
| T5.2 (SEC-03) | Low | same | CSP in report-only, tighten later | T5.1 | Medium if enforced | Browser console reports | Safe path to CSP |
| T5.3 (SEC-04) | Low | pricing, chat, support | `noopener,noreferrer` | None | Very low | Buttons open WhatsApp | No opener access |
| T5.4 (SEC-02) | Medium | [seo.ts](lib/seo.ts) | Direct `wa.me` link if you agree | T0.2 | Loses redirect features | Test every button | No data via extra domain |
| T5.5 (SEC-07, UX-02) | Medium | privacy page, [layout.tsx](app/layout.tsx) | Policy matches reality; consent if advised; then click events | Legal advice | Less analytics data | Check requests before and after consent | Honest tracking and conversion data |

---

## Batch 6: Dependencies and dead code

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T6.1 (CODE-01, SEC-05) | Medium | [package.json](package.json), lockfile, workspace file, [next.config.ts](next.config.ts) | Remove 16 unused packages and `transpilePackages` | Batch 1 | Low | Clean install, build, page text comparison, audit | Far fewer warnings, faster installs |
| T6.2 (CODE-02) | Low | 5 files, 5 functions | Delete; then remove `clsx` and `tailwind-merge` | T6.1 | Low | Type check and build | No dead code |
| T6.3 (SEC-05) | Medium | [package.json](package.json) | Safe minor updates | T6.1 | Low to medium | Full checks | Remaining advisories reduced |
| T6.4 (CODE-04, NEXT-06) | Low | config leftovers | Tidy names and files; rename progress bar | T6.1 | Low | Build | Clean project |

---

## Batch 7: Next.js 16 (deadline 31 January 2027)

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T7.1 (NEXT-01, DEP-02) | High | [package.json](package.json) | Pin Node and pnpm; read the official upgrade guide | T0.5, batch 6 | Low | Preview builds | Known starting point |
| T7.2 (NEXT-01) | High | package, config, any affected code | Upgrade on a separate branch | T7.1 | Medium to high | All routes, metadata comparison, behaviour tests, speed test, preview, phones | Supported version with no regressions |

---

## Batch 8: Accessibility and motion

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T8.1 (A11Y-01) | Medium | Listed components | Show you colour options first; apply approved ones | Your approval | Brand look | Contrast check | Required contrast met |
| T8.2 (A11Y-02) | Medium | sliders, chat button | Reduced-motion support; bubble once | None | Low | Turn on reduced motion | Motion stops on request |
| T8.3 (A11Y-03, A11Y-04) | Low | FAQ, pricing, reviews | Label, unique IDs, heading levels | None | Low | Re-run page checks; scroll buttons | No duplicates or unlabelled fields |
| T8.4 (A11Y-05) | Low | footer, chat | Padding and focus return | None | Low | Phone and keyboard | Easier to use |
| T8.5 (IDX-01) | Medium | [AnimatedSection.tsx](app/components/AnimatedSection.tsx) | Content visible without JavaScript, same animation | Batch 1 | Medium | Load with JavaScript off; compare speed | No blank areas |

---

## Batch 9: SEO structure

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T9.1 (SEO-01) | High | [app/dodo-iptv/](app/dodo-iptv/), home, config | Differentiate and link, **or** permanent redirect | Search Console data; your decision | Ranking change | Check links or redirect; watch Search Console | One clear brand page |
| T9.2 (SEO-06, SEO-08, SEO-09) | Low | metadata files, sitemap | Remove hreflang, keywords, ignored sitemap fields; true dates only | None | Very low | Crawl comparison | Cleaner signals |
| T9.3 (SEO-10) | Low | new image, metadata | 1200×630 share image from existing art | Your approval | Low | Preview tools | Better link previews |
| T9.4 (SEO-11, IDX-03, CON-08) | Low | metadata, 404, blog | Shorter titles, 404 metadata, remove notes | Wording approval for titles | Low | Crawl | Tidy pages |
| T9.5 (CON-09, UX-03, section 6) | Low | pages, header | One purpose per page; add true business and payment information; optional header link | Your content | Content change | Review | Clearer visitor journey |

---

## Batch 10: Optional refactoring

| Task | Priority | Related files | Required changes | Depends on | Risk | Testing procedure | Expected result |
|---|---|---|---|---|---|---|---|
| T10.1 (NEXT-02) | Low | seven client pages | Move static sections to server components, one page at a time | Batches 1 to 7 | Medium | Text, layout and speed comparison | Less JavaScript |
| T10.2 (PERF-06, PERF-08) | Low | animation and flag code | CSS animations; shared flag graphics | T10.1 | Visual | Screenshots and measurement | Lighter pages, only if measured |
| T10.3 (NEXT-03, NEXT-05, DEP-03) | Low | error pages, lint, build check, monitor | Add error page; fix 30 lint problems; automatic check; uptime monitor | Batch 6 | Low to medium | Lint passes; forced error | Safer releases |
| T10.4 (NEXT-04) | Low | [next.config.ts](next.config.ts) | Remove `standalone` if Vercel only | Your confirmation | Breaks self-hosting | `pnpm build` passes here | Local build works |

---

## What I need from you to start

1. Approval for **Batch 1** (it changes code and later commits and publishes).
2. Answers for Batch 2 when ready.
3. Results of Batch 0, especially email, order link and reviews.
