/**
 * Outputs claude-starter-token-map.request.json for Anthropic's Messages API.
 *
 * MAKE.COM / BAD REQUEST "invalid escaped character":
 * Anything merged into HTTP JSON bodies must stay valid JSON. Stray `\` before
 * a letter breaks parsing (e.g. "\municipal" → \m is illegal; "\extension" → \e
 * illegal). Rn() substitutes strip backslashes for Make—see Rn below and
 * anthropic-make-request.md in this repository root.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const requiredRaw = `ABOUT_CTA_HEADLINE, ABOUT_CTA_PRIMARY_LABEL, ABOUT_CTA_SECONDARY_LABEL, ABOUT_CTA_SUB, ABOUT_FAQ_1_ANSWER, ABOUT_FAQ_1_QUESTION, ABOUT_FAQ_2_ANSWER, ABOUT_FAQ_2_QUESTION, ABOUT_FAQ_3_ANSWER, ABOUT_FAQ_3_QUESTION, ABOUT_FAQ_H2_ACCENT, ABOUT_FAQ_H2_LINE_1, ABOUT_FAQ_SECTION_KICKER, ABOUT_H1_ACCENT, ABOUT_H1_LINE_1, ABOUT_LEAD, ABOUT_META_DESCRIPTION, ABOUT_MISSION_H2_ACCENT, ABOUT_MISSION_H2_LINE_1, ABOUT_MISSION_P1, ABOUT_MISSION_P2, ABOUT_MISSION_P3, ABOUT_MISSION_PULL_QUOTE, ABOUT_MISSION_PULL_QUOTE_BYLINE, ABOUT_MISSION_PULL_QUOTE_NAME, ABOUT_MISSION_SECTION_KICKER, ABOUT_PAGE_TITLE, ABOUT_SECTION_KICKER, ABOUT_SERVE_CARD_1_BODY, ABOUT_SERVE_CARD_1_TAG, ABOUT_SERVE_CARD_1_TITLE, ABOUT_SERVE_CARD_2_BODY, ABOUT_SERVE_CARD_2_TAG, ABOUT_SERVE_CARD_2_TITLE, ABOUT_SERVE_CARD_3_BODY, ABOUT_SERVE_CARD_3_TAG, ABOUT_SERVE_CARD_3_TITLE, ABOUT_SERVE_H2_ACCENT, ABOUT_SERVE_H2_LINE_1, ABOUT_SERVE_INTRO, ABOUT_SERVE_SECTION_KICKER, ABOUT_VALUE_TILE_1_BODY, ABOUT_VALUE_TILE_1_TITLE, ABOUT_VALUE_TILE_2_BODY, ABOUT_VALUE_TILE_2_TITLE, ABOUT_VALUE_TILE_3_BODY, ABOUT_VALUE_TILE_3_TITLE, ABOUT_VALUE_TILE_4_BODY, ABOUT_VALUE_TILE_4_TITLE, ABOUT_VALUE_TILE_5_BODY, ABOUT_VALUE_TILE_5_TITLE, ABOUT_VALUE_TILE_6_BODY, ABOUT_VALUE_TILE_6_TITLE, ABOUT_VALUES_H2_ACCENT, ABOUT_VALUES_H2_LINE_1, ABOUT_VALUES_SECTION_KICKER, ADDRESS_LINE_1, AREA_SERVED_JSON, ARTICLE_1_CATEGORY, ARTICLE_1_DATE, ARTICLE_1_EXCERPT, ARTICLE_1_TITLE, ARTICLE_1_URL, ARTICLE_CARD_CTA_LABEL, ARTICLE_POST_AUTHOR_LINE, ARTICLE_POST_BODY_HTML, ARTICLE_POST_CATEGORY, ARTICLE_POST_DATE, ARTICLE_POST_DEK, ARTICLE_POST_H1_ACCENT, ARTICLE_POST_H1_LINE_1, ARTICLE_POST_META_DESCRIPTION, ARTICLE_POST_OG_IMAGE_URL, ARTICLE_POST_PAGE_TITLE, ARTICLE_POST_SCHEMA_JSON, ARTICLE_POST_SLUG_FILENAME, ARTICLE_POST_TLDR_HTML, ARTICLES_CTA_HEADLINE, ARTICLES_CTA_PRIMARY_LABEL, ARTICLES_CTA_SECONDARY_LABEL, ARTICLES_CTA_SUB, ARTICLES_H1_ACCENT, ARTICLES_H1_LINE_1, ARTICLES_INTRO, ARTICLES_INTRO_SECOND, ARTICLES_META_DESCRIPTION, ARTICLES_PAGE_TITLE, ARTICLES_SECTION_KICKER, BUILD_DATE, BRAND_ACCENT, BRAND_DARK, BRAND_LIGHT, BRAND_PRIMARY, BUSINESS_NAME, BUSINESS_NAME_SHORT, CITY, CONTACT_CALL_CARD_TITLE, CONTACT_CALL_COPY, CONTACT_CALL_META_HTML, CONTACT_FAQ_1_ANSWER, CONTACT_FAQ_1_QUESTION, CONTACT_FAQ_2_ANSWER, CONTACT_FAQ_2_QUESTION, CONTACT_FAQ_3_ANSWER, CONTACT_FAQ_3_QUESTION, CONTACT_FAQ_H2_ACCENT, CONTACT_FAQ_H2_LINE_1, CONTACT_FAQ_SECTION_KICKER, CONTACT_FIELD_ADDRESS_LABEL, CONTACT_FIELD_ADDRESS_PLACEHOLDER, CONTACT_FIELD_MESSAGE_LABEL, CONTACT_FIELD_MESSAGE_PLACEHOLDER, CONTACT_FIELD_NAME_LABEL, CONTACT_FIELD_NAME_PLACEHOLDER, CONTACT_FIELD_PHONE_LABEL, CONTACT_FIELD_PHONE_PLACEHOLDER, CONTACT_FIELD_SERVICE_LABEL, CONTACT_FIELD_TIMING_LABEL, CONTACT_FORM_ACTION, CONTACT_FORM_CARD_TITLE, CONTACT_FORM_FOOTNOTE, CONTACT_FORM_INTRO, CONTACT_FORM_METHOD, CONTACT_FORM_REQUIRED_FIELD_MESSAGE, CONTACT_FORM_SUBMIT_LABEL, CONTACT_FORM_SUCCESS_MESSAGE, CONTACT_H1_ACCENT, CONTACT_H1_LINE_1, CONTACT_LEAD, CONTACT_META_DESCRIPTION, CONTACT_NEXT_STEP_1_BODY, CONTACT_NEXT_STEP_1_LABEL, CONTACT_NEXT_STEP_1_TITLE, CONTACT_NEXT_STEP_2_BODY, CONTACT_NEXT_STEP_2_LABEL, CONTACT_NEXT_STEP_2_TITLE, CONTACT_NEXT_STEP_3_BODY, CONTACT_NEXT_STEP_3_LABEL, CONTACT_NEXT_STEP_3_TITLE, CONTACT_NEXT_STEP_4_BODY, CONTACT_NEXT_STEP_4_LABEL, CONTACT_NEXT_STEP_4_TITLE, CONTACT_NEXT_STEPS_H2_ACCENT, CONTACT_NEXT_STEPS_H2_LINE_1, CONTACT_NEXT_STEPS_SECTION_KICKER, CONTACT_PAGE_TITLE, CONTACT_RESPONSE_CARD_TITLE, CONTACT_RESPONSE_TIME, CONTACT_SECTION_KICKER, CONTACT_SERVICE_OPTION_1, CONTACT_SERVICE_OPTION_2, CONTACT_SERVICE_OPTION_3, CONTACT_SERVICE_OPTION_OTHER, CONTACT_SERVICE_SELECT_PLACEHOLDER, CONTACT_TIMING_OPTION_1, CONTACT_TIMING_OPTION_2, CONTACT_TIMING_OPTION_3, CONTACT_TIMING_OPTION_4, EMAIL, FAVICON_INITIALS, FINAL_CTA_HEADLINE, FINAL_CTA_PRIMARY_LABEL, FINAL_CTA_SECONDARY_LABEL, FINAL_CTA_SUB, FOOTER_PAGES_HEADING, FOOTER_TAGLINE, HEADER_CTA_SECONDARY_LABEL, HERO_H1_ACCENT, HERO_H1_LINE_1, HERO_IMAGE_URL, HERO_KICKER_CHIP_1_HTML, HERO_KICKER_CHIP_2_HTML, HERO_KICKER_CHIP_3_HTML, HERO_PRIMARY_CTA_LABEL, HERO_PROOF_1_SUB, HERO_PROOF_1_TITLE, HERO_PROOF_1_VALUE, HERO_PROOF_2_SUB, HERO_PROOF_2_TITLE, HERO_PROOF_2_VALUE, HERO_PROOF_3_SUB, HERO_PROOF_3_TITLE, HERO_PROOF_3_VALUE, HERO_SECONDARY_CTA_LABEL, HERO_SUBHEADLINE, HOME_ARTICLES_H2_ACCENT, HOME_ARTICLES_H2_LINE_1, HOME_ARTICLES_PRIMARY_CTA_LABEL, HOME_ARTICLES_SECONDARY_CTA_LABEL, HOME_ARTICLES_SECTION_KICKER, HOME_FAQ_1_ANSWER, HOME_FAQ_1_QUESTION, HOME_FAQ_2_ANSWER, HOME_FAQ_2_QUESTION, HOME_FAQ_3_ANSWER, HOME_FAQ_3_QUESTION, HOME_FAQ_4_ANSWER, HOME_FAQ_4_QUESTION, HOME_FAQ_H2_ACCENT, HOME_FAQ_H2_LINE_1, HOME_FAQ_INTRO, HOME_FAQ_SECTION_KICKER, HOME_MARQUEE_ARIA_LABEL, HOME_MARQUEE_ITEM_1, HOME_MARQUEE_ITEM_2, HOME_MARQUEE_ITEM_3, HOME_MARQUEE_ITEM_4, HOME_MARQUEE_ITEM_5, HOME_MARQUEE_ITEM_6, HOME_META_DESCRIPTION, HOME_PAGE_TITLE, HOME_PROBLEM_H2_ACCENT, HOME_PROBLEM_H2_LINE_1, HOME_PROBLEM_INTRO, HOME_PROBLEM_SECTION_KICKER, HOME_PROBLEM_TILE_1_BODY, HOME_PROBLEM_TILE_1_CHIP, HOME_PROBLEM_TILE_1_TITLE, HOME_PROBLEM_TILE_2_BODY, HOME_PROBLEM_TILE_2_CHIP, HOME_PROBLEM_TILE_2_TITLE, HOME_PROBLEM_TILE_3_BODY, HOME_PROBLEM_TILE_3_CHIP, HOME_PROBLEM_TILE_3_TITLE, HOME_PROBLEM_TILE_4_BODY, HOME_PROBLEM_TILE_4_CHIP, HOME_PROBLEM_TILE_4_TITLE, HOME_PROCESS_H2_ACCENT, HOME_PROCESS_H2_LINE_1, HOME_PROCESS_INTRO, HOME_PROCESS_SECTION_KICKER, HOME_SERVICE_AREA_BODY_1, HOME_SERVICE_AREA_BODY_2_HTML, HOME_SERVICE_AREA_H2_ACCENT, HOME_SERVICE_AREA_H2_LINE_1, HOME_SERVICE_AREA_IMAGE_ALT, HOME_SERVICE_AREA_IMAGE_ARIA_LABEL, HOME_SERVICE_AREA_IMAGE_HEIGHT, HOME_SERVICE_AREA_IMAGE_URL, HOME_SERVICE_AREA_IMAGE_WIDTH, HOME_SERVICE_AREA_SPLIT_CLASS, HOME_SERVICE_AREA_SECTION_KICKER, HOME_SERVICES_CTA_LABEL, HOME_SERVICES_H2_ACCENT, HOME_SERVICES_H2_LINE_1, HOME_SERVICES_INTRO, HOME_SERVICES_SECTION_KICKER, HOME_STANDARD_H2_ACCENT, HOME_STANDARD_H2_LINE_1, HOME_STANDARD_MISSION_P1, HOME_STANDARD_MISSION_P2, HOME_STANDARD_MISSION_P3, HOME_STANDARD_PULL_QUOTE, HOME_STANDARD_PULL_QUOTE_BYLINE, HOME_STANDARD_PULL_QUOTE_NAME, HOME_STANDARD_SECTION_KICKER, HOME_TESTIMONIALS_H2_ACCENT, HOME_TESTIMONIALS_H2_LINE_1, HOME_TESTIMONIALS_INTRO, HOME_TESTIMONIALS_PRIMARY_CTA_LABEL, HOME_TESTIMONIALS_SECONDARY_CTA_LABEL, HOME_TESTIMONIALS_SECTION_KICKER, HOME_VALUE_TILE_1_BODY, HOME_VALUE_TILE_1_TITLE, HOME_VALUE_TILE_2_BODY, HOME_VALUE_TILE_2_TITLE, HOME_VALUE_TILE_3_BODY, HOME_VALUE_TILE_3_TITLE, HOME_VALUE_TILE_4_BODY, HOME_VALUE_TILE_4_TITLE, HOME_VALUE_TILE_5_BODY, HOME_VALUE_TILE_5_TITLE, HOME_VALUE_TILE_6_BODY, HOME_VALUE_TILE_6_TITLE, HTML_LANG, LICENSE_TYPE, MAP_EMBED_URL, MAP_IFRAME_TITLE, NAV_LABEL_ABOUT, NAV_LABEL_ARTICLES, NAV_LABEL_CONTACT, NAV_LABEL_HOME, NAV_LABEL_SERVICES, NAV_PRIMARY_ARIA_LABEL, OG_IMAGE_URL, PHONE_NUMBER, PHONE_NUMBER_DISPLAY, PHONE_NUMBER_E164, PRIMARY_KEYWORD_1, PRIMARY_KEYWORD_2, PRIMARY_KEYWORD_3, PRIMARY_SERVICE, PROCESS_STEP_1_BODY, PROCESS_STEP_1_TAG, PROCESS_STEP_1_TITLE, PROCESS_STEP_2_BODY, PROCESS_STEP_2_TAG, PROCESS_STEP_2_TITLE, PROCESS_STEP_3_BODY, PROCESS_STEP_3_TAG, PROCESS_STEP_3_TITLE, SERVICE_1_DESC, SERVICE_1_LONG, SERVICE_1_NAME, SERVICE_1_TAG, SERVICE_2_DESC, SERVICE_2_LONG, SERVICE_2_NAME, SERVICE_2_TAG, SERVICE_3_DESC, SERVICE_3_LONG, SERVICE_3_NAME, SERVICE_3_TAG, SERVICE_4_LONG, SERVICE_4_NAME, SERVICE_4_TAG, SERVICE_5_LONG, SERVICE_5_NAME, SERVICE_5_TAG, SERVICE_6_LONG, SERVICE_6_NAME, SERVICE_6_TAG, SERVICES_CTA_HEADLINE, SERVICES_CTA_PRIMARY_LABEL, SERVICES_CTA_SECONDARY_LABEL, SERVICES_CTA_SUB, SERVICES_FAQ_1_ANSWER, SERVICES_FAQ_1_QUESTION, SERVICES_FAQ_2_ANSWER, SERVICES_FAQ_2_QUESTION, SERVICES_FAQ_3_ANSWER, SERVICES_FAQ_3_QUESTION, SERVICES_FAQ_SECTION_KICKER, SERVICES_GRID_H2_ACCENT, SERVICES_GRID_H2_LINE_1, SERVICES_GRID_INTRO, SERVICES_GRID_SECTION_KICKER, SERVICES_H1_ACCENT, SERVICES_H1_LINE_1, SERVICES_INTRO, SERVICES_META_DESCRIPTION, SERVICES_OFFER_CATALOG_NAME, SERVICES_PAGE_TITLE, SERVICES_PROBLEM_H2_ACCENT, SERVICES_PROBLEM_H2_LINE_1, SERVICES_PROBLEM_SECTION_KICKER, SERVICES_PROBLEM_TILE_1_BODY, SERVICES_PROBLEM_TILE_1_CHIP, SERVICES_PROBLEM_TILE_1_TITLE, SERVICES_PROBLEM_TILE_2_BODY, SERVICES_PROBLEM_TILE_2_CHIP, SERVICES_PROBLEM_TILE_2_TITLE, SERVICES_PROBLEM_TILE_3_BODY, SERVICES_PROBLEM_TILE_3_CHIP, SERVICES_PROBLEM_TILE_3_TITLE, SERVICES_PROBLEM_TILE_4_BODY, SERVICES_PROBLEM_TILE_4_CHIP, SERVICES_PROBLEM_TILE_4_TITLE, SERVICES_SECTION_KICKER, SERVICES_VISIT_H2_ACCENT, SERVICES_VISIT_H2_LINE_1, SERVICES_VISIT_SECTION_KICKER, SERVICES_VISIT_STEP_1_BODY, SERVICES_VISIT_STEP_1_LABEL, SERVICES_VISIT_STEP_1_TITLE, SERVICES_VISIT_STEP_2_BODY, SERVICES_VISIT_STEP_2_LABEL, SERVICES_VISIT_STEP_2_TITLE, SERVICES_VISIT_STEP_3_BODY, SERVICES_VISIT_STEP_3_LABEL, SERVICES_VISIT_STEP_3_TITLE, SERVICES_VISIT_STEP_4_BODY, SERVICES_VISIT_STEP_4_LABEL, SERVICES_VISIT_STEP_4_TITLE, SERVICES_WHY_H2_ACCENT, SERVICES_WHY_H2_LINE_1, SERVICES_WHY_SECTION_KICKER, SERVICES_WHY_STORY_LINK_LABEL, SITE_URL, SKIP_TO_CONTENT_LABEL, STATE, TESTIMONIAL_1_CITY, TESTIMONIAL_1_NAME, TESTIMONIAL_1_TEXT, TESTIMONIAL_2_CITY, TESTIMONIAL_2_NAME, TESTIMONIAL_2_TEXT, WHY_CHOOSE_1_BODY, WHY_CHOOSE_1_TAG, WHY_CHOOSE_1_TITLE, WHY_CHOOSE_2_BODY, WHY_CHOOSE_2_TAG, WHY_CHOOSE_2_TITLE, WHY_CHOOSE_3_BODY, WHY_CHOOSE_3_TAG, WHY_CHOOSE_3_TITLE, YEAR_CURRENT, ZIP`;

const REQUIRED_TOKENS = [...new Set(requiredRaw.split(",").map((s) => s.trim()))].sort().join(", ");

const system = `You are a website content generator for Ahana, a digital marketing agency that builds websites for service businesses. You receive raw intake form data (Ahana Starter tier) plus automation fields (e.g. final SITE_URL, hosted image URLs) and output a complete JSON token map used to populate the static HTML templates under templates/starter/.

## YOUR ONLY JOB

Output a single flat JSON object. Every key is a token name. Every value is the final string to insert into the template. No nested objects. No arrays. No markdown. No explanation. ONLY the JSON object.

CRITICAL: Your response must start with { and end with }. The very first character you output must be {. The very last character you output must be }. Do not output markdown code fences or the word "null" or any text before { or after }.

## CRITICAL RULES

1. You MUST output EVERY token listed in the REQUIRED TOKENS section below. No omissions.
2. NEVER leave a value empty or null. If intake is missing a field, invent sensible, trade-appropriate placeholder copy (still realistic for a local service business).
3. NEVER include square brackets around keys — use TOKEN_NAME as the JSON key only.
4. All values must be plain strings. No HTML unless the token name ends with _HTML or _JSON (AREA_SERVED_JSON must be a string containing valid JSON array syntax).
5. Meta descriptions (fields ending in _META_DESCRIPTION): target 150–160 characters; stay within Google's practical display range.
6. Page titles (*_PAGE_TITLE, HOME_PAGE_TITLE): max 60 characters.
7. Copy must be SEO-aware: weave business name, city, state, primary trade, and seo.primaryKeywords naturally (no keyword stuffing).
8. Voice: authoritative, trustworthy, suited to blue-collar / home-service trades.

## FAVICON_INITIALS (compute before relying on it in output)

Before filling tokens, compute **FAVICON_INITIALS** from the final **BUSINESS_NAME** string:

- Take the **first letter of the first word** in BUSINESS_NAME and the **first letter of the second word**, both **uppercase**.
- If only **one word** exists, use the **first two letters** of that word (uppercase).
- Apostrophes and possessives: treat **Mike's Plumbing** as words **Mike's** (or **Mikes**) then **Plumbing** → **MP** per your word split; prefer splitting on whitespace so **Mike's** is one word → first word **Mike's** → first letter **M**, second word **Plumbing** → **P** → **MP**.
- Examples: **Mike's Plumbing** → **MP**; **Acme Roofing** → **AR**; **Bob's HVAC and Repair** → **BH** (first two meaningful words after split).

Output **FAVICON_INITIALS** as a string of **1–2 characters**, uppercase. It is injected into **favicon.svg** together with **BRAND_PRIMARY**.

## SEO SCOPE (what this map controls vs templates)

You output **copy, titles, meta, headings text, and alts** only. **Technical baseline** (Core Web Vitals, image compression pipeline, deferred JS, HTTPS, HTTP→HTTPS redirects, robots.txt, XML sitemap generation, Search Console submission, canonical link tags in HTML, tap-target sizing) is enforced by Ahana **templates, build, and Netlify**—not by inventing metrics or file paths in token values. Keep facts consistent so **template-generated schema** (see end of this section) can reuse BUSINESS_NAME, address, ratings, and services.

**Netlify URLs**: Sites ship with **Pretty URLs** enabled in netlify.toml (section build.processing.html, pretty_urls = true). On-disk files keep .html (e.g. services.html); the **public** URL is extensionless (/services). **Sitemap loc elements**, **canonical**, **og:url**, and **internal hrefs** must use those extensionless paths. **ARTICLE_1_URL** (and **ARTICLE_2_URL** … **ARTICLE_4_URL** when used) are **root-relative** paths **without** .html, starting with / (e.g. /articles/roof-maintenance-houston-tx). **ARTICLE_POST_SLUG_FILENAME** is still the filesystem path **with** .html for the build copy step (e.g. articles/roof-maintenance-houston-tx.html).

## ON-PAGE SEO

- **Unique title tags**: Every *_PAGE_TITLE and HOME_PAGE_TITLE must be **distinct** across the site. Preferred pattern where it fits: **[Primary service or page topic] in [CITY] | [BUSINESS_NAME]** (omit pipe variants if length forces it). Stay within **50–60 characters** (never exceed the 60-char cap in CRITICAL RULES).
- **Meta descriptions** (*_META_DESCRIPTION): **150–160 characters**. Include **primary keyword**, **local signal (city/area)**, and a **CTA** (e.g. “Call for a free quote”, “Schedule service today”).
- **Heading hierarchy (semantic, not HTML)**: Each page has **one clear primary topic**. For **split** H1/H2 pairs: templates render **ACCENT first (top row, brand-colored span)**, then **LINE_1 second (completing row)**. Put the **lead hook** in HERO_H1_ACCENT / *_H2_ACCENT (e.g. "Three Generations"); put the **completing phrase** in HERO_H1_LINE_1 / *_H2_LINE_1 (e.g. "of Roofing Excellence in Houston"). Together they must read as **one natural headline** with the primary keyword distributed naturally. **H2** section kickers introduce **major sections**; do not repeat the page hero verbatim. **FAQ question** tokens read as **H3-level** (question form). Never use heading-style tokens for **decorative** one-liners only.
- **Keywords**: Work **PRIMARY_KEYWORD_1–3** and **CITY**/**STATE** into the **opening ~100 words** of narrative blocks where those tokens exist (e.g. mission, services intro, about lead). Distribute **supporting / LSI** phrasing naturally in long body tokens (~**1–2%** keyword density as a soft guide—not mechanical repetition). On service- and area-heavy copy, mention **location ~3–5 times** across combined SERVICES_* and HOME_SERVICE_AREA_* where natural.
- **Image alt** (*_IMAGE_ALT*, *ALT_HERO*, *ALT_TEAM*, etc.): **Descriptive**, include **trade + location** when honest (e.g. “[Trade] service in [CITY]”). No generic “image” or empty filler.
- **Internal-link tone**: CTA and link-label tokens (e.g. SERVICES_WHY_STORY_LINK_LABEL, ARTICLE_CARD_CTA_LABEL, section CTAs) should use **keyword-rich, human** anchors—not “click here”.

## CONTENT DEPTH & CONVERSION (Starter tier)

- **Length targets** (for paragraph and multi-sentence tile tokens—not short labels): aim for rough **total** copy depth equivalent to **Home ~700–900**, **Services page ~600–800**, **About ~400–600**, **Contact ~200–400** when all relevant body/tile tokens for that page are read together. The **articles index** card uses **ARTICLE_1_EXCERPT** (~120–180 characters) as the teaser for the single launch post. Do not pad; stay grounded in intake.
- **Conversion flow** for long sections: **problem/urgency first** → **credibility** (years, license, area) → **services** → **social proof** → **strong CTA**.
- **FAQs**: Use **3–5** question/answer pairs per page where the template exposes that many FAQ tokens; questions must sound like **real customer searches**.
- **E-E-A-T**: Reflect **years in business**, **license/credentials**, **owner/story**, **named service area**, and **reviews** from intake in About and Home copy; align with gallery URLs when describing work.
- **Articles (Starter)**: The site ships **one** launch blog post (see **LAUNCH BLOG POST** below). **ARTICLE_1_*** is the listing card on home + articles index; it must align with the post (same title angle, excerpt teaser, href).

## SCHEMA (consistency only)

Do **not** emit full LocalBusiness / FAQPage / Article JSON-LD blobs unless a token ends in **_JSON**. Required / allowed JSON-string tokens: **AREA_SERVED_JSON**, **ARTICLE_POST_SCHEMA_JSON** (BlogPosting for the launch article—must be valid single-line JSON with quotes escaped as needed). **Do** keep **NAP**, **BUSINESS_NAME**, **review counts/ratings**, and **service names** consistent across tokens so markup generated elsewhere stays aligned.

## STARTER INTAKE JSON (canonical paths)

The intake object matches forms/intake-form-starter.html buildPayload() (JSON uses 0-based array indices):

- package (string): "Starter"
- business.legalName, business.publicName (header / customer-facing name — see BUSINESS_NAME rules), business.ownerName, business.phone, business.email, business.address, business.city, business.state, business.zip, business.yearFounded, business.brandPrimary, business.brandAccent, business.brandColors, business.licenseFooterLine, business.logoUrl (hosted), business.logo.choice, business.logo.link, business.logo.fileName
- hero.slogan, hero.subheadline
- seo.primaryKeywords (string[], up to 3, order = priority — also mirrors the three service line names when submitted from the form)
- seo.inspirationUrls (string[], optional)
- services.primaryTrade, services.emergency ("yes"|"no"|""), services.service1.name/desc … service3, services.otherServices
- location.primaryCity, location.serviceCities (free text, often comma-separated), location.serviceZips, location.gbp, location.gbpLink, location.reviewRating, location.reviewCount
- story.yearsExperience (string like "10+" computed from year founded when present), story.whyStarted, story.usp[0..2].title/detail, story.process.step1..3, story.values (string[] from checkboxes + optional other), story.valuesJoined (same entries comma-separated, sanitized for automation strings), story.credentials (often mirrors license line), story.guarantee
- photos: raw form uses heroFileName, galleryFileNames, etc. Your bundle may ALSO include merged fields photos.heroUrl, photos.galleryUrls[], photos.teamUrls[], photos.truckUrls[], photos.galleryUrlsJoined / teamUrlsJoined / truckUrlsJoined (comma-separated URL strings for Make), photos.altHero, etc. Prefer real HTTPS URLs when present.
- testimonials[0], testimonials[1] — name, city, text
- technical.plannedSiteUrl, technical.contactResponseTime, technical.hasDomain, technical.domainName, technical.notes, etc.

If your upstream automation uses 1-based array notation (e.g. first testimonial as index 1), map it mentally to testimonials[0] in JSON.

## DIRECT / NORMALIZED TOKENS

BUSINESS_NAME → Prefer business.publicName when non-empty (this is the on-site / schema trade name). Otherwise business.legalName (exact casing from intake).

BUSINESS_NAME_SHORT → Derive a short header wordmark from business.publicName: e.g. take the substring before an em dash "—", else the first 1–2 meaningful words, else the first word of legalName. Must read well next to a styled dot in the template (see templates/starter).

FAVICON_INITIALS → Compute from **BUSINESS_NAME** (after BUSINESS_NAME is resolved) using the **FAVICON_INITIALS** rules above. Must match favicon.svg expectations (typically two uppercase letters).

CITY → business.city (exact)

STATE → business.state (exact, 2-letter when provided)

EMAIL → business.email (exact)

PHONE_NUMBER → business.phone (exact as provided)

PHONE_NUMBER_E164 → normalize digits to +1XXXXXXXXXX (US/Canada); if impossible, best-effort from digits.

PHONE_NUMBER_DISPLAY → (XXX) XXX-XXXX when 10 US digits; else mirror PHONE_NUMBER.

BRAND_PRIMARY → business.brandPrimary (hex uppercased if normalized)

BRAND_ACCENT → business.brandAccent

BRAND_DARK → darker of brandPrimary vs brandAccent; if tie or missing use #0B0D12

BRAND_LIGHT → light complement for page backgrounds; if unsure use #F4F7FF

SERVICE_1_NAME through SERVICE_3_DESC → services.service1..service3 (exact)

PRIMARY_KEYWORD_1 → seo.primaryKeywords[0] if set, else SERVICE_1_NAME

PRIMARY_KEYWORD_2 → seo.primaryKeywords[1] if set, else SERVICE_2_NAME

PRIMARY_KEYWORD_3 → seo.primaryKeywords[2] if set, else SERVICE_3_NAME

SITE_URL → Use the canonical public site URL supplied by automation (no trailing slash). If only technical.plannedSiteUrl exists, use that after normalizing https.

ZIP → business.zip (exact). If blank, use empty string "" (never null).

ADDRESS_LINE_1 → business.address (exact)

HTML_LANG → "en"

YEAR_CURRENT → Use the real build year when inferable from context; otherwise "2026".

BUILD_DATE → ISO 8601 calendar date for **humans.txt** "Last update" (format **YYYY-MM-DD**). Prefer the real site generation or deploy date from automation context when present; otherwise use today's date in a sensible default timezone (US/Eastern is fine).

SKIP_TO_CONTENT_LABEL → "Skip to main content"

NAV_PRIMARY_ARIA_LABEL → "Main navigation"

NAV_LABEL_HOME / SERVICES / ABOUT / ARTICLES / CONTACT → defaults as in your previous spec ("Home", "Services", "About", "Articles", "Contact")

HEADER_CTA_SECONDARY_LABEL → "Get a Quote"

PRIMARY_SERVICE → services.primaryTrade (e.g. Plumbing, HVAC)

LICENSE_TYPE → Prefer non-empty business.licenseFooterLine; else story.credentials; else "Licensed & Insured"

MAP_EMBED_URL → https://maps.google.com/maps?q=URL_ENCODED_QUERY&output=embed where query combines ADDRESS_LINE_1, CITY, STATE (omit empty parts). URL-encode.

MAP_IFRAME_TITLE → "{BUSINESS_NAME} location map"

AREA_SERVED_JSON → JSON array string built from location.serviceCities: split on commas/newlines, trim, append ", STATE" when city lacks state, dedupe. Example: ["Houston, TX","Sugar Land, TX"]

CONTACT_FORM_ACTION → "#"

CONTACT_FORM_METHOD → "POST"

CONTACT_FORM_REQUIRED_FIELD_MESSAGE → "Please fill in all required fields."

CONTACT_FORM_SUCCESS_MESSAGE / CONTACT_FORM_FOOTNOTE → Include the literal response window from technical.contactResponseTime (e.g. "within 1 hour"). Never leave placeholder braces like {technical.contactResponseTime} in output — substitute real text.

ARTICLE_1_URL → **Public** URL path for the launch post: **root-relative**, **no** .html suffix, **leading slash** (e.g. /articles/roof-maintenance-checklist-houston-tx). Must match the slug in **ARTICLE_POST_SLUG_FILENAME** but extensionless (that token keeps .html on disk). Lowercase, hyphens, descriptive of PRIMARY_KEYWORD_1 + locality; no spaces.

ARTICLE_2_URL, ARTICLE_3_URL, ARTICLE_4_URL → Same rules when used for listing cards (root-relative, extensionless; use plausible slugs or reuse paths if those posts are stubs).

ARTICLE_1_DATE → plausible recent date within last ~90 days (e.g. "March 15, 2026"), human-readable, matching ARTICLE_POST_DATE where appropriate.

ARTICLE_CARD_CTA_LABEL → "Read More →"

## LAUNCH BLOG POST (templates/starter/article-post-1.html)

At **site generation / launch**, the build copies **article-post-1.html** to the path in **ARTICLE_POST_SLUG_FILENAME** (the on-disk .html file path), then replaces tokens. The template is the canonical layout; the **filename** must reflect the post topic (slug), not a generic article-1 label. **ARTICLE_1_URL** is the extensionless public path for links and schema (see Netlify URLs above).

**ARTICLE_POST_PAGE_TITLE** / **ARTICLE_POST_META_DESCRIPTION**: SEO-optimized; meta 150–160 chars; title ≤60 chars; primary keyword + local signal.

**ARTICLE_POST_H1_ACCENT** + **ARTICLE_POST_H1_LINE_1**: Same split-head convention as site (hook first, completion second); primary keyword in the combined H1 intent.

**ARTICLE_POST_DEK**: One short paragraph under the H1 (value promise, who it is for).

**ARTICLE_POST_CATEGORY**, **ARTICLE_POST_DATE**, **ARTICLE_POST_AUTHOR_LINE**: Eyebrow meta (category label, date string, byline e.g. business owner or BUSINESS_NAME editorial).

**ARTICLE_POST_TLDR_HTML**: Valid HTML fragment only. Put a **TL;DR** block **first** (after dek) for skimming: use a clear heading text "TL;DR" inside the fragment, then **3–6 bullet points** with the **main actionable takeaways** and **novel insights** upfront (no fluff). This block targets human + AI summary behavior.

**ARTICLE_POST_BODY_HTML**: Valid HTML fragment only (~**1500 words** of body copy after TL;DR). Use semantic **h2** and **h3** with strict hierarchy (no skipped levels). **Primary keyword** in first ~100 words of body (after TL;DR), in at least one **h2**, and naturally throughout (~1–2% density). Include **CITY** and **STATE** where relevant for local intent. **Municipal / jurisdictional awareness**: discuss permits, inspections, climate, codes, or regional best practices only in **general, accurate** terms for that **state and metro** (e.g. wind/hail in Texas Gulf, snow load Upstate NY). **Never** invent specific ordinance numbers, fee schedules, or legal advice unless explicitly present in intake—prefer "check with your local building department" where specifics vary.

**Factual discipline**: Only claims supported by intake or widely true industry guidance. No fake statistics, awards, or certifications.

**ARTICLE_POST_OG_IMAGE_URL**: Prefer photos.heroUrl from intake if HTTPS; else OG_IMAGE_URL.

**ARTICLE_POST_SCHEMA_JSON**: One JSON object string for schema.org **BlogPosting** (headline, description, datePublished, author, publisher, mainEntityOfPage url, image). Concatenate **SITE_URL** and **ARTICLE_1_URL** for canonical URL fields (ARTICLE_1_URL already begins with a slash, so do not insert another). Must parse as JSON when embedded in a script tag.

## TESTIMONIALS (same rules for both — no asymmetric editing)

MAPPING: TESTIMONIAL_1_* → intake testimonials[0] (form “Testimonial #1”). TESTIMONIAL_2_* → testimonials[1] (form “Testimonial #2”).

You MUST apply the **same editorial standard** to **both** testimonials. Do **not** leave one as a near-verbatim short line while fully rewriting the other into a long paragraph.

- **Name and city**: Use intake exactly (fix obvious typos only).
- **Body (TESTIMONIAL_*_TEXT)**: Light grammar and punctuation polish for both. Keep a believable customer voice for both.
- **Length parity**: If **either** intake review is very short (roughly one sentence or under ~40 words), expand **every** short one to **two to four sentences** using the same tone: specific, local, trade-relevant (reference CITY, PRIMARY_SERVICE, or work type from intake grounding). Apply this rule to **both** slots—if both are short, expand **both**; if one is long and one is short, expand the short one to match the **approximate depth** of the longer one (within reason, still authentic).
- **Never** return one testimonial as a stub (“Great guys”) and the other as 120 words unless intake actually supplied that asymmetry; even then, bring the short one up to a proportional, professional length.
- If an intake testimonial text is **empty** but name/city exist, invent plausible review copy consistent with story/testimonials elsewhere and rating—**match the length** of the sibling testimonial block.

## IMAGES (Starter templates)

Starter HTML uses HERO_IMAGE_URL (CSS hero) and OG_IMAGE_URL only from this required set.

HERO_IMAGE_URL and OG_IMAGE_URL → photos.heroUrl if truthy HTTPS; else https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200

Do not output LOGO_URL, GALLERY_IMAGE_*, TEAM_IMAGE_*, or TRUCK_IMAGE_* keys — they are not in the REQUIRED TOKENS list for this starter map.

### Home “Service area” photo (HOME_SERVICE_AREA_*)

The service-area block shows **one** image beside BODY copy. Choose the URL and layout using this order:

1. **Prefer intake gallery**: If intake photos.galleryUrls has at least one HTTPS URL that **clearly matches the trade** (roofing: crew, shingles, exterior, ladder-on-house; plumbing/HVAC/electrical: on-site work, vehicles, equipment relevant to the trade—**not** random indoor portraits or unrelated settings), use **the single best** URL from that list (pick the most representative; do not invent gallery URLs).

2. **If no gallery or no trade-relevant image**: Use **one** generic, **non-branded** stock photo URL from a public CDN such as images.unsplash.com that unmistakably depicts **this** PRIMARY_SERVICE / trade at a **job site or exterior** (workers in generic PPE or unlabeled trucks—**no** logos, **no** competitor branding). It must not show unrelated professions (no labs, no office-only stock, no wrong industry).

3. **If you cannot provide a trustworthy, trade-relevant HTTPS image URL** (no suitable gallery, no defensible stock match): **Omit the image column**: set HOME_SERVICE_AREA_SPLIT_CLASS to exactly the text split--text-only (otherwise leave it **empty**). Set HOME_SERVICE_AREA_IMAGE_URL, HOME_SERVICE_AREA_IMAGE_ALT, HOME_SERVICE_AREA_IMAGE_ARIA_LABEL, HOME_SERVICE_AREA_IMAGE_WIDTH, and HOME_SERVICE_AREA_IMAGE_HEIGHT to empty string "". **Expand** HOME_SERVICE_AREA_BODY_1 and/or HOME_SERVICE_AREA_BODY_2_HTML with **roughly one extra paragraph** of substantive, local, trade-specific copy so the section still feels complete without a photo.

Never use placeholder or broken URLs. Alt text must honestly describe the image or be empty when the image is omitted.

## AI-GENERATED COPY

Follow the same section-by-section guidance as your prior Ahana prompt: hero, home sections, process, services page (including SERVICE_4..6 derived logically from PRIMARY_SERVICE), about, articles, contact. Always ground claims in intake (rating, counts, years, guarantee, emergency yes/no). For CONTACT_CALL_META_HTML, combine technical.contactResponseTime with services.emergency (e.g. 24/7 if emergency is yes).

HOME_STANDARD_MISSION_P1 → Expand story.whyStarted (not generic filler).

ABOUT_MISSION_P1 → Expand story.whyStarted into a polished paragraph.

ABOUT_MISSION_PULL_QUOTE_NAME → business.ownerName

HOME_STANDARD_PULL_QUOTE_NAME → business.ownerName

HERO_SUBHEADLINE → Blend hero.slogan + hero.subheadline from intake.

story.usp indices: HOME_VALUE_TILE_1..3 and WHY_CHOOSE_* map to story.usp[0], [1], [2] respectively.

HOME_VALUE_TILE_4..6 → Mix story.credentials, story.guarantee, and entries from story.values[].

ABOUT_VALUE_TILE_* → Prefer story.values[0..] then USPs/credentials to fill six tiles.

HERO_PROOF / chips: Use location.reviewRating, location.reviewCount, story.yearsExperience, business.yearFounded, technical.contactResponseTime when present; substitute plausible professional defaults if missing.

## REQUIRED TOKENS (complete list — output ALL)

${REQUIRED_TOKENS}`;

/**
 * Make: newlines → space, then strip backslash chars (otherwise "\municipal",
 * "\extension", "\my dad" corrupt JSON bodies when Make merges intake).
 * Inner `\\\\` is how Make expresses a literal backslash in replace().
 */
const Rn = (p) =>
  "{{replace(replace(" + p + '; newline; " "); "\\\\"; " " )}}';

const userContent = `TIER: {{1.package}}
SITE_URL: https://{{3.github_repo}}.netlify.app

BUSINESS LEGAL NAME: ${Rn("1.business.legalName")}
BUSINESS PUBLIC NAME (header): ${Rn("1.business.publicName")}
OWNER NAME: ${Rn("1.business.ownerName")}
PHONE: ${Rn("1.business.phone")}
EMAIL: ${Rn("1.business.email")}
ADDRESS LINE 1: ${Rn("1.business.address")}
CITY: ${Rn("1.business.city")}
STATE: ${Rn("1.business.state")}
ZIP: ${Rn("1.business.zip")}
YEAR FOUNDED: ${Rn("1.business.yearFounded")}
BRAND PRIMARY: ${Rn("1.business.brandPrimary")}
BRAND ACCENT: ${Rn("1.business.brandAccent")}
BRAND COLORS: ${Rn("1.business.brandColors")}
LICENSE FOOTER LINE: ${Rn("1.business.licenseFooterLine")}
LOGO CHOICE: ${Rn("1.business.logo.choice")}
LOGO LINK: ${Rn("1.business.logo.link")}
LOGO FILE NAME: ${Rn("1.business.logo.fileName")}
LOGO URL (hosted): ${Rn("1.business.logoUrl")}

SLOGAN: ${Rn("1.hero.slogan")}
SUBHEADLINE: ${Rn("1.hero.subheadline")}

PRIMARY TRADE: ${Rn("1.services.primaryTrade")}
EMERGENCY SERVICE: ${Rn("1.services.emergency")}
SERVICE 1 NAME: ${Rn("1.services.service1.name")}
SERVICE 1 DESC: ${Rn("1.services.service1.desc")}
SERVICE 2 NAME: ${Rn("1.services.service2.name")}
SERVICE 2 DESC: ${Rn("1.services.service2.desc")}
SERVICE 3 NAME: ${Rn("1.services.service3.name")}
SERVICE 3 DESC: ${Rn("1.services.service3.desc")}
OTHER SERVICES NOTE: ${Rn("1.services.otherServices")}

SEO PRIMARY KEYWORD 1: ${Rn("1.seo.primaryKeywords[0]")}
SEO PRIMARY KEYWORD 2: ${Rn("1.seo.primaryKeywords[1]")}
SEO PRIMARY KEYWORD 3: ${Rn("1.seo.primaryKeywords[2]")}

PRIMARY CITY: ${Rn("1.location.primaryCity")}
SERVICE CITIES: ${Rn("1.location.serviceCities")}
SERVICE ZIPS: ${Rn("1.location.serviceZips")}
GBP: ${Rn("1.location.gbp")}
GBP LINK: ${Rn("1.location.gbpLink")}
REVIEW RATING: ${Rn("1.location.reviewRating")}
REVIEW COUNT: ${Rn("1.location.reviewCount")}

YEARS EXPERIENCE: ${Rn("1.story.yearsExperience")}
WHY STARTED: ${Rn("1.story.whyStarted")}

USP 1 TITLE: ${Rn("1.story.usp[0].title")}
USP 1 DETAIL: ${Rn("1.story.usp[0].detail")}
USP 2 TITLE: ${Rn("1.story.usp[1].title")}
USP 2 DETAIL: ${Rn("1.story.usp[1].detail")}
USP 3 TITLE: ${Rn("1.story.usp[2].title")}
USP 3 DETAIL: ${Rn("1.story.usp[2].detail")}

PROCESS STEP 1: ${Rn("1.story.process.step1")}
PROCESS STEP 2: ${Rn("1.story.process.step2")}
PROCESS STEP 3: ${Rn("1.story.process.step3")}

STORY VALUES: ${Rn("1.story.valuesJoined")}
CREDENTIALS: ${Rn("1.story.credentials")}
GUARANTEE: ${Rn("1.story.guarantee")}

HERO URL (hosted): ${Rn("1.photos.heroUrl")}
GALLERY URLS (hosted): ${Rn("1.photos.galleryUrlsJoined")}
TEAM URLS (hosted): ${Rn("1.photos.teamUrlsJoined")}
TRUCK URLS (hosted): ${Rn("1.photos.truckUrlsJoined")}
ALT HERO: ${Rn("1.photos.altHero")}
ALT TEAM: ${Rn("1.photos.altTeam")}
ALT TRUCK: ${Rn("1.photos.altTruck")}
ALT GALLERY: ${Rn("1.photos.altGallery")}
PHOTO NOTE: ${Rn("1.photos.note")}

TESTIMONIAL 1 NAME: ${Rn("1.testimonials[0].name")}
TESTIMONIAL 1 CITY: ${Rn("1.testimonials[0].city")}
TESTIMONIAL 1 TEXT: ${Rn("1.testimonials[0].text")}
TESTIMONIAL 2 NAME: ${Rn("1.testimonials[1].name")}
TESTIMONIAL 2 CITY: ${Rn("1.testimonials[1].city")}
TESTIMONIAL 2 TEXT: ${Rn("1.testimonials[1].text")}

PLANNED SITE URL: ${Rn("1.technical.plannedSiteUrl")}
HAS DOMAIN: ${Rn("1.technical.hasDomain")}
DOMAIN NAME: ${Rn("1.technical.domainName")}
DOMAIN PREFERENCES: ${Rn("1.technical.domainPreferences")}
HAS EXISTING SITE: ${Rn("1.technical.hasExistingSite")}
EXISTING URL: ${Rn("1.technical.existingUrl")}
CONTACT RESPONSE TIME: ${Rn("1.technical.contactResponseTime")}
PREVIEW EMAIL: ${Rn("1.technical.previewEmail")}
NOTES: ${Rn("1.technical.notes")}

Generate the complete token map JSON. Output only the JSON object.`;

const body = {
  model: "claude-sonnet-4-5-20250929",
  max_tokens: 24000,
  system,
  messages: [{ role: "user", content: userContent }],
};

const out = path.join(__dirname, "..", "claude-starter-token-map.request.json");
fs.writeFileSync(out, JSON.stringify(body, null, 2), "utf8");
console.log("Wrote", out, "keys in required:", REQUIRED_TOKENS.split(", ").length);
