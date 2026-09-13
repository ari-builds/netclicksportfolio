# NETCLICKS MEMORY (single source of truth)

Read this fully at the start of every session. It captures the business, the brand, what has been done, the current state, and what is next. Co-authored with Ari, updated as work lands.

## Business

- NetClicks by Ari. Founder Ariana, goes by Ari. Solo. Tagline: Simple. Honest. Effective. It is not a slogan, it is how we operate.
- TWO equal first-class revenue lanes:
  - Lane 1: Websites & Apps for local/small businesses (web, e-comm, SEO, maintenance, apps).
  - Lane 2: Lead Gen + Outreach (scrape qualified leads, personalized outreach on behalf of the client, follow-up sequences, live client dashboards).
  - Plus: result based ads for service companies doing high ticket jobs. We ONLY earn when the client earns. Run ads for the right industries, not open web targeting.
- Lead QC: we deliver QUALIFIED leads (real buyers), not junk volume. Cite stats as "qualified".
- Positioning: only work with ambitious owners who want to grow, not people looking for the cheapest option.
- Offers: fixed price + clear scope, money-back satisfaction guarantee (all terms met on client side), month-to-month/cancel anytime, client owns domain/content/accounts, free discovery call (cal.com/netclicksbyari), free website audit as lead magnet.
- Contact: netclicksbyari@gmail.com, +1 (978) 496-5735.

## Verified stats (may be cited / shown)

- 422 qualified leads generated in the first 2 weeks.
- 8 clients onboarded in 2 weeks (6 official, 2 onboarding).
- 50+ businesses worked with overall.

## NOT real / do NOT cite as client results

- "3.2x ROAS", "Lighthouse 98/100", "+240% traffic", "0.8s load". These are illustrative demo placeholders only. If used, label as illustrative.

## Brand / visual guardrails

- Gradient: cyan #00F2FF -> violet #8B5CF6 -> pink #F472B6 (Tailwind: `from-[#00F2FF] via-[#8B5CF6] to-[#F472B6]`). Indigo/purple anchor.
- Fonts: Syne (display/headings, now available as `font-syne` utility) + Inter (body).
- Dark cinematic, 3D scroll anims, word-by-word reveal on scroll, aurora/gradient bg, film grain, marquee, system-status ticker.
- Must NEVER look AI-generated. Hide all 21st.dev/vercel/lovable tells. No AI-words in copy.
- Voice in copy: plain, honest, direct, contractions, short sentences, NO em dashes, NO comparing ourselves to other agencies.
- Founder note now signs as Ari (no full signature close line currently).

## Repos & URLs

- Main repo: github.com/ari-builds/netclicksportfolio (branch main). Live: https://ari-builds.github.io/netclicksportfolio/. Deploy: GH Actions .github/workflows/deploy.yml (auto on push, ~40s).
- NetClicks local project: C:\Users\Arian\Desktop\netclicks-full
- Shay Crawford mirror repo: github.com/ari-builds/shay-crawford. Live: https://ari-builds.github.io/shay-crawford/. Local mirror: C:\Users\Arian\Desktop\shay-crawford (SSR content + assets local, Higgsfield auth SDK removed).
- Repairs N Moore mirror repo: github.com/ari-builds/repairs-n-moore. Live: https://ari-builds.github.io/repairs-n-moore/. Local clone: C:\Users\Arian\Desktop\repairs-n-moore. 4 flat SSR pages (index/services/work/contact) + assets/ + mobile.css. Cloned from https://repairs-n-moore.whop.site (TanStack SSR, dark theme #0b0d0a + lime #c8f53a, Barlow Condensed display + Outfit body, phone (501) 744-4138). Stripped Whop pixel/TSR/Cloudflare scripts; contact form rebuilt as vanilla JS that opens a prefilled sms: draft (original never posted to a backend). MOBILE PASS: hamburger full-screen menu, sticky bottom Call/Text bar (mobile only), body padding-safe, bigger page-title clamp, full-width hero CTAs. Do NOT revert mobile.css or the injected nav/bar markup. CONTACT FORM PHOTOS: the What needs doing textarea lives inside a flex .rnm-shell (styled like the site's own inputs — bg #0e120c, border, .7rem radius, lime outline on focus). A separate .rnm-tools row sits BELOW the textarea inside the same shell containing: the round lime + button (3.25rem, 3.5rem mobile, SVG plus) and a muted "Photos attach to your text." hint. Because the button is a flex sibling below the textarea it ALWAYS tracks the box bottom as the textarea grows — text can never be under it. AUTO-GROW: textarea resizes none + JS autogrow on input (scrollHeight, capped 14rem, internal scroll). FILE ATTACHMENT: iOS cannot inject photos into Messages from a webpage — the share sheet is the ONLY attach path (product limitation, not a bug; never promise autofill). Code keeps the ORIGINAL File refs in a picked[] array (never clears input.value, no DataTransfer — copies made iOS treat photos as generic files) and calls navigator.share({files,text}); before the sheet pops it swaps .rnm-hint text to "iPhone: tap Messages in the share sheet to send your photo with the text." (resets after 7s; AbortError = user cancelled, no navigation; other error = falls back to sms with photo-count note). Header Text/Call buttons are display:none under 768px (sticky bar covers them). Template scripts: C:\Users\Arian\AppData\Local\Temp\opencode\shell-form.mjs (runs on fresh transformed pages only — never on already-injected ones).

## Primary pages/routes (sitemap)

/ (home), /websites-apps, /lead-gen-outreach, /ads-content, /ai-automation. robots.txt + sitemap.xml in public/ (base: /netclicksportfolio).

## Tech stack (netclicks-full)

React 19 + Vite 8 + Tailwind 3 + motion (motion/react) + GH Pages. Components in src/components/. Motion helpers in src/components/motion/ (WordReveal, SectionTitle, Reveal, Magnetic, etc.). Service config in src/svc/ServiceConfig.js, RealWork.js (portfolio items). Navbar id anchors: Home, Websites, Lead Gen, Ads, AI, Why Us, Founder, FAQ.

## Performance work (done, deployed)

- opening.mp4 compressed 8.6MB -> 1.38MB (960x540 CRF28). poster-first lazy load via opening-poster.jpg (70KB). Video hidden until decoded/playing (videoOn fade-in) so first frames never flash over black. OpeningVideo.jsx.
- intro black overlay FIX (real fix, deployed 2026-09-01): the "dreams into reality" black flip in VideoOverlays.jsx was hardcoded at 4.99s on coarse timeupdate (250ms lag) so the baked zsky watermark showed right before it on mobile. Now FADE_TO_BLACK = 4.49s (0.5s earlier, exactly what Ari asked) and detection runs on requestAnimationFrame (per-frame, no lag). Text cue stays at 4.99s.
- iframes -> screenshot + click-to-load (LivePreview.jsx). Screenshots in public/screenshots/ (5 client sites + shay-crawford.jpg).
- AmbientParticles already lazy() code-split (884KB separate chunk, fine).
- robots.txt + sitemap.xml added.
- Base URL for assets in src paths: /netclicksportfolio/...

## Founder section (current state, deployed 2026-09-01, redesigned again same day)

Editorial Awwwards typography, full-bleed, scroll-scrub headline, no card / no avatar / no signature. Copy (final, approved):
- Kicker: A NOTE FROM THE FOUNDER (gradient hairline + spaced caps)
- Headline (clamp up to 8.5rem Syne BOLD 700 (NOT extrabold), leading 0.92, tracking -0.02em to exactly match the intro-video overlay text in VideoOverlays.jsx, gradient on line 2): line1 "I built NetClicks" line2 "by Ari for the ambitious ones."
- Tagline: "Digital systems that get you noticed."
- Services as editorial index rows 01/02/03 with hairlines: "Websites that convert. / Lead gen that fills your calendar. / Ads that only get paid when you do."
- Guarantee: "We guarantee results. How good they get depends on how hard you work for it."
- Implementation: FounderNote in src/components/NetClicksSections.jsx (useScroll/useTransform scrub + WordReveal rows). Section id="founder" kept.
- FONT FIX (important): Inter was loaded in index.html but NEVER applied (font-sans compiled to ui-sans-serif/system). Now tailwind.config.js sets fontFamily.sans = Inter (whole site) + fontFamily.syne = Syne (display). The whole site now renders in the intended brand fonts. Do NOT revert sans config.

## Shay integration into portfolio

- shay-crawford entry added to src/svc/RealWork.js (slug shay-crawford, "Shay Crawford Realty", Houston TX, url https://ari-builds.github.io/shay-crawford/, color #c5a059). Shows on WebsitesAppsPage; homepage ClientWork only shows first 4.

## Grand Ascension (credit repair) — SITE BUILT 2026-09-12

- Business: GRAND ASCENSION, Credit Repair Solutions. Founder: Jelinsky Alteus (Credit & Funding Consultant). Boston MA (617).
- Slogan: "Better Credit. Brighter Future." CTA keyword: text the word CREDIT to 617-639-7975 (free 30-min consult). Direct phone (617) 639-7775. Email grandascensionllc@gmail.com.
- Packages: Starter/Credit Analysis $200, Fresh Start/Dispute $450 (removes up to 10 hard inquiries), Complete Repair $750. Disputes: late payments, collections, repossessions, closed accounts, hard inquiries. Offers debt validation letters + written improvement plan. Funding assistance available (self-described).
- Brand colors: dark base + GOLD (#d4af37 / #e6c15c) accent + purple (#7a5cd6) secondary. Fonts swapped: Playfair Display (display) + Outfit (body). Hero uses dispute-strategy flyer.
- 5 photos came from the Telegram bot uploads/ pipeline (vision-analyzed at 320-512px to beat Groq free-tier ITPM/OTPM limits; model qwen/qwen3.8-27b, max_tokens 280 — the decommissioned llama-3.2-11b-vision-preview is DEAD + Groq has NO vision in its model list; NEVER use it again).
- You brought flyers (pricing/founder/5-reasons/collections/dispute-strategy) = sections: hero, stats, what we dispute, packages (3 price cards), how it works (3 steps), our materials, founder about, contact w/ sms form.
- REPO/site: github.com/ari-builds/grand-ascension → https://ari-builds.github.io/grand-ascension/. Built from the approved blueprint: 4 flat pages, dark+gold, sticky bottom Call|Text mobile bar, hamburger menu, .rnm-shell sms form (KEEP the keyword line "Text CREDIT" as the main CTA in nav/footer/contact — it is the client's funnel). Local copy: C:\Users\Arian\Desktop\grand-ascension.
- NOTE: area/hours/address/license NOT verified yet; default to what flyers actually say only. Confirm before adding claims Ari hasn't confirmed.
- PREMIUM/OPTIMIZATION PASS (2026-09-12, pushed, live): WebP images + real width/height + lazy-load + hero fetchpriority/preload, JSON-LD FinancialService schema (phone, packages, area served "Boston, MA" - FLAG if wrong area), OG/canonical/theme-color on all 4 pages, favicon = credit card emoji, home "See all materials" desktop link restored (see-all-desktop), hero h1 gold underline + Safari text-fill fix, label CSS cleaned, card/price hover lift, contact page decluttered (Calendly inline embed primary, removed duplicated steps), disclaimer footer. COLOR SCHEME UNTOUCHED - plan pending Ari's pick (Route A gold-only vs Route B gold+purple).
- POLISH PASS (2026-09-12, commit 6cbd2fd, pushed, LIVE): hamburger rebuilt as compact premium full-screen menu (3rem 44px+ tap target, hairline separators, brand row + close, tight CTAs, body scroll lock); step numbers re-spaced (margin-bottom .9rem, h3/p margins) so 1/2/3 never touch text; work-grid images object-fit:contain on 17rem boxes (entire flyers visible, letterboxed); ALL three "Start This Package" buttons now gold (was ghost except $450) + "Most popular" badge on the Fresh Start card; NEW chatbot widget assets/chat.js + CSS on all 4 pages: floating "Ask us anything" bubble sits above the mobile bar, scripted FAQ keyword-matching (pricing/disputes/timeline/consult/text/contact/founder), 3-step screener (name -> phone -> what's on report) ending in Calendly booking + prefilled SMS "CREDIT" handoff, no backend/no API key client-side.
- LIGHT PREMIUM THEME (2026-09-12, pushed, LIVE): whole site switched to warm ivory (#faf7f1) + white cards/price cards + gold (#b8892e/#9c7622), gradients minimized (hero tint only, thin gold price-card top rule instead of gradient, flat buttons), soft shadows for depth, dark footer (#16130e) kept as premium anchor. theme-color meta + Calendly embed colors matched (primary b8892e / bg faf7f1).
- CHAT WIDGET REAL BUG + BOTTOM BAR REMOVED (2026-09-12, pushed, LIVE, headless-verified): chat.js build() appended shell.firstChild (button only) so the panel never existed in DOM + it only subscribed to DOMContentLoaded (late-loading deferred script = widget silently vanishes). Fixed: appendChild(shell) + build immediately when readyState != "loading". Verified with a jsdom click test (open=true, greeting+5 chips, no JS errors; test harness in Temp\opencode\box\test_chat2.js). MOBILE BOTTOM CALL/TEXT BAR (#rnmBar) removed entirely (HTML, inline script, CSS) at Ari's request; chat bubble now sits bottom:1.2rem. NOTE: user said "it looks like you didn't even make changes" was browser cache - always default to Ctrl+F5 before concluding a deploy failed.
- CRM KEYWORD + EM DASH + ABOUT/BLOG + SMARTER CHAT (2026-09-12, commit after 6cbd2fd, pushed, LIVE, headless-verified): EVERY sms link + contact form + chat.js handoff now opens SMS with body EXACTLY "CREDIT" (client's CRM filters on the keyword to screen scammers - do NOT compose custom message bodies). ALL em dashes removed site-wide (scan clean; use commas/periods/pipes). NEW about.html (Jelinsky's founder story, first-person, grammar-fixed from his text message copy) + blog.html ("Coming soon" teaser page). About + Blog added to desktop nav, mobile hamburger, and footer Site links on all pages; founder/about-grid section REMOVED from home page at Ari's request. Chat.js supercharged: full knowledge base (packages, disputes, process, timeline, funding assistance, founder story, jargon/law, blog teaser, guarantee honesty), refusal logic that NEVER accepts SSN/card/bank numbers (says so + hands off to consult), honest scoping (won't pull your report, won't guess scores, big finance decisions go to a human), small talk handling, and a "won't make one up" fallback that routes to free consult. Verified via jsdom: build, open, story answer, sensitive-data refusal + non-leak, unknown-question fallback, zero JS errors (Temp\opencode\box\test_chat3.js). About/blog pages carry schema/OG/canonical consistently.
- LEGAL PAGES + CHAT SMART-MODE HOOK (2026-09-12, commit efa869c, pushed, LIVE): added disclosures.html, privacy.html, terms.html (CROA consumer file rights summary, 3-day cancellation, no-charge-before-performed, not-affiliated, not-legal-advice, MA service area; privacy = no selling + no sensitive data via chat/text + STOP opt out + Calendly noted; terms = no guarantees + CREDIT keyword/TCPA express consent + STOP + MA governing law). Footer legal row links (Disclosures/Privacy/Terms) injected on ALL pages (index/services/work/contact/about/blog). chat.js now has var CHAT_ENDPOINT (default "") -> when set, free-form (non-guardrail) questions POST to the bot /site-chat endpoint and it falls back to the local keyword brain on failure; guardrails (sensitive/score/scope/small-talk/FAQ) still run client-side first. Verified headless (test_chat4.js): pricing FAQ, sensitive refusal no-leak, local fallback, story answer, zero fetch when endpoint empty. NOTE: known pre-existing og:image missing-slash bug on subpages (e.g. services.htmlassets/hero.jpg).
- PACKAGE DETAILS IN CHAT + SCREENER FIX (2026-09-12, commit dcd0e9d, pushed, LIVE, headless-verified): chat.js now has PACKAGES list checked BEFORE generic FAQ -> ask about Starter ($200 credit analysis = report review + written improvement plan + score analysis), Fresh Start ($450 dispute = everything in starter + remove up to 10 hard inquiries + dispute letters + personal strategy), or Complete Repair ($750 = everything in Fresh + debt validation letters + full dispute management + financial roadmap/funding) and it answers with the FULL breakdown + 3-day cancel + book button. Fixed a real bug: screener regex matched the word "start" inside "starter"/"fresh start" and hijacked package questions -> moved PACKAGES check before screener intent + used \bstart\b. Removed the unconfirmed "money-back guarantee per package" claim from GA-MEMORY (still an open question for Jelinsky). GA-MEMORY.md Packages section expanded to full detail (the AI brain does the same). Test hardened to assert last-bubble content per package.
- RECOMMEND + CREDIT REDIRECT (2026-09-12, commit 288e112, pushed, LIVE, headless-verified): package answers now include "Who it's for" per package, a recommendation hint (Starter -> Fresh Start step up, Complete if marks everywhere), and end with "Text the word CREDIT and a consultant texts you right there to see how they can help". Primary action button on ALL package + recommendation replies = "Text 'CREDIT'" (opens sms:+16176397975?&body=CREDIT); Book Free Consultation is secondary. New recommendation branch: "which package/recommend/what should I pick" -> "Quick way to think about it" summary + CREDIT redirect. Pricing chips now = the three package names so users drill into full detail. UX fixes: clearChips() removes stale chips when the user types again; greeting chips are guarded by body.dataset.engaged so late-rendering intro chips can't pop in after the user already sent a message. GA-MEMORY.md updated: AI brain must also recommend + hand off to the CREDIT thread (consult link only secondary) with per-stack recommendation shortcuts.
- MASSACHUSETTS REMOTE + PAY AFTER FINAL + 600 GUARANTEE + 3-DAY CANCEL + AREA TITLE FIX (commit db4e299, pushed, LIVE, headless-verified): areaServed across all pages + index.html title/og changed from "Boston, MA" to "Massachusetts". og:image missing-slash bug fixed on subpages (PAGENAME.htmlassets → /assets). "below" removed from greeting chip prompt. All chat.js package replies + pricing FAQ now include: no upfront payment (pay only after every dispute is finalized + final summary report delivered), 600 outcome guarantee (if score starts sub-600 and does not reach 600, client does not pay at all). New cancellation FAQ entry (3-day window before dispute letters go out, reach-out last day, written notice with name + package). New service-area FAQ (Massachusetts, fully remote/online). Disclosures.html + terms.html updated to match (CROA bullets rewritten, contracts/cancellation rewritten). GA-MEMORY.md updated with full payment/guarantee/cancellation facts + area and remote scope. A bot-side 413 fix (assistant.py) was also deployed (see below).
- CHIPS PRESENT + NUMBER + TAP AREAS (2026-09-12, commit 0b96cef, pushed, LIVE, headless-verified): "hi/hello/help" FAQ now declares chips:TOPICS and the FAQ-hit branch renders hit.f.chips, so "pick a topic below" is always followed by the actual buttons (this was reported broken). typing() now calls clearChips() when the bot starts replying, so on chip-tap the chips stay visible until the typing dots appear (no "reset/nothing happened" feel). EVERY "Text the word CREDIT" handoff line now names the number (to 617-639-7975) and the action buttons say "Text 'CREDIT' to 617-639-7975"; SMS button href still sms:+16176397975?&body=CREDIT. CSS: chips/action buttons got min-height ~2.5rem, centered content, :active tap color, inline-flex, wrap. Test now REAL-CLICKS chips ("What can be disputed", "Pricing & packages", "Book a consult" -> screener) and asserts the Text button href + number in text.
- SEPARATE GRAND ASCENSION BOT (made 2026-09-12, NOT yet token'd/deployed): C:\Users\Arian\Desktop\grand-ascension-bot\ = standalone Telegram bot + HTTP /site-chat endpoint sharing ONE brain (GA-MEMORY.md system prompt = brand facts + strict guardrails incl. NO em dashes, NO AI words, no SSN/card acceptance, no score guesses, quote only from memory). bot.py = single file: ThreadingHTTPServer (POST /site-chat, CORS locked to CORS_ORIGIN, /health) + python-telegram-bot (polling or webhook via WEBHOOK_URL; ALLOWED=comma IDs to restrict). SENSITIVE regex pre-filter refuses before any API call (never transmits SSN). ga-chatlog.json logs every msg/reply. Requirements: python-telegram-bot/job-queue, requests, python-dotenv. Deployment = Ari creates NEW bot token via @BotFather (NOT NetClicks bot), deploy to Render webhook mode (or local+cloudflared). SETUP.md walks through all of it. Website flip: set CHAT_ENDPOINT in assets/chat.js to the deployed /site-chat URL.
- POST-HERO-REDESIGN PASS (2026-09-13, commits 9cc7730..4c4038b, pushed, LIVE): hero rebuilt so the "Achieve a Grand Ascension" poster is always shown in FULL, never cropped - text-first on desktop (poster right, capped 400px), text-first stacked on mobile (poster below), plus site-wide fluid gutters clamp(1.5rem,6vw,3.25rem) so no content hugs the screen edge, a gentle fade-up entrance animation on the hero text block (prefers-reduced-motion safe), and a GLOBAL img rule (max-width 100%; height:auto) so no container can ever crop a photo on any page. Brand tagline changed site-wide (titles/OG/JSON-LD/header/footer/chat presence) to "Credit Consultant Solutions" per Jelinsky. Stats strip got a left inset. Fresh Start Dispute Package now lists "Challenge up to 5 negative accounts" (home, services, chat brain). Verified via pixel-level headless screenshots + vision that every photo renders full on every page. Banner/cache note: GA deploys often; interactions should always hard-refresh.
- PORTFOLIO INTEGRATION (2026-09-13, pushed, LIVE): Grand Ascension added to the NetClicks portfolio as a Websites demo. src/svc/RealWork.js gains slug "grand-ascension" (name "Grand Ascension", industry "Credit repair and consulting", location "Massachusetts", url https://ari-builds.github.io/grand-ascension/, color #b8892e to match its gold brand). Screenshot at public/screenshots/grand-ascension.jpg (720x1000, headless capture, consistent with the other 6 previews). Shows on WebsitesAppsPage; homepage ClientWork now PINS Grand Ascension first via featureGrandAscension() (grand-ascension -> next 3 in the list) alongside the barber/j-windows entry. NOTE: the "js-barber-shop" entry is actually the "I Do Windows" card (window cleaning, name/url already correct in RealWork.js since the rename); its screenshot public/screenshots/js-barber-shop.jpg is now the real I Do Windows site (idowindowsdemo.lovable.app, 720x1000) - the old J's Barber Shop blurry capture is gone.
- HYBRID BRAIN / PROVIDER FAILOVER (decided 2026-09-12, wired + smoke-tested): ask order = Groq free tier (PRIMARY) -> Gemini free tier (optional, GEMINI_API_KEY) -> GHL (optional, only if it exposes an OpenAI-compatible endpoint) -> honest human hand-off. Quota/429 on one provider automatically moves to the next. Groq key REUSED from netclicks-full/telegram-bot/.env (copied into grand-ascension-bot/.env, confirmed set, never printed). Model on this key is now named openai/gpt-oss-120b (llama-3.3-70b-versatile is 404/gone on the free key; assistant.py already used openai/gpt-oss-120b). CHAT_MODEL default = openai/gpt-oss-120b. Smoke test passed: real call answered pricing correctly from GA-MEMORY, sensitive input refused before API. Ari has NO separate Groq key and wants zero cost (free tier OK), and she DOES have a GHL bot - ask which kind (built-in AI Agent / marketplace chat widget / OpenAI-compatible endpoint it exposes) before wiring GHL fallback envs.
- LEGAL HEADCOUNT (get answers from Jelinsky before changing site claims): (1) states actually served (he's in Quincy MA; site says Boston area + JSON-LD areaServed Boston MA - confirm exact area/drive policy); (2) does he do remote nationwide or only MA/walk-ins; (3) exact payment timing (CROA says no charge before fully performed - confirm his practice matches); (4) funding assistance specifics; (5) money-back guarantee terms per package (chat says "each has its own" - confirm exact terms to put on the site); (6) whether he'll revisit states with credit repair licensing (CA/TX/CO/FL/GA/NV/UT/WA/MN/MD) before marketing nationally.

## Soleia Wellness (health & wellness recovery) - SITE BUILT 2026-09-13
- Client: Soleia Wellness. Services: red light therapy, infrared sauna, cold plunge, IV hydration, oxygen bar (+ hyperbaric oxygen), massage. Needs LOT of booking (booking flow is future work).
- Live: https://ari-builds.github.io/soleia-wellness/ (repo ari-builds/soleia-wellness, main, GH Pages via API POST pages). Local: C:\Users\Arian\Desktop\soleia-wellness.
- Design came from photos Ari sent to the bot: the oxygen-bar photo has the real SOLEIA wordmark + S mark (use as logo reference); IV lounge (beige/slate blue/dark wood/brass); massage chair (black/beige/silver); hyperbaric chamber (navy/white). NEW photo = PAINT SWATCHES on weathered wood: muted teal, pale blue, off-white, light gray, gray wood. That is the palette (serene spa, NOT gold-luxury). site.css vars: --teal #6b8f8c, --teal-deep #3f5f5c, --blue #a7bdc2, --bg #f6f4ef, --gold #b99a6b (tiny brass accents only). Fonts: Playfair Display + Outfit.
- Single-page site: hero (Light. Heat. Water. Oxygen.), services tape, 6 service cards, "Inside Soleia" gallery using the 4 real photos (assets/oxygen-bar.jpg, iv-lounge.jpg, massage-chair.jpg, oxygen-chamber.jpg), bookings-opening-soon section. NO phone/email/booking yet - PLACEHOLDERS by design. JSON-LD WellnessCenter.
- Vision analysis script: Temp\opencode\box\analyze_photos.py (qwen/qwen3.8-27b via Groq, resize 320px q85 for free-tier OTPM 1000; keep max_tokens ~220 and sleep 20s between calls).
- Need from Ari when ready: phone, email, address/service area, booking link (Calendly/Square/Mindbody), logo file for the S mark, real photos of red light/sauna/cold plunge if wanted, and whether pages/sections beyond the one-pager are needed.
- UI + INTERACTIVE PASS (commit b2ab11f, pushed, LIVE, jsdom-verified Temp\opencode\box\test_soleia.js): real SOLEIA logo extracted from the oxygen-bar photo (gold circular S emblem + SOLEIA + OXYGEN BAR) as assets/logo-mark.png (enhanced 3x upscale, on dark charcoal tile, used in header/footer). All 4 photos enhanced 2x + unsharp + contrast/color (assets/*-hd.jpg). NEW interactive booking (assets/book.js): service pills -> calendar month (past days locked) -> time slots (placeholders) -> name/phone/notes -> request saved to localStorage + "Add to my calendar" downloads a real .ics. Live summary panel updates as you click. UI polish: scroll-triggered fade-ups, breathing hero orb, gradient accent line on cards, sticky nav shadow, toast on save, mobile tuned. Booking requests currently only exist client-side (localStorage) - no backend; needs phone/email + a real booking provider (Calendly/Square/Mindbody) or a POST endpoint later.

## Telegram bot (in netclicks-full/telegram-bot/)

- BOOKING LINK (Grand Ascension, free 30-min): https://calendly.com/grandascensionllc/30min (stored in .env as BOOKING_LINK; bot has /link to show it, and "save link <url>" updates it from chat). Calendly is the PRIMARY CTA on the Grand Ascension site (nav, hero, packages, contact).
- FULL 2-WAY SYNC with opencode (set 2026-09-12):
  - Bot → opencode: bot.py writes every incoming message and every reply to telegram-bot/chatlog.json (JSONL; ts/kind=ari|bot/text). opencode reads this at the START of every session to know everything Ari chatted about. Do NOT delete it; it grows as our memory.
  - opencode → bot: assistant.py loads NETCLICKS-MEMORY.md into its system prompt FRESH on EVERY message (_system_prompt()). So anything opencode writes to memory is live in the bot immediately, no restart needed. The bot has full context — it knows NetClicks, the blueprint, all client sites, guardrails, and current builds.
  - /link command shows the booking link; inbound/outbound logging happens automatically in _guard + say().
- Purpose: command center, run the business by chatting with the bot.
- Python (venv in .venv): python-telegram-bot 21.10 + dotenv + requests.
- bot.py: JSON store data.json, owner auto-register on first /start, commands /start /help /lead /leads /status /follow /remind (Done buttons) /note /stats /goal /progress /outreach /reply /tglead /qualify /photos. Free text -> assistant. HTTP bridge POST /lead on 8080 (webhook mode for hosting). PHOTO PIPELINE: photo messages sent to the bot are downloaded into uploads/ as {ts}__{slug}.jpg (caption = filename) + recorded in data.json photos[]; /photos lists them. This is the approved way to get client photos into a site build when Ari's not at her PC — I read uploads/ from C:\Users\Arian\Desktop\netclicks-full\telegram-bot\uploads\ and copy into the site's assets. bot username: t.me/NetClicksbyAri_bot.
- assistant.py: Groq OpenAI-compatible tool calling on model openai/gpt-oss-120b (the only tool-call model on the key). 11 tools incl add_lead, followups, send_message_to_lead.
- Verified end to end with real Groq calls (lead creation, follow-up scheduling).
- STATUS: RUNNING LOCALLY right now (polling mode, HTTP bridge :8080). Token set in .env, verified via getMe (bot is @NetClicksbyAri_bot). Owner registered = 7964123849 (sent /start). 5 client photos already in uploads/ (the Grand Ascension flyers). /judge vision model = qwen/qwen3.8-27b with pre-resized images (Groq free tier limits ITPM 7000 / OTPM 1000; resize to ~320px, quality 85, max_tokens 280, sleep between calls). Next: deploy to always-on host (Render/Railway) webhook mode per telegram-bot/README.md.
- BOT CRASH FIX (2026-09-12): say() had a bug where it called ITSELF recursively (RecursionError on every reply = "bot not responding"). Fixed bot.py:334 to update.effective_message.reply_text(). Also found TWO bot processes running (getUpdates conflict risk) - killed both, restarted ONE instance detached via Start-Process (current PID in task manager), output -> bot.log / bot.log.err. Verify with Get-Process python and bot.log.err showing getUpdates 200 + no RecursionError.
- GHL (GoHighLevel): Ari has a 30-day free trial. Useful for client sites that WANT real forms + photos + 2-way SMS + automations (replaces the sms: workaround; form posts to GHL, owner notified, follow-up automations). Costs ~$97+/mo after trial. Does NOT give a Telegram token and does NOT host the static Pages clones. Decision pending: use GHL as the form backend for Repairs mirror vs keep free sms flow.
- .env is gitignored. Do not commit tokens.

## Git state notes

- .gitignore includes: node_modules/, dist/, .env*, .21st/, preview.log, public/videos/clips/, telegram-bot/.venv/, telegram-bot/data.json, telegram-bot/.env, telegram-bot/__pycache__/.
- CLAUDE-MASTER-PROMPT.md, CLAUDE-HANDOFF-BRIEF.md, CLAUDE-PROMPTS*.md, AUDIT-FINDINGS.md are untracked planning docs. Do not commit unless asked.
- Unreferenced/orphaned videos: public/videos/launch-demo.mp4 (2.7MB, tracked) and public/videos/clips/scene-1.mp4 (5.7MB, gitignored). Not removed without approval.

## Site format blueprint (ARI-APPROVED TEMPLATE for any business site)

Memorize this. When Ari asks for a website for ANY business, build exactly this format — swap brand name/colors/fonts/photos/copy per business, KEEP the layout structure and every mobile behavior. Reference = the Repairs N' Moore mirror.

DESIGN SYSTEM (swappable per brand):
- Dark base: bg ~#0b0d0a, alt card/section bg ~#0e120c, footer darker ~#080a07, muted text via CSS var, hairline borders (white at ~14% alpha). ONE bright accent (Repairs uses lime #c8f53a) for CTAs, kickers, numbers, focus outlines, phone number.
- Two fonts: display font (Barlow Condensed ~bold, wide tracking) for h1/h2/kickers/logo/phone; body sans (Outfit) small and muted in paragraphs. big type leading ~0.95.
- Buttons = pill (.btn): primary accent bg + dark text; ghost/outline for secondary. Rounded-2xl cards for content blocks.
- Every section: kicker (small spaced caps) + big display heading + content grid.

HOME LAYOUT (order top to bottom):
1. HEADER: sticky, blurred dark, left logo + name/est-tagline, desktop nav (md:flex) center/right, then right cluster = hamburger (only <768) + Text/Call pills (only >=768).
2. HERO: min-88vh, bg image + dark gradient (black from left fading out), content bottom-left: kicker (service area / tagline), massive display h1, short paragraph, 2 CTAs (Call = primary, secondary link).
3. STATS STRIP: hairline top/bottom, 2-col mobile -> 4-col, bold display items (Local / Family owned / Est. / Free estimates style).
4. SERVICES: kicker + display heading, responsive grid 1->2->3 cols, cards with h3 + muted paragraph, no icons needed.
5. WORK PREVIEW: header row = kicker + heading on left, ONE "See all work" link right that only shows >=768; below = image grid (1->2->3) with caption strips; then a SECOND full-width "See all work" link that only shows <768. RULE: exactly ONE "see all" visible per breakpoint (md+ top, <md bottom) - never a smushed pill on phones.
6. HOW IT WORKS: 3 steps, big accent numbers 01/02/03 + h3 + muted text, cards.
7. ABOUT: 2-col grid, image + kicker/headline/2 paragraphs, alt bg.
8. CONTACT: 2-col. Left = kicker + heading, huge display phone number in accent (tappable), Call + Text buttons. Right = the FORM.
9. FOOTER: 3 cols (logo + blurb / Visit links / Call or text with display phone), bottom mini copyright line.

CONTACT FORM PATTERN (reuse as-is, swap phone/values):
- Fields: Name, Phone, City (select from business area), big "What needs doing?" textarea.
- Textarea inside .rnm-shell: a bordered container styled exactly like the site inputs (accent outline on focus-within). Inside it: auto-grow textarea (resize:none + JS scrollHeight autogrow, cap 14rem) THEN a .rnm-tools flex row = round accent + attach button + muted hint text. The + is a FLEX SIBELING BELOW the textarea, never overlaid -> cannot ever cover text as the box grows.
- Attach = hidden multi-file input (image/*,video/*), thumbnails render below shell with per-thumb remove x.
- Submit: if photos picked -> navigator.share({files,text}) (the ONLY way iOS can attach - tap Messages in the sheet, show an on-screen "tap Messages" hint first; AbortError = do nothing; other error -> fall back). No photos -> plain prefilled sms:/tel: compose. No backend unless client has one (then POST /lead style).
- iOS RULE: never promise photo autofill into iMessage, it is impossible from a webpage.

MOBILE PRIORITIES (mobile must be BETTER than desktop):
- Hamburger opens full-screen overlay menu: giant display links, Call/Text buttons, close x; body scroll-locks.
- Sticky bottom bar (mobile only <768) = CALL | TEXT grid, body gets matching bottom padding so it never covers content. Header on mobile shows ONLY logo + hamburger (no Text/Call pills there).
- h1 uses clamp so titles dominate the screen; leading ~0.95.
- Hero CTAs + form submit go full-width; big tap targets (buttons >=3rem, phone >=display 3xl-4xl accent text).
- Stats 2-col. Service cards 1-col. Work grid 1-col (full-bleed images).

FLAT STATIC PAGES RULES (for clones):
- 4 pages: index.html, services.html, work.html, contact.html. Internal links = relative sibling .html. assets/ lives next to pages with relative paths; og/twitter image absolute to the live Pages URL.
- Strip SaaS framework runtime scripts; keep SSR HTML + compiled CSS + Google Fonts link. No backend needed.

Always ask/confirm the business's brand colors, fonts, phone, area, offer before building. Deliver dark + accent + this exact structure.

- Ari likes swears and short direct answers. Match her energy but stay professional in code.
- Never edit the deployed Shay site copy/CSS (kept 1:1 intentionally).
- Deploy = commit + push main (auto). Ask before big launches; small build-verify is fine.
- Prefer updating this MEMORY file whenever significant work lands so future sessions never forget.

## Pending / next

1. Soleia Wellness: waiting on Ari for phone, email, address/service area, and booking link so the placeholders become real. Then consider adding an actual booking flow and a services page.
2. Still waiting on Ari's answer: what is her GHL bot? (built-in AI agent / marketplace widget / OpenAI-compatible endpoint). Needed to wire GHL_FALLBACK_URL / GHL_API_KEY / GHL_MODEL. GHL is NOT free long-term and should stay a fallback only.
3. Optional extras: Google Search Console submission; fix the known og:image missing-slash bug on subpages (partially fixed in db4e299 but spot-check after next deploy).
4. NetClicks bot (business bot) is running locally with a new 413 fix in assistant.py (budgeted system prompt + user message cap + retry on 413). Two python processes appear (venv + system-python child) - benign, not spawning from bot.py code; restart if behavior changes.