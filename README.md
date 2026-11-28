# DODO IPTV — Project Audit & Engineering Brief

> **Purpose:** Give Claude (or another coding agent) a reliable, evidence-led understanding of this website before any code is changed. This document is a project brief and set of guardrails, not permission to modify the repository.

## 1. Project identity

- **Website:** DODO IPTV
- **Primary domain in the supplied Search Console exports:** `https://dodoiptv.vip`
- **Project type:** IPTV / digital streaming service website.
- **Known framework context:** Next.js using the App Router (confirm the exact installed version and current architecture from `package.json` and the repository; do not rely on assumptions).
- **Known deployment context from previous project work:** Vercel. Confirm the current deployment configuration and domain settings in the repository and deployment dashboard if access is available.
- **Primary goal:** Improve technical reliability, performance, crawlability, indexation quality, user experience, and long-term organic search visibility without damaging working pages, brand identity, or existing rankings.

The repository itself is the source of truth for current implementation. This brief includes prior project decisions and supplied Search Console evidence, but Claude must verify every relevant detail against the actual files and live behavior.

## 2. Important indexing policy — must be preserved

The following is an explicit project requirement:

1. **Legal pages must be `noindex` and must not appear in the XML sitemap.**
   - Identify legal routes from the actual project (for example, privacy, terms, refund, disclaimer, or other legal/policy pages).
   - Do not assume that every informational or trust page is a legal page. Confirm the route and purpose before classifying it.
2. **All channel pages must be `noindex` and must not appear in the XML sitemap.**
   - This includes the channels landing page and every channel category/detail route generated statically or dynamically.
   - Verify that the rule covers direct URLs, dynamic routes, metadata generation, and any alternate route forms.
3. **A page that is intentionally `noindex` should not be included in the sitemap.**
4. Do not use `robots.txt` to block crawling of a page that needs to be crawled to see its `noindex` directive. Keep crawl access and indexation directives conceptually separate.
5. Do not remove internal links to noindex pages automatically. Review whether they are useful for visitors and whether they create unwanted crawl paths before recommending a change.
6. Do not apply `noindex` to the homepage, important commercial/service pages, useful support content, or quality blog articles unless the owner explicitly approves the specific URL.
7. Do not confuse `noindex` with canonicalization, redirects, or a 404. Each has a different purpose.

**Expected result:** legal and channel URLs are excluded from the sitemap and emit a correct `noindex` directive, while intended indexable pages remain indexable and discoverable.

## 3. SEO and content principles

- Protect the canonical domain and URL conventions already chosen by the project. Verify whether the canonical host is `www` or non-`www`; do not change it based on assumption.
- Use one consistent HTTPS canonical URL per indexable page.
- Do not change slugs, redirect rules, canonical URLs, or domain configuration without documenting the current behavior and migration impact first.
- Avoid duplicate metadata, thin or near-duplicate pages, keyword stuffing, doorway-page patterns, and mass-generated low-value pages.
- Preserve useful existing content and page intent. Do not rewrite content merely to make it sound more SEO-oriented.
- Use accurate, page-specific titles and descriptions. Do not force the same keyword into every title.
- Structured data must describe visible, genuine page content and the actual business model. Never invent ratings, reviews, prices, guarantees, refund terms, shipping, availability, company details, or credentials.
- IPTV is a sensitive/high-scrutiny commercial niche. Be especially careful with claims about legality, licensing, channel availability, geographic coverage, reliability, uptime, device compatibility, pricing, and support. Do not make legal conclusions or claims that are not supported by the website owner's verified facts. Flag claims requiring owner/legal confirmation.
- Do not treat Search Console warnings as automatic proof of a code defect. Classify whether each URL is intentionally excluded, technically incorrect, or awaiting Google processing.

## 4. Supplied Google Search Console evidence (export date: 2026-11-27)

Three exports were supplied. Two are issue drilldowns and one is the overall Page Indexing coverage export.

### Overall coverage export

The latest chart row in the supplied export is **2026-11-22**:
- Indexed: **18**
- Not indexed: **19**
- Impressions shown for that date: **6**

The export lists these non-indexing reasons:
- Page with redirect: **6 pages**
- Not found (404): **2 pages**
- Excluded by `noindex` tag: **1 page**
- Crawled — currently not indexed: **1 page**
- Discovered — currently not indexed: **9 pages**

These are Search Console export counts, not proof that every affected URL should be indexed. Claude must map each URL to the intended indexation policy and inspect its current HTTP response, canonical, robots directive, sitemap membership, internal links, and rendered content.

### “Page with redirect” drilldown

The supplied export lists:
- `https://dodoiptv.vip/about/`
- `https://dodoiptv.vip/support/`
- `https://dodoiptv.vip/channels/usa/`
- `https://dodoiptv.vip/blog/iptv-not-working-fix/`
- `http://dodoiptv.vip/`
- `https://dodoiptv.vip/privacy/`

Do **not** assume these redirects are wrong. In particular, the HTTP homepage may correctly redirect to HTTPS, and channel/legal URLs may be intentionally excluded. Check each final destination and whether the redirect is intentional, direct, and consistent with the canonical URL. The fact that an informational/blog URL appears in this report should be investigated carefully rather than silently accepted.

### “Discovered — currently not indexed” drilldown

The supplied export lists:
- `https://dodoiptv.vip/blog`
- `https://dodoiptv.vip/channels`
- `https://dodoiptv.vip/channels/asia-middle-east`
- `https://dodoiptv.vip/channels/australian`
- `https://dodoiptv.vip/channels/canadian`
- `https://dodoiptv.vip/channels/europe`
- `https://dodoiptv.vip/channels/kids-family`
- `https://dodoiptv.vip/channels/movies-vod`
- `https://dodoiptv.vip/faq`

The channel URLs are covered by the explicit noindex/no-sitemap policy above. The blog index and FAQ require a separate quality and technical review; do not automatically noindex them.

**Data-quality note:** the discovered-page drilldown contains `1969-12-31` in its “Last crawled” column for the listed URLs. Treat that timestamp as an export/data artifact, not a trustworthy crawl date. Do not infer crawl timing from it.

### Interpretation requirements

- These exports are a snapshot, not live Search Console access.
- Do not claim Google has indexed/deindexed a URL after a code change unless a fresh Search Console result confirms it.
- Separate code-level verification from Google recrawl/validation.
- Build a URL-by-URL disposition table: `index`, `noindex`, `redirect`, `404/410`, or `investigate`.
- Do not try to force all 19 not-indexed URLs into the index. The goal is correct indexation, not the largest possible indexed count.

## 5. Known engineering context to verify

Prior work has involved:
- Next.js App Router.
- `app/layout.tsx`, shared layout/components, metadata, and SEO constants.
- `app/sitemap.ts`.
- Shared SEO helpers/constants (previously referenced as `@/lib/seo`).
- Dynamic channel data/routes and blog data/routes.
- Vercel deployment.

These are clues only. Confirm the actual current paths, code, package versions, and configuration before making findings. Do not assume the repository is unchanged from earlier troubleshooting.

## 6. Required audit standards

For every finding, Claude must provide:
- Severity: P0 / P1 / P2 / P3.
- Exact file path and line/function/component where possible.
- Evidence from the repository, command output, browser/network response, or measurement.
- Root cause, not just symptoms.
- Real-world impact and likelihood.
- Recommended smallest safe fix.
- Files likely to change.
- Regression risks.
- A concrete verification method.

Use these labels:
- **Confirmed:** directly demonstrated by evidence.
- **Probable:** evidence strongly suggests it, but one verification step is missing.
- **Unverified:** hypothesis only; do not present it as a defect.

Never invent test results, Lighthouse scores, Core Web Vitals, Google status, crawl behavior, or code details.

## 7. Safe working rules

- Start in read-only mode.
- Do not edit, delete, rename, install, upgrade, deploy, commit, or change settings during the initial audit.
- Do not expose secrets. If secrets are found, report only the file/location and type of exposure, never the value.
- Do not run destructive commands or commands that modify lockfiles, generated files, databases, or production data.
- Do not make a broad rewrite or mass SEO changes.
- Preserve existing design, logo, colors, typography, copy, route behavior, and working functionality unless a specific issue is demonstrated and approved.
- Never make changes to a different project or repository.
- After the audit, stop and wait for owner approval.
- During implementation, make small batches, inspect the diff, and run the relevant checks after each batch.
- Do not deploy or commit unless the owner explicitly authorizes it.

## 8. Suggested audit and implementation sequence

1. Repository inventory and architecture.
2. Baseline build, type-check, lint, and route checks (without changing files).
3. Route/indexability inventory and sitemap/robots/canonical audit.
4. Search Console URL-by-URL reconciliation.
5. Performance and Core Web Vitals investigation.
6. Rendering, data-fetching, caching, and runtime review.
7. Code quality, accessibility, responsive UX, security, and reliability.
8. Prioritized findings and an owner-approved implementation plan.
9. Incremental implementation and regression verification.
10. Final technical verification and separate Search Console follow-up.

## 9. Definition of success

Success does not mean “all pages indexed” or a promised ranking increase. Success means:
- Intended indexable pages are technically eligible, useful, canonical, internally discoverable, and represented correctly in the sitemap.
- Legal and channel pages follow the explicit noindex/no-sitemap policy.
- Redirects and 404s are intentional and correct.
- Performance changes are measured against a baseline.
- Build, type, lint, and route checks pass where configured.
- No regressions are introduced.
- Findings and fixes are traceable to evidence.
- Google-side outcomes are reported only after Google confirms them.
