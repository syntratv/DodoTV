# DODO IPTV: Performance Optimization Report

**Date:** 28 November 2026
**Status:** Implemented and tested on this computer. **Not committed, not pushed, not deployed.** Waiting for your approval.

> **Restart your development server** (`pnpm run dev`). It was running while packages and settings changed.

---

## 1. Summary

| What you care about | Before | After |
|---|---|---|
| Homepage menu opening (slowed-down phone) | 299 ms | **36 ms** (your original code: 36 ms) |
| Idle homepage: processor busy per 5 seconds | 3.67 s | **0.33 s** (91% less) |
| Repeat visit to Pricing: data downloaded | 266 KB | **60 KB** |
| Repeat visit to Home: network requests | 93 | **20** |
| Blog list blocking time (15 loads) | 269 ms | **180 ms** (original: 216 ms) |
| JavaScript on animated pages (First Load) | 156 to 177 kB | **145 to 166 kB** |
| Packages installed | 1,043 | **449** |
| Known security advisories (production) | 64 | **10** (0 critical) |

**Unchanged and verified:** SEO output, visible text, appearance, prices, and every order and contact link.

**Honest limit:** first-load times (when content appears) improved only a little. Most differences there are within test noise, except Setup. The large gains are in responsiveness, processor use, repeat visits and bandwidth.

## The 10 most important improvements

1. Fixed the slow mobile menu (299 → 36 ms).
2. Moving rows now run as CSS animations: idle processor work down 91% on Home and about 91% on `/dodo-iptv`.
3. Footer links to channel and legal pages no longer download those pages in advance.
4. Footer markup is no longer copied into every page's data.
5. Images are cached by browsers for a week.
6. Fixed the slow video popup (157 → 74 ms).
7. Lighter animation build: 10 to 11 kB less JavaScript on the six animated pages.
8. Blog list stops loading three off-screen images early.
9. Dimmed background images are about 28 to 37% smaller; one unused font file and two unused connections removed.
10. Removed 16 unused packages, and unknown blog or channel addresses no longer need server work.

---

## 2. How testing was done

| Item | Condition |
|---|---|
| "Before" | The code exactly as it was when this task started |
| "After" | The current code |
| "Original" | Your last Git commit, built with the same Next.js version |
| Builds | Production builds from copies of the project, with `output: 'standalone'` removed (it fails on Windows) |
| Browser | Chrome, headless, 412 px phone view |
| Load tests | 4× slower processor, 150 ms delay, 1.6 Mbps, font preload emulated, analytics and Unsplash blocked, builds alternated, middle value of 7 runs (15 for blog pages) |
| Tap tests | 4× slower processor, 18 taps per case, alternated |
| Idle tests | 4× slower processor, 5-second windows, 3 rounds |

All numbers are **laboratory measurements**. None is real-user (field) data.

---

## 3. Baseline at the start

| Measure | Value |
|---|---|
| Build | Passed, 32 pre-built routes, shared First Load JS 102 kB |
| First Load JS | Home 177, Setup 171, Pricing 170, `/dodo-iptv` 162, Support 157, Reseller 156 kB; other pages 106 to 116 kB |
| CSS | 126.7 KB raw, 18.1 KB compressed, 2 files |
| Fonts | 5 Latin files preloaded (39 KB) |
| Images in `public/` | About 21 MB; 39 used files over 150 KB |
| Time to first byte | About 147 ms in the lab. This is mostly the simulated delay, so it says nothing about Vercel |
| Layout shift (CLS) | 0 |
| INP | Cannot be measured in a lab as a field value; tap delays are in section 6 |

---

## 4. Problems found, causes and fixes

| # | Problem | Root cause | Fix | Files |
|---|---|---|---|---|
| P1 | Menu opened slowly | My earlier accessibility change set `inert` on the page. Chrome then restyles every element (about 3,000 on Home) | Keyboard focus is kept inside the menu on each Tab press; `aria-hidden` hides the page from screen readers | [Header.tsx](app/components/Header.tsx) |
| P2 | Video and support popups used the same method | Same | Same approach, plus a guard that returns focus if it leaves the popup | [useDialog.ts](app/components/useDialog.ts) |
| P3 | Processor busy while idle | Six moving rows were updated by JavaScript on every frame | Same movement as a CSS animation, run off the main thread | [MovieSlider.tsx](app/components/MovieSlider.tsx), [PartnerSlider.tsx](app/components/PartnerSlider.tsx), [TargetCountries.tsx](app/components/TargetCountries.tsx), [marquee.ts](app/components/marquee.ts), [globals.css](app/globals.css) |
| P4 | Each background page download grew by 2 to 3 KB | **Not CSS.** My earlier change made the footer a server component, so its markup was copied into every page's data | Footer runs in the browser again and receives only channel names; the large channel list stays on the server | [Footer.tsx](app/components/Footer.tsx), [layout.tsx](app/layout.tsx) |
| P5 | 20 to 27 pages downloaded in advance per page read | Footer links preload their pages | Preload off for 8 channel and 4 legal links. Links are unchanged | [Footer.tsx](app/components/Footer.tsx) |
| P6 | Blog list loaded off-screen images early | First three grid cards were marked high priority | They now load when needed | [blog/page.tsx](app/blog/page.tsx) |
| P7 | Images re-checked on every visit | No cache rules | One week browser cache for `/img/` and resized images | [next.config.ts](next.config.ts) |
| P8 | More animation code than needed | The full `motion` component includes drag and layout features | `m` with `domAnimation` | [AnimatedSection.tsx](app/components/AnimatedSection.tsx), [PricingSection.tsx](app/components/PricingSection.tsx), [setup/page.tsx](app/setup/page.tsx) |
| P9 | Unused font weight and connections | Weight 300 was never used; fonts do not come from Google's servers | Removed | [layout.tsx](app/layout.tsx) |
| P10 | Dimmed backgrounds heavier than needed | Quality raised to 85 on images shown at 20% brightness | Default quality 75 | [HomeClient.tsx](app/HomeClient.tsx), [dodo-iptv](app/dodo-iptv/page.tsx), [pricing](app/pricing/page.tsx), [setup](app/setup/page.tsx) |
| P11 | Unknown addresses rendered on the server | Dynamic routes accepted any slug | `dynamicParams = false` | [blog/[slug]](app/blog/[slug]/page.tsx), [channels/[slug]](app/channels/[slug]/page.tsx) |
| P12 | 16 unused packages | Leftovers | Removed; no remaining package changed version | [package.json](package.json), [pnpm-lock.yaml](pnpm-lock.yaml), [pnpm-workspace.yaml](pnpm-workspace.yaml) |

**Trade-offs you should know**

- **Footer (P4):** pages without animations load about 2.7 KB more JavaScript once (then cached). In return every page's HTML is about 1.8 KB smaller and every advance download about 2.5 KB smaller.
- **Preload off (P5):** channel and legal pages may open slightly slower when clicked. I did not time this.
- **Image cache (P7):** if you replace an image, **give it a new file name**, or returning visitors may see the old one for up to a week, plus one more visit while it refreshes in the background.

### Every changed file in this task (22)

`app/`: HomeClient.tsx, layout.tsx, globals.css, blog/page.tsx, blog/[slug]/page.tsx, channels/[slug]/page.tsx, dodo-iptv/page.tsx, pricing/page.tsx, setup/page.tsx
`app/components/`: AnimatedSection, Footer, Header, MovieSlider, PartnerSlider, PricingSection, TargetCountries, useDialog, **marquee.ts (new)**
Root: next.config.ts, package.json, pnpm-lock.yaml, pnpm-workspace.yaml

Images in `public/` were not touched.

---

## 5. Build, JavaScript and CSS

| Route (First Load JS) | Before | After |
|---|---|---|
| / | 177 kB | **166 kB** |
| /pricing | 170 | **160** |
| /setup | 171 | **160** |
| /dodo-iptv | 162 | **151** |
| /reseller | 156 | **145** |
| /support | 157 | **146** |
| /faq, /blog, blog post, /about, legal | 106 to 119 | unchanged |
| Channel pages | 110 | 111 |
| Shared by all | 102 | 103 |

| Compressed size, average of 23 pages | Before | After |
|---|---|---|
| HTML | 29.6 KB | **27.8 KB** |
| JavaScript referenced by the page | 142.9 | 142.7 (animated pages −8.4, others +2.7) |
| CSS | 18.1 | 18.1 (raw: 770 bytes smaller) |
| One advance page download | 13.0 | **10.4** |

**Build results:** both builds passed (110 s before, 121 s after, single runs, no real difference). Type check passed. Lint: 30 problems before and after, none new.

---

## 6. Mobile menu and tap results

| Action (median delay to next frame) | Original | Before | After |
|---|---|---|---|
| Home: open menu | 36 | 299 | **36** |
| Home: close menu | 50 | 296 | **52** |
| About: open menu | 30 | 42 | **24** |
| Blog: open menu | 24 | 65 | **23** |
| Setup: open video | 53 | 157 | **74** |
| Home: change currency | 55 | 54 | 49 |
| FAQ: open question | 24 | 31 | 27 |

All values in milliseconds. "Original" comes from a separate run earlier the same day under the same settings.

**Root cause:** `inert` on the page areas was the slow step (switching it off alone brought the time to 34 ms in an earlier test). The most likely reason is that the browser applies it to every element inside, so it recalculates the whole page before drawing the menu.

**Keyboard behaviour (tested at 390 and 768 px):** focus stays in the header and menu with Tab and Shift+Tab, every control is reachable, Escape closes and returns focus to the button, the page is hidden from screen readers while open, widening to desktop closes it, links navigate. Screen readers themselves were not tested.

---

## 7. Page loading

| Page | Build | Content visible, FCP (ms) | Largest content, LCP (ms) | Blocking time (ms) | Weight (KB) |
|---|---|---|---|---|---|
| / | original | 2260 | 4112 | 893 | 1402 |
| | before | 2224 | 3064 | 599 | 577 |
| | **after** | 2196 | 2988 | **323** | 543 |
| /pricing | before | 1720 | 2684 | 179 | 503 |
| | **after** | 1696 | 2612 | 139 | 465 |
| /setup | before | 1392 | 2852 | 393 | 494 |
| | **after** | 1380 | **2336** | 219 | 458 |
| /about | before | 1200 | 1200 | 191 | 467 |
| | **after** | 1108 | 1108 | 198 | 438 |
| /blog (15 runs) | original | 1528 | 1528 | 216 | 736 |
| | before | 1080 | 1080 | 269 | 593 |
| | **after** | 1068 | 1068 | **180** | 538 |
| Blog post (15 runs) | before | 1836 | 1868 | 253 | 793 |
| | **after** | 1760 | 1768 | 197 | 765 |

- Ranges between runs **overlap** for most timings. Treat small differences as noise.
- Layout shift was 0 in every run.
- Home (2.99 s) and Pricing (2.61 s) are still above the 2.5 s "good" line in this slow-phone test. Their largest element is text.

### Idle processor work (seconds busy per 5 seconds)

| Page and position | Before | After |
|---|---|---|
| Home, top | 3.67 | **0.33** |
| Home, at sliders | 3.62 | **0.30** |
| Home, at footer | 2.83 | **0.12** |
| /dodo-iptv, top | 2.16 | **0.19** |
| /dodo-iptv, at sliders | 2.66 | **0.25** |
| /dodo-iptv, at footer | 2.07 | **0.11** |
| /about (no sliders) | 0.07 | 0.08 |

The test browser draws without a graphics card, so real phones will show different absolute numbers.

### A full visit, and the return visit about one minute later

| Page | Visit | Requests before → after | Data before → after (KB) | Advance downloads before → after |
|---|---|---|---|---|
| / | first | 131 → 120 | 1603 → 1390 | 23 → 11 |
| / | return | 93 → **20** | 359 → **133** | 23 → 11 |
| /blog | first | 75 → 62 | 1058 → 826 | 27 → 15 |
| /blog | return | 43 → **18** | 430 → **206** | 27 → 15 |
| /pricing | first | 62 → 49 | 772 → 544 | 20 → 8 |
| /pricing | return | 30 → **11** | 266 → **60** | 20 → 8 |
| /about | first | 60 → 47 | 716 → 500 | 20 → 8 |
| /about | return | 29 → **11** | 263 → **56** | 20 → 8 |

"Full visit" means scrolling to the bottom. Measured on a local server; Vercel numbers will differ.

---

## 8. Blog performance

- **Earlier "slowdown":** with 15 runs, Before was 269 ms and Original 216 ms, with widely overlapping results. After the changes it is 180 ms.
- **Where the time goes:** on the slowed processor, about 0.5 s of roughly 1.7 s of work is page layout, and about 0.4 s is script (framework and shared header, footer and chat). The list itself has no browser-side code, data requests, search or paging logic.
- **Real waste found:** three off-screen images loaded early (fixed) and 27 advance downloads (now 15).
- A single profile suggested layout got slower. Twelve repeated runs showed it did not (500 ms after, 569 before).
- I cannot prove which change caused the blocking-time improvement.
- The category buttons and page numbers on the blog list do nothing. This was already true, and I left it.

---

## 9. Images

| Background (resized copy) | Before | After |
|---|---|---|
| Home / dodo, phone width | 24.4 KB | 15.4 KB |
| Home / dodo, desktop | 102.6 | 67.9 |
| Setup, phone / desktop | 35.0 / 84.3 | 23.3 / 57.8 |
| Pricing, phone / desktop | 46.3 / 125.5 | 31.9 / 90.1 |

Blog list: image preloads 5 → 2.

**Checked and not changed**

| Item | Reason |
|---|---|
| 39 large source files (movie poster 1.5 MB, banner logo 1.1 MB) | Visitors already receive small copies (that poster arrives as 9 KB). Resizing brand and poster files needs your approval and brings little visitor benefit |
| 4 unused images | You asked not to remove images |
| AVIF format | Smaller files, but extra transformations to pay for; not measured |
| Background priority | **Tested and rejected:** results were mixed (Home and dodo slightly faster, Pricing and Setup first paint slower) and the picture appeared 0.5 to 1 s later |
| Hero background as largest content | It is never the largest content element, on phone or desktop tests |

---

## 10. Fonts and third parties

- Fonts: 5 files (39 KB) → 4 (31 KB). Typography is unchanged. The design asks for weight 900, which was never loaded; adding it would change the look, so I did not.
- **Google Analytics:** not changed and **blocked in all tests**, so its cost is not measured. Loading it later is possible but can lose very short visits. That is your decision.
- **Unsplash** testimonial photos: still loaded from Unsplash.
- **YouTube:** loads only when the video is opened.
- **WhatsApp widget:** not touched, as instructed. It redraws itself every few seconds; this could be improved later without changing the link, if you allow it.

---

## 11. Verification

| Check | Result |
|---|---|
| SEO output on 30 pages: titles, descriptions, canonicals, robots, social tags, headings, links, structured data, visible text | **Identical** |
| robots.txt and sitemap | Identical |
| Order and contact destinations: 89 links and 116 click actions on 30 pages, including every currency, device and plan choice, trial, chat and support form | **Identical.** `lib/` unchanged; no changed line mentions ordering, contacts or prices. Nothing was actually opened or sent |
| Page appearance, phone and desktop | Same height on all 60 views; 47 pixel-identical in full-page capture. Six desktop channel pages showed capture glitches and were **identical** when compared screen by screen. The other differences are tiny (at most 0.06% of pixels), mostly from the lower image quality |
| Slider speed, direction and size | Same on all rows |
| Slider images | All visible images loaded over 30 s |
| Fade-in content, price switching, setup step animations | Same behaviour |
| Behaviour checks | 85 of 88 passed |

**The 3 checks that failed:** with the video popup open, Tab sometimes moves from the embedded player to the browser itself (not to your page). The previous version does exactly the same. Focus never reached the page behind in either version. The test used a stand-in or blocked player, not real YouTube.

---

## 12. Caching and cost

| Resource | Setting | Advice |
|---|---|---|
| HTML pages | Pre-built; Vercel edge keeps them until the next deploy; browser re-checks | Keep |
| JavaScript, CSS, fonts | One year, unchanging names | Keep |
| `/img/` files | **New:** 1 week, then background refresh for up to 30 days | Rename changed files |
| Resized images | **New:** 1 week | Check headers on a Vercel preview |
| Sitemap, robots.txt | Unchanged | Keep |
| Unknown blog/channel addresses | **New:** fixed "not found" | Check Vercel function usage |

**A four-hour HTML cache: not implemented, not recommended.** Vercel already serves your HTML from its edge and refreshes it instantly on deploy. A four-hour browser or Cloudflare cache would show old prices or text for up to four hours and could leave old pages pointing at files from a previous release.

**Cloudflare:** your DNS and delivery are on Vercel. Adding Cloudflare in front creates a second cache to clear. Not recommended without a proven cost problem.

**Expected cost effects (not measured on Vercel):** fewer requests, less data, fewer repeated image transformations, less server work for bad addresses, and smaller installs.

---

## 13. Remaining issues

| Priority | Item |
|---|---|
| High | Nothing is deployed; the live site does not have any of this |
| High | Next.js 15 security releases end on 31 January 2027 |
| Medium | Seven large pages still run entirely in the browser. Converting them is a larger refactor; this is the main remaining JavaScript and blocking-time opportunity (not measured) |
| Medium | Animated pages still load more JavaScript than text pages; replacing the animation library with CSS is possible but needs careful visual testing |
| Medium | Decide how Google Analytics should load |
| Low | Large source images; unused images; WhatsApp widget redraws; 10 remaining security advisories; 30 old lint problems |
| Low | No reduced-motion option (adding it would change animations for some visitors) |

## 14. Testing limitations

- No real phones, Safari, Firefox or screen readers.
- Not tested on Vercel. No real-user data.
- Lighthouse and PageSpeed Insights were not run.
- Analytics and Unsplash were blocked; YouTube and WhatsApp were not contacted.
- The project's own `pnpm build` was not run this time, because your development server was using the build folder. It is known to fail on Windows at the last step; clean copies of the code built successfully.
- Your development server ran during tests. Builds were alternated to reduce the effect, but timing noise remains.

## 15. Before publishing

1. Restart `pnpm run dev` and look through the site.
2. Commit **all** changed and new files, including [marquee.ts](app/components/marquee.ts) and the five new files from earlier work.
3. Deploy a Vercel **preview**.
4. On a real iPhone and Android phone, check the menu, moving rows, pricing buttons and video.
5. Check image cache headers on the preview, then publish.
