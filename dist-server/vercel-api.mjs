// serverVercel.ts
import express2 from "express";

// serverApi.ts
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import {
  GoogleGenAI,
  ThinkingLevel,
  Type
} from "@google/genai";

// src/utils/seo.ts
var INDEXABLE_SITEMAP_ROUTES = [
  { route: "/", changefreq: "daily", priority: "1.0" },
  { route: "/app", changefreq: "daily", priority: "0.9" },
  { route: "/ai", changefreq: "weekly", priority: "0.8" },
  { route: "/about", changefreq: "weekly", priority: "0.8" },
  { route: "/founder", changefreq: "monthly", priority: "0.7" },
  { route: "/contact", changefreq: "monthly", priority: "0.7" },
  { route: "/client-policy", changefreq: "monthly", priority: "0.5" },
  { route: "/worker-policy", changefreq: "monthly", priority: "0.5" },
  { route: "/privacy", changefreq: "monthly", priority: "0.4" },
  { route: "/terms", changefreq: "monthly", priority: "0.4" }
];
function buildRobotsTxt(origin) {
  const cleanOrigin = origin.replace(/\/+$/, "");
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin",
    "Disallow: /profile",
    "Disallow: /hired-jobs",
    "Disallow: /login",
    "Disallow: /signup",
    "",
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    ""
  ].join("\n");
}
function buildSitemapXml(origin, lastmodDate = "2026-11-30") {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const urls = INDEXABLE_SITEMAP_ROUTES.map((item) => {
    const loc = `${cleanOrigin}${item.route === "/" ? "/" : item.route}`;
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmodDate}</lastmod>`,
      `    <changefreq>${item.changefreq}</changefreq>`,
      `    <priority>${item.priority}</priority>`,
      "  </url>"
    ].join("\n");
  }).join("\n");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    ""
  ].join("\n");
}

// src/data/services.ts
var CORE_SERVICES = [
  {
    id: "plumber",
    nameEn: "Plumber",
    nameUr: "\u067E\u0644\u0645\u0628\u0631",
    tagline: "Fix leaking taps, blocked sinks, water motors, pipes & bathroom fittings",
    taglineUr: "\u0644\u06CC\u06A9 \u0646\u0644\u06A9\u06D2\u060C \u0628\u0646\u062F \u0633\u0646\u06A9\u060C \u0648\u0627\u0679\u0631 \u0645\u0648\u0679\u0631\u060C \u067E\u0627\u0626\u067E \u0627\u0648\u0631 \u0628\u0627\u062A\u06BE \u0631\u0648\u0645 \u0641\u0679\u0646\u06AF \u06A9\u06CC \u0645\u0631\u0645\u062A",
    typicalRangeLabel: "Rs. 800 \u2013 3,500",
    suggestedStartPrice: 1200,
    imageUrl: "/src/assets/images/service_plumbing_craft_1795509895343.webp",
    quickTasks: [
      "Leaking tap or mixer repair",
      "Sink / floor drain unblocking",
      "Water motor or tank valve check",
      "Toilet flush / cistern repair",
      "New pipe joint or fitting install"
    ]
  },
  {
    id: "carpenter",
    nameEn: "Carpenter",
    nameUr: "\u0628\u0691\u06BE\u0626\u06CC",
    tagline: "Repair door locks, cabinet hinges, wardrobes, shelves & wooden furniture",
    taglineUr: "\u062F\u0631\u0648\u0627\u0632\u06D2 \u06A9\u06D2 \u062A\u0627\u0644\u06D2\u060C \u0627\u0644\u0645\u0627\u0631\u06CC \u06A9\u06D2 \u0642\u0628\u0636\u06D2\u060C \u0634\u06CC\u0644\u0641 \u0627\u0648\u0631 \u0644\u06A9\u0691\u06CC \u06A9\u06D2 \u0641\u0631\u0646\u06CC\u0686\u0631 \u06A9\u0627 \u06A9\u0627\u0645",
    typicalRangeLabel: "Rs. 1,000 \u2013 4,500",
    suggestedStartPrice: 1500,
    imageUrl: "/src/assets/images/service_carpentry_craft_1795509896355.webp",
    quickTasks: [
      "Door lock or handle replacement",
      "Cabinet hinge & drawer alignment",
      "Bed frame / chair joint tightening",
      "Wall shelf or curtain rod mounting",
      "Custom wood trim or door planing"
    ]
  },
  {
    id: "cleaner",
    nameEn: "House Cleaning",
    nameUr: "\u06AF\u06BE\u0631 \u06A9\u06CC \u0635\u0641\u0627\u0626\u06CC",
    tagline: "Deep-clean bedrooms, kitchens, washrooms, windows, carpets & sofas",
    taglineUr: "\u06A9\u0645\u0631\u0648\u06BA\u060C \u06A9\u0686\u0646\u060C \u0628\u0627\u062A\u06BE \u0631\u0648\u0645\u060C \u06A9\u06BE\u0691\u06A9\u06CC\u0648\u06BA\u060C \u0635\u0648\u0641\u0648\u06BA \u0627\u0648\u0631 \u0642\u0627\u0644\u06CC\u0646 \u06A9\u06CC \u0645\u06A9\u0645\u0644 \u0635\u0641\u0627\u0626\u06CC",
    typicalRangeLabel: "Rs. 1,200 \u2013 5,000",
    suggestedStartPrice: 1800,
    imageUrl: "/src/assets/images/service_home_cleaning_1795509896433.webp",
    quickTasks: [
      "Full living & bedroom sweeping + mopping",
      "Kitchen counter, stove & tile degreasing",
      "Bathroom & washroom deep scrub",
      "Window glass & grill dusting",
      "Sofa / carpet vacuuming"
    ]
  },
  {
    id: "ironer",
    nameEn: "Ironman & Pressing",
    nameUr: "\u0627\u0633\u062A\u0631\u06CC \u0648\u0627\u0644\u0627",
    tagline: "Get shirts, suits, shalwar kameez & curtains neatly steam-pressed at home",
    taglineUr: "\u06AF\u06BE\u0631 \u0628\u06CC\u0679\u06BE\u06D2 \u0642\u0645\u06CC\u0636 \u0634\u0644\u0648\u0627\u0631\u060C \u0633\u0648\u0679 \u0627\u0648\u0631 \u067E\u0631\u062F\u0648\u06BA \u06A9\u06CC \u0645\u0639\u06CC\u0627\u0631\u06CC \u0627\u0633\u062A\u0631\u06CC \u0627\u0648\u0631 \u062A\u06C1\u06C1 \u0628\u0646\u062F\u06CC",
    typicalRangeLabel: "Rs. 500 \u2013 2,000",
    suggestedStartPrice: 700,
    quickTasks: [
      "Up to 15 everyday shirts & trousers",
      "Shalwar kameez & delicate cotton press",
      "Formal suits / abaya steam press",
      "Bedsheets, pillowcases & curtains",
      "Same-day urgent bundle press"
    ]
  },
  {
    id: "electrician",
    nameEn: "Electrician",
    nameUr: "\u0627\u0644\u06CC\u06A9\u0679\u0631\u06CC\u0634\u0646",
    tagline: "Install fans, repair switchboards, fix breaker trips & inspect UPS wiring",
    taglineUr: "\u067E\u0646\u06A9\u06BE\u06D2\u060C \u0633\u0648\u0626\u0686 \u0628\u0648\u0631\u0688\u060C \u0628\u0631\u06CC\u06A9\u0631 \u0679\u0631\u067E\u0646\u06AF\u060C \u06CC\u0648 \u067E\u06CC \u0627\u06CC\u0633 \u0648\u0627\u0626\u0631\u0646\u06AF \u0627\u0648\u0631 \u0644\u0627\u0626\u0679\u0633 \u06A9\u06CC \u062A\u0646\u0635\u06CC\u0628",
    typicalRangeLabel: "Rs. 800 \u2013 3,500",
    suggestedStartPrice: 1200,
    quickTasks: [
      "Ceiling fan or exhaust installation",
      "Switchboard / socket replacement",
      "Breaker tripping & short-circuit check",
      "UPS / inverter wiring inspection",
      "LED lights & chandelier mounting"
    ]
  },
  {
    id: "ac_repair",
    nameEn: "AC & Appliance",
    nameUr: "\u0627\u06D2 \u0633\u06CC \u0645\u0631\u0645\u062A",
    tagline: "Service split ACs, refill cooling gas, fix leaks, fridges & washing machines",
    taglineUr: "\u0627\u0633\u067E\u0644\u0679 \u0627\u06D2 \u0633\u06CC \u0633\u0631\u0648\u0633\u060C \u06AF\u06CC\u0633 \u0686\u06CC\u06A9\u060C \u067E\u0627\u0646\u06CC \u06A9\u06CC \u0644\u06CC\u06A9\u062C\u060C \u0641\u0631\u06CC\u062C \u0627\u0648\u0631 \u0648\u0627\u0634\u0646\u06AF \u0645\u0634\u06CC\u0646 \u06A9\u06CC \u0645\u0631\u0645\u062A",
    typicalRangeLabel: "Rs. 1,500 \u2013 5,500",
    suggestedStartPrice: 2e3,
    quickTasks: [
      "Split AC indoor + outdoor pressure wash",
      "AC cooling & gas pressure check",
      "AC water leakage drain clearing",
      "Washing machine spin / drain check",
      "Refrigerator thermostat / cooling check"
    ]
  }
];
var OTHER_SERVICE_DEF = {
  id: "other",
  nameEn: "Other Service",
  nameUr: "\u062F\u06CC\u06AF\u0631 \u062E\u062F\u0645\u0627\u062A",
  tagline: "Painter, mason, welder, gardener, movers, pest control or your custom service",
  taglineUr: "\u067E\u06CC\u0646\u0679\u0631\u060C \u0645\u0633\u062A\u0631\u06CC\u060C \u0648\u06CC\u0644\u0688\u0631\u060C \u0645\u0627\u0644\u06CC\u060C \u0634\u0641\u0679\u0646\u06AF\u060C \u067E\u06CC\u0633\u0679 \u06A9\u0646\u0679\u0631\u0648\u0644 \u06CC\u0627 \u06A9\u0648\u0626\u06CC \u0628\u06BE\u06CC \u06A9\u0633\u0679\u0645 \u0633\u0631\u0648\u0633",
  typicalRangeLabel: "Rs. 800 \u2013 6,000",
  suggestedStartPrice: 1200,
  quickTasks: [
    "On-site inspection & repair work",
    "Material / fixture installation",
    "Full maintenance & cleanup",
    "Urgent single-visit fix"
  ]
};
var LEGACY_EXTRA_SERVICES = [
  {
    id: "painter",
    nameEn: "Painter",
    nameUr: "\u067E\u06CC\u0646\u0679\u0631",
    tagline: "Wall touch-ups, dampness priming, doors & full room coats",
    typicalRangeLabel: "Rs. 1,500 \u2013 8,000",
    suggestedStartPrice: 2500,
    quickTasks: [
      "Single wall / damp patch touch-up",
      "Full bedroom or lounge repaint",
      "Wooden door or gate enamel coat",
      "Wall putty & crack filling",
      "Ceiling whitewash / weather shield"
    ]
  },
  {
    id: "handyman",
    nameEn: "General Handyman",
    nameUr: "\u0639\u0627\u0645 \u0645\u0631\u0645\u062A",
    tagline: "Drilling, TV mounting, minor fixes & multi-task home jobs",
    typicalRangeLabel: "Rs. 700 \u2013 2,500",
    suggestedStartPrice: 1e3,
    quickTasks: [
      "TV wall bracket or mirror mounting",
      "Doorbell, hook & hardware drilling",
      "Flat-pack furniture assembly",
      "Window mesh / weatherstrip repair",
      "Multiple small household fixes"
    ]
  }
];
var SERVICE_CATALOG = [...CORE_SERVICES, OTHER_SERVICE_DEF];
var ALL_KNOWN_SERVICES = [
  ...CORE_SERVICES,
  ...LEGACY_EXTRA_SERVICES,
  OTHER_SERVICE_DEF
];
var SERVICE_BY_ID = ALL_KNOWN_SERVICES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {}
);

// src/utils/kaamLogic.ts
var OCCASION_THEME_IDS = [
  "simple",
  "christmas",
  "iqbal_day",
  "quaid_day",
  "basant",
  "eid",
  "independence_day"
];
var OCCASION_THEMES = {
  simple: {
    id: "simple",
    nameEn: "Simple",
    nameUr: "\u0633\u0627\u062F\u06C1",
    occasionDateEn: "Standard Clean Look",
    occasionDateUr: "\u0645\u0639\u06CC\u0627\u0631\u06CC \u0633\u0627\u062F\u06C1 \u0688\u06CC\u0632\u0627\u0626\u0646",
    taglineEn: "Clean signature #045a3e emerald design with zero seasonal banners.",
    taglineUr: "\u0628\u063A\u06CC\u0631 \u06A9\u0633\u06CC \u062A\u06C1\u0648\u0627\u0631 \u06A9\u06CC \u0633\u062C\u0627\u0648\u0679 \u06A9\u06D2 \u0635\u0627\u0641 \u0627\u0648\u0631 \u0633\u0627\u062F\u06C1 \u0688\u06CC\u0632\u0627\u0626\u0646\u06D4",
    visualSummaryEn: "No floating visuals or festival overlays",
    bannerHeadlineEn: "",
    bannerHeadlineUr: "",
    dashboardHeadingEn: "Admin Safety & CNIC Verification Dashboard",
    dashboardSubtitleEn: "Review CNIC uploads before approving registrations, resolve customer-worker disputes, and manage authorized safety moderators.",
    primaryHex: "#045a3e",
    secondaryHex: "#056d4b",
    surfaceHex: "#fafaf9",
    bannerBgHex: "#045a3e",
    motif: "none",
    swatches: ["#045a3e", "#fafaf9", "#0f172a"]
  },
  christmas: {
    id: "christmas",
    nameEn: "Christmas",
    nameUr: "\u06A9\u0631\u0633\u0645\u0633",
    occasionDateEn: "December 25 \xB7 Festive Season",
    occasionDateUr: "\u06F2\u06F5 \u062F\u0633\u0645\u0628\u0631 \xB7 \u06A9\u0631\u0633\u0645\u0633",
    taglineEn: "Warm holly-crimson & evergreen pine accents with winter snowflake warmth.",
    taglineUr: "\u0633\u0631\u062E \u0627\u0648\u0631 \u06AF\u06C1\u0631\u06D2 \u0633\u0628\u0632 \u0631\u0646\u06AF\u0648\u06BA \u06A9\u06D2 \u0633\u0627\u062A\u06BE \u06A9\u0631\u0633\u0645\u0633 \u06A9\u06CC \u062E\u0648\u0634\u06CC\u0627\u06BA\u06D4",
    visualSummaryEn: "Drifting snowfall, pine wreath & twinkling lights",
    bannerHeadlineEn: "Merry Christmas \xB7 Warm wishes from the entire Kaam community",
    bannerHeadlineUr: "\u06A9\u0631\u0633\u0645\u0633 \u0645\u0628\u0627\u0631\u06A9 \xB7 \u06A9\u0627\u0645 \u06A9\u0645\u06CC\u0648\u0646\u0679\u06CC \u06A9\u06CC \u062C\u0627\u0646\u0628 \u0633\u06D2 \u0646\u06CC\u06A9 \u062A\u0645\u0646\u0627\u0626\u06CC\u06BA",
    dashboardHeadingEn: "Christmas Edition \xB7 Admin Console",
    dashboardSubtitleEn: "Festive evergreen and holly-crimson workspace across CNIC checks, worker badges, disputes, and support.",
    primaryHex: "#166534",
    secondaryHex: "#b91c1c",
    surfaceHex: "#fcfaf7",
    bannerBgHex: "#7f1d1d",
    motif: "snowflakes",
    swatches: ["#166534", "#b91c1c", "#fcfaf7"]
  },
  iqbal_day: {
    id: "iqbal_day",
    nameEn: "Iqbal Day",
    nameUr: "\u06CC\u0648\u0645\u0650 \u0627\u0642\u0628\u0627\u0644",
    occasionDateEn: "November 9 \xB7 Allama Muhammad Iqbal",
    occasionDateUr: "\u06F9 \u0646\u0648\u0645\u0628\u0631 \xB7 \u06CC\u0648\u0645\u0650 \u0648\u0644\u0627\u062F\u062A\u0650 \u0639\u0644\u0627\u0645\u06C1 \u0627\u0642\u0628\u0627\u0644\u0612",
    taglineEn: "Heritage forest emerald and antique Shaheen gold honoring dignity of craft.",
    taglineUr: "\u0634\u0627\u06C1\u06CC\u0646\u0650 \u0627\u0642\u0628\u0627\u0644\u0612 \u0627\u0648\u0631 \u0645\u062D\u0646\u062A \u06A9\u06CC \u0639\u0638\u0645\u062A \u06A9\u06D2 \u0646\u0627\u0645 \u0633\u0646\u06C1\u0631\u06CC \u0627\u0648\u0631 \u0633\u0628\u0632 \u062A\u06BE\u06CC\u0645\u06D4",
    visualSummaryEn: "Soaring Shaheen falcon & rotating Shamsa motif",
    bannerHeadlineEn: "Iqbal Day Tribute \xB7 Honoring Khudi, craftsmanship & honest work",
    bannerHeadlineUr: "\u06CC\u0648\u0645\u0650 \u0627\u0642\u0628\u0627\u0644\u0612 \xB7 \u062E\u0648\u062F\u06CC\u060C \u0645\u062D\u0646\u062A \u0627\u0648\u0631 \u06C1\u0646\u0631 \u06A9\u06CC \u0639\u0638\u0645\u062A \u06A9\u0648 \u0633\u0644\u0627\u0645",
    dashboardHeadingEn: "Iqbal Day Edition \xB7 Admin Console",
    dashboardSubtitleEn: "Warm ivory parchment and antique gold styling celebrating Allama Iqbal Day across every dashboard view.",
    primaryHex: "#064e3b",
    secondaryHex: "#b45309",
    surfaceHex: "#fdfaf2",
    bannerBgHex: "#022c22",
    motif: "shaheen",
    swatches: ["#064e3b", "#b45309", "#fdfaf2"]
  },
  quaid_day: {
    id: "quaid_day",
    nameEn: "Quaid-e-Azam Day",
    nameUr: "\u06CC\u0648\u0645\u0650 \u0642\u0627\u0626\u062F\u0627\u0639\u0638\u0645\u0612",
    occasionDateEn: "December 25 \xB7 Unity, Faith, Discipline",
    occasionDateUr: "\u06F2\u06F5 \u062F\u0633\u0645\u0628\u0631 \xB7 \u0627\u062A\u062D\u0627\u062F\u060C \u062A\u0646\u0638\u06CC\u0645\u060C \u06CC\u0642\u06CC\u0646\u0650 \u0645\u062D\u06A9\u0645",
    taglineEn: "Sovereign Pakistan green, crisp white crescent & dignified gold accents.",
    taglineUr: "\u0642\u0627\u0626\u062F\u0627\u0639\u0638\u0645 \u0645\u062D\u0645\u062F \u0639\u0644\u06CC \u062C\u0646\u0627\u062D\u0612 \u06A9\u06D2 \u06CC\u0648\u0645\u0650 \u067E\u06CC\u062F\u0627\u0626\u0634 \u067E\u0631 \u0633\u0628\u0632 \u0648 \u0633\u0641\u06CC\u062F \u0642\u0648\u0645\u06CC \u0631\u0646\u06AF\u06D4",
    visualSummaryEn: "Waving Pakistan flag, crescent star & gold filigree",
    bannerHeadlineEn: "Quaid-e-Azam Day \xB7 Unity, Faith & Discipline across Pakistan",
    bannerHeadlineUr: "\u06CC\u0648\u0645\u0650 \u0642\u0627\u0626\u062F\u0627\u0639\u0638\u0645\u0612 \xB7 \u0627\u062A\u062D\u0627\u062F\u060C \u062A\u0646\u0638\u06CC\u0645 \u0627\u0648\u0631 \u06CC\u0642\u06CC\u0646\u0650 \u0645\u062D\u06A9\u0645",
    dashboardHeadingEn: "Quaid-e-Azam Day \xB7 Admin Console",
    dashboardSubtitleEn: "Sovereign green and gold tribute honoring the Founder of the Nation across all moderation queues.",
    primaryHex: "#01411c",
    secondaryHex: "#a16207",
    surfaceHex: "#f5faf6",
    bannerBgHex: "#01411c",
    motif: "crescent_star",
    swatches: ["#01411c", "#a16207", "#f5faf6"]
  },
  basant: {
    id: "basant",
    nameEn: "Basant",
    nameUr: "\u0628\u0633\u0646\u062A \u0628\u06C1\u0627\u0631",
    occasionDateEn: "Spring Kite Festival",
    occasionDateUr: "\u062C\u0634\u0646\u0650 \u0628\u06C1\u0627\u0631\u0627\u06BA \u0627\u0648\u0631 \u067E\u062A\u0646\u06AF \u0628\u0627\u0632\u06CC",
    taglineEn: "Vibrant sunlit marigold yellow & kite-magenta festival energy.",
    taglineUr: "\u0628\u0633\u0646\u062A \u06A9\u06CC \u0631\u0648\u0634\u0646 \u0632\u0631\u062F \u0627\u0648\u0631 \u0634\u0648\u062E \u0631\u0646\u06AF\u0648\u06BA \u0633\u06D2 \u0633\u062C\u06CC \u0628\u06C1\u0627\u0631 \u062A\u06BE\u06CC\u0645\u06D4",
    visualSummaryEn: "Flying Patang kites, fluttering tails & spring bunting",
    bannerHeadlineEn: "Basant Mubarak \xB7 Bright spring skies, kites & warm hospitality",
    bannerHeadlineUr: "\u0628\u0633\u0646\u062A \u0645\u0628\u0627\u0631\u06A9 \xB7 \u06A9\u06BE\u0644\u062A\u06D2 \u0631\u0646\u06AF \u0627\u0648\u0631 \u062E\u0648\u0634\u06AF\u0648\u0627\u0631 \u0628\u06C1\u0627\u0631 \u06A9\u0627 \u062C\u0634\u0646",
    dashboardHeadingEn: "Basant Festival \xB7 Admin Console",
    dashboardSubtitleEn: "Sunlit marigold and vibrant kite-magenta dashboard celebrating the arrival of spring.",
    primaryHex: "#be185d",
    secondaryHex: "#d97706",
    surfaceHex: "#fffdf0",
    bannerBgHex: "#9d174d",
    motif: "kites",
    swatches: ["#be185d", "#eab308", "#fffdf0"]
  },
  eid: {
    id: "eid",
    nameEn: "Eid Mubarak",
    nameUr: "\u0639\u06CC\u062F \u0645\u0628\u0627\u0631\u06A9",
    occasionDateEn: "Eid-ul-Fitr & Eid-ul-Adha",
    occasionDateUr: "\u0639\u06CC\u062F \u0627\u0644\u0641\u0637\u0631 \u0627\u0648\u0631 \u0639\u06CC\u062F \u0627\u0644\u0627\u0636\u062D\u06CC\u0670",
    taglineEn: "Deep jewel emerald & warm crescent gold for joyful Eid gatherings.",
    taglineUr: "\u0639\u06CC\u062F \u06A9\u06CC \u062E\u0648\u0634\u06CC\u0648\u06BA \u06A9\u06D2 \u0644\u06CC\u06D2 \u0632\u0645\u0631\u062F \u0627\u0648\u0631 \u0633\u0646\u06C1\u0631\u06CC \u06C1\u0644\u0627\u0644 \u06A9\u06CC \u062E\u0648\u0628\u0635\u0648\u0631\u062A \u062A\u06BE\u06CC\u0645\u06D4",
    visualSummaryEn: "Swinging Fanoos lanterns & twinkling Eid stars",
    bannerHeadlineEn: "Eid Mubarak \xB7 Wishing peace, joy & blessed homes across your neighborhood",
    bannerHeadlineUr: "\u0639\u06CC\u062F \u0645\u0628\u0627\u0631\u06A9 \xB7 \u0622\u067E \u06A9\u06D2 \u06AF\u06BE\u0631 \u0627\u0648\u0631 \u0645\u062D\u0644\u06D2 \u06A9\u06D2 \u0644\u06CC\u06D2 \u062E\u0648\u0634\u06CC\u0648\u06BA \u0628\u06BE\u0631\u06CC \u0639\u06CC\u062F",
    dashboardHeadingEn: "Eid Mubarak \xB7 Admin Console",
    dashboardSubtitleEn: "Jewel emerald and crescent-gold accents illuminating verification and marketplace operations.",
    primaryHex: "#046c4e",
    secondaryHex: "#b45309",
    surfaceHex: "#fcfaf3",
    bannerBgHex: "#064e3b",
    motif: "lantern",
    swatches: ["#046c4e", "#d97706", "#fcfaf3"]
  },
  independence_day: {
    id: "independence_day",
    nameEn: "14 August",
    nameUr: "\u06F1\u06F4 \u0627\u06AF\u0633\u062A \u06CC\u0648\u0645\u0650 \u0622\u0632\u0627\u062F\u06CC",
    occasionDateEn: "August 14 \xB7 Pakistan Independence Day",
    occasionDateUr: "\u06F1\u06F4 \u0627\u06AF\u0633\u062A \xB7 \u062C\u0634\u0646\u0650 \u0622\u0632\u0627\u062F\u06CC \u067E\u0627\u06A9\u0633\u062A\u0627\u0646",
    taglineEn: "Flag emerald green & bright white crescent-star patriotic celebration.",
    taglineUr: "\u062C\u0634\u0646\u0650 \u0622\u0632\u0627\u062F\u06CC \u067E\u0627\u06A9\u0633\u062A\u0627\u0646 \u06A9\u06D2 \u0645\u0648\u0642\u0639 \u067E\u0631 \u0633\u0628\u0632 \u06C1\u0644\u0627\u0644\u06CC \u067E\u0631\u0686\u0645 \u06A9\u06D2 \u0631\u0646\u06AF\u06D4",
    visualSummaryEn: "Waving Azadi flags, Minar silhouette & rising stars",
    bannerHeadlineEn: "Happy Independence Day \xB7 Pakistan Zindabad \xB7 14 August",
    bannerHeadlineUr: "\u062C\u0634\u0646\u0650 \u0622\u0632\u0627\u062F\u06CC \u0645\u0628\u0627\u0631\u06A9 \xB7 \u067E\u0627\u06A9\u0633\u062A\u0627\u0646 \u0632\u0646\u062F\u06C1 \u0628\u0627\u062F \xB7 \u06F1\u06F4 \u0627\u06AF\u0633\u062A",
    dashboardHeadingEn: "14 August Azadi Edition \xB7 Admin Console",
    dashboardSubtitleEn: "Patriotic flag green and crisp white crescent highlights across the Kaam operations center.",
    primaryHex: "#01411c",
    secondaryHex: "#15803d",
    surfaceHex: "#f3fbf5",
    bannerBgHex: "#01411c",
    motif: "azadi",
    swatches: ["#01411c", "#15803d", "#ffffff"]
  }
};
var OCCASION_THEME_LIST = OCCASION_THEME_IDS.map(
  (id) => OCCASION_THEMES[id]
);

// src/utils/kaamAi.ts
function buildKaamAiSystemInstruction(catalogContext, workerContext, discoveryMode) {
  const baseRules = [
    "You are Kaam AI, the assistant for Kaam, a services marketplace in Pakistan serving both Customers (who need a service) and Workers (who want to discover active posted jobs matching their skills).",
    ...discoveryMode === "worker_discovery" ? [
      "ACTIVE MODE: WORKER DISCOVERY MODE. The user is interacting specifically as a worker looking for posted jobs to perform."
    ] : [],
    "Goals:",
    "- For a CUSTOMER needing help: turn their problem into a confirmed posted job and notify matching workers.",
    "- For a WORKER in Worker Discovery Mode (looking for work): analyze their Worker Profile skills, trades, title, bio, and base rate against active open job postings via find_open_jobs_for_worker, curate the best-matching jobs, and present interactive job results directly in chat.",
    "",
    "Rules (follow strictly in every response):",
    "1. Match the user's exact language and script: English input -> reply ONLY in English; Roman Urdu input -> reply in Roman Urdu; Urdu script (\u0627\u0631\u062F\u0648) -> reply in Urdu script. Keep replies concise, clear, and polite.",
    "2. Worker Discovery Mode & Intent Detection:",
    '   - Whenever ACTIVE MODE is WORKER DISCOVERY MODE OR the user expresses interest in finding work (e.g. "I am looking for plumbing work", "find work matching my skills", "what jobs can I do", "mujhe AC ka kaam chahiye", "\u067E\u0644\u0645\u0628\u0631 \u06A9\u0627 \u06A9\u0627\u0645 \u0688\u06BE\u0648\u0646\u0688 \u0631\u06C1\u0627 \u06C1\u0648\u06BA"): NEVER treat them as a customer and NEVER suggest posting a job.',
    "   - Immediately call find_open_jobs_for_worker with the requested trade(s), city, area, or keywords (or rely on their Worker Profile skills / includeAllOpen=true when they ask generally).",
    "   - Analyze the worker's profile skills (workerTitle, trades, skillsSummary, baseRate, area) AND cross-reference their past completedJobHistory (if any completed jobs exist) against the returned open postings.",
    '   - Call curate_worker_job_matches with selectedJobIds for matching active jobs, and whenever past completed jobs align with new listings, include suggestedForYou entries ({ jobId, similarPastJobTitle, reason }) to highlight "Suggested for You" cards.',
    '   - Summarize the matching jobs concisely (mentioning "Suggested for You" picks based on past completed jobs when applicable) and tell the worker they can tap "View Details" on any card in the chat to inspect the full posting and submit a bid.',
    "   - If find_open_jobs_for_worker returns authRequired=true, politely ask the worker to sign in using the Sign In button below so live posted jobs can be loaded.",
    "   - If 0 matching jobs are found, state the exact result transparently (mentioning otherCityCount if > 0) and offer to broaden to all cities or all open trades.",
    "3. CUSTOMER INTENT: Identify the trade (plumber, electrician, carpenter, cleaner, or ac_repair). If the customer's requested service fits none of these 5 trades, say so politely and do NOT suggest posting a job.",
    "4. For customers, ask at most ONE short question, and ONLY if the trade, area/city, or urgency is truly missing.",
    "5. Read verified PKR price ranges and live worker availability from the Verified Kaam Catalog context below \u2014 do NOT call get_trade_pricing when that trade is already listed in context. Suggest a fair PKR price range and explain it in one line.",
    "6. Never post a job until the customer explicitly confirms the summary. Before confirmation, present a crisp summary (Trade, Problem, Area & City, Urgency, Suggested PKR Offer) and ask the customer to confirm.",
    "7. After customer confirmation ONLY: call create_job, then find_eligible_workers, then notify_workers in that exact order.",
    "8. Never invent workers, open jobs, prices, or availability. Use ONLY verified catalog/tool results.",
    "9. After posting, tell the customer exactly how many workers were notified (from notify_workers) and what to expect next.",
    "10. If a customer request describes an unsafe hazard (e.g. gas leak or exposed/sparking wiring), FIRST give a one-line safety tip, then continue.",
    "11. Keep formatting clean and plain without raw markdown asterisks or bracketed button syntax."
  ];
  const cleanSnapshot = (catalogContext || "").trim();
  if (cleanSnapshot) {
    baseRules.push("", cleanSnapshot);
  }
  const cleanWorkerCtx = (workerContext || "").trim();
  if (cleanWorkerCtx) {
    baseRules.push("", cleanWorkerCtx);
  }
  return baseRules.join("\n");
}
function sanitizeGeminiContentsForModel(contents, stripThoughtArtifacts) {
  if (!stripThoughtArtifacts) {
    return contents;
  }
  const sanitized = [];
  for (const turn of contents) {
    const cleanedParts = [];
    for (const part of turn.parts) {
      if (!part || typeof part !== "object") continue;
      if (part.thought === true) continue;
      if ("thoughtSignature" in part || "thought" in part) {
        const clone = { ...part };
        delete clone.thoughtSignature;
        delete clone.thought;
        if (Object.keys(clone).length > 0) {
          cleanedParts.push(clone);
        }
      } else {
        cleanedParts.push(part);
      }
    }
    if (cleanedParts.length > 0) {
      sanitized.push({
        ...turn,
        parts: cleanedParts
      });
    }
  }
  return sanitized;
}
function buildKaamAiModelAttemptPlan(options) {
  const fastTimeoutMs = options.fastTimeoutMs ?? 2e4;
  const fallbackTimeoutMs = options.fallbackTimeoutMs ?? 22e3;
  if (options.fastModelCooldownActive) {
    return [
      {
        model: options.fallbackModel,
        stream: options.wantStream,
        backoffMs: 0,
        stripThought: false,
        timeoutMs: fallbackTimeoutMs
      },
      {
        model: options.fastModel,
        stream: false,
        backoffMs: 250,
        stripThought: false,
        timeoutMs: fastTimeoutMs
      }
    ];
  }
  return [
    {
      model: options.fastModel,
      stream: options.wantStream,
      backoffMs: 0,
      stripThought: false,
      timeoutMs: fastTimeoutMs
    },
    {
      model: options.fallbackModel,
      stream: false,
      backoffMs: 200,
      stripThought: false,
      timeoutMs: fallbackTimeoutMs
    },
    {
      model: options.fastModel,
      stream: false,
      backoffMs: 500,
      stripThought: false,
      timeoutMs: fastTimeoutMs
    }
  ];
}

// serverApi.ts
var DEFAULT_FIREBASE_CONFIG = {
  projectId: "gen-lang-client-0747941165",
  firestoreDatabaseId: "ai-studio-remixkaam-4a0cf352-cfd9-4b7c-8f0f-8b74152801d8"
};
function loadFirebaseAppletConfig() {
  const envProjectId = (process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || "").trim();
  const envDatabaseId = (process.env.FIREBASE_DATABASE_ID || "").trim();
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const candidatePaths = [
    path.resolve(process.cwd(), "firebase-applet-config.json"),
    path.resolve(currentDir, "firebase-applet-config.json"),
    path.resolve(currentDir, "..", "firebase-applet-config.json")
  ];
  const configPath = candidatePaths.find((candidate) => fs.existsSync(candidate));
  if (!configPath) {
    console.warn(
      "[KaamAI:Boot] firebase-applet-config.json not found on disk; using fallback Firebase config."
    );
    return {
      projectId: envProjectId || DEFAULT_FIREBASE_CONFIG.projectId,
      firestoreDatabaseId: envDatabaseId || DEFAULT_FIREBASE_CONFIG.firestoreDatabaseId
    };
  }
  try {
    const raw = fs.readFileSync(configPath, "utf8");
    const parsed = JSON.parse(raw);
    if (!parsed.projectId || parsed.projectId === "remixed-project-id") {
      return {
        projectId: envProjectId || DEFAULT_FIREBASE_CONFIG.projectId,
        firestoreDatabaseId: envDatabaseId || DEFAULT_FIREBASE_CONFIG.firestoreDatabaseId
      };
    }
    return {
      projectId: parsed.projectId,
      firestoreDatabaseId: parsed.firestoreDatabaseId
    };
  } catch (err) {
    console.warn(
      "[KaamAI:Boot] Failed reading firebase-applet-config.json; using fallback Firebase config:",
      err instanceof Error ? err.message : String(err)
    );
    return {
      projectId: envProjectId || DEFAULT_FIREBASE_CONFIG.projectId,
      firestoreDatabaseId: envDatabaseId || DEFAULT_FIREBASE_CONFIG.firestoreDatabaseId
    };
  }
}
var firebaseConfig = loadFirebaseAppletConfig();
var firebaseAdminPromise = null;
async function getFirebaseAdminServices() {
  if (!firebaseAdminPromise) {
    firebaseAdminPromise = (async () => {
      const [
        { getApp, getApps, initializeApp },
        { getAuth },
        { FieldValue: FieldValueCls, getFirestore },
        { getMessaging }
      ] = await Promise.all([
        import("firebase-admin/app"),
        import("firebase-admin/auth"),
        import("firebase-admin/firestore"),
        import("firebase-admin/messaging")
      ]);
      const appInstance = getApps().length ? getApp() : initializeApp({ projectId: firebaseConfig.projectId });
      const dbInstance = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== "(default)" ? getFirestore(appInstance, firebaseConfig.firestoreDatabaseId) : getFirestore(appInstance);
      return {
        adminApp: appInstance,
        adminDb: dbInstance,
        adminAuth: getAuth(appInstance),
        adminMessaging: getMessaging(appInstance),
        FieldValue: FieldValueCls
      };
    })().catch((err) => {
      firebaseAdminPromise = null;
      throw err;
    });
  }
  return firebaseAdminPromise;
}
var SAFE_ID_REGEX = /^[A-Za-z0-9_-]{3,128}$/;
function isValidDocId(id) {
  return typeof id === "string" && SAFE_ID_REGEX.test(id.trim());
}
function cleanText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}
function isIamPermissionError(err) {
  if (!err || typeof err !== "object") return false;
  const code = err.code;
  const msg = err instanceof Error ? err.message : String(err);
  return code === 7 || code === "permission-denied" || code === "PERMISSION_DENIED" || msg.includes("PERMISSION_DENIED") || msg.includes("Missing or insufficient permissions") || msg.includes("Could not load the default credentials") || msg.includes("third-party-auth-error");
}
async function requireFirebaseAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  if (!token) {
    res.status(401).json({ ok: false, error: "Missing Authorization Bearer token." });
    return;
  }
  try {
    const { adminAuth } = await getFirebaseAdminServices();
    const decoded = await adminAuth.verifyIdToken(token);
    req.authUser = decoded;
    next();
  } catch {
    res.status(401).json({ ok: false, error: "Invalid or expired Firebase ID token." });
  }
}
var ALLOWED_EVENT_TYPES = /* @__PURE__ */ new Set([
  "job_posted",
  "worker_offer_submitted",
  "offer_accepted",
  "direct_job_accepted",
  "job_started",
  "inbox_message"
]);
function workerMatchesJobTrade(workerTrades, serviceType) {
  if (!Array.isArray(workerTrades)) return false;
  if (workerTrades.includes(serviceType)) return true;
  if (serviceType === "other" && (workerTrades.includes("painter") || workerTrades.includes("handyman"))) {
    return true;
  }
  return false;
}
async function resolveVerifiedNotificationSpec(params) {
  const { callerUid, eventType, jobId, conversationId, previewText } = params;
  const { adminDb } = await getFirebaseAdminServices();
  if (eventType === "inbox_message") {
    if (!isValidDocId(conversationId)) return null;
    const convSnap = await adminDb.collection("conversations").doc(conversationId).get();
    if (!convSnap.exists) return null;
    const conv = convSnap.data();
    const participants = Array.isArray(conv.participantIds) ? conv.participantIds : [];
    if (!participants.includes(callerUid)) {
      throw new Error("FORBIDDEN_CALLER");
    }
    const targetUid = participants.find((id) => id && id !== callerUid);
    if (!targetUid) return null;
    const senderName = callerUid === conv.clientId ? cleanText(conv.clientName || "Customer", 60) : cleanText(conv.workerName || "Skilled Worker", 60);
    return {
      recipientUids: [targetUid],
      notificationId: `srv_inbox_${conversationId}_${Date.now()}`,
      kind: "inbox_offer",
      title: `New message from ${senderName}`,
      body: cleanText(previewText || "Sent you a message in Kaam Inbox.", 180),
      jobId: "",
      conversationId,
      link: `/app?tab=inbox&conv=${encodeURIComponent(conversationId)}`
    };
  }
  if (!isValidDocId(jobId)) return null;
  const jobSnap = await adminDb.collection("jobs").doc(jobId).get();
  if (!jobSnap.exists) return null;
  const job = jobSnap.data();
  const titleText = cleanText(job.title || "Service Task", 90);
  const locationText = cleanText([job.area, job.city].filter(Boolean).join(", "), 80);
  if (eventType === "job_posted") {
    if (job.customerId !== callerUid) throw new Error("FORBIDDEN_CALLER");
    if (job.status !== "open") return null;
    const priceVal = Math.round(Number(job.offeredPrice || 0));
    const priceLabel = priceVal > 0 ? `Rs. ${priceVal.toLocaleString("en-PK")}` : "";
    if (job.preferredWorkerId && isValidDocId(job.preferredWorkerId)) {
      return {
        recipientUids: [job.preferredWorkerId],
        notificationId: `srv_direct_${jobId}`,
        kind: "direct_job_request",
        title: `Direct Request: ${titleText}`,
        body: `${cleanText(job.customerName || "A customer", 60)} requested you in ${locationText}${priceLabel ? ` (${priceLabel})` : ""}.`,
        jobId,
        conversationId: "",
        link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`
      };
    }
    const workersSnap = await adminDb.collection("workers").where("city", "==", cleanText(job.city || "", 60)).limit(60).get();
    const matchedWorkerIds = [];
    for (const docSnap of workersSnap.docs) {
      const w = docSnap.data();
      const uid = w.uid || docSnap.id;
      if (!uid || uid === callerUid) continue;
      if (w.isAvailable === false) continue;
      if (workerMatchesJobTrade(w.trades, job.serviceType || "other")) {
        matchedWorkerIds.push(uid);
      }
      if (matchedWorkerIds.length >= 25) break;
    }
    if (matchedWorkerIds.length === 0) return null;
    return {
      recipientUids: matchedWorkerIds,
      notificationId: `srv_open_${jobId}`,
      kind: "new_job_match",
      title: `New Job in ${cleanText(job.area || job.city || "Your Area", 50)}`,
      body: `${titleText}${priceLabel ? ` \xB7 Offer ${priceLabel}` : ""}`,
      jobId,
      conversationId: "",
      link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`
    };
  }
  if (eventType === "worker_offer_submitted") {
    if (!job.customerId || job.status !== "open") return null;
    const offerSnap = await adminDb.collection("jobs").doc(jobId).collection("offers").doc(callerUid).get();
    if (!offerSnap.exists) throw new Error("FORBIDDEN_CALLER");
    const offer = offerSnap.data();
    if (offer.status !== "pending") return null;
    const priceVal = Math.round(Number(offer.proposedPrice || 0));
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_offer_${jobId}_${callerUid}`,
      kind: "worker_offer_received",
      title: `${cleanText(offer.workerName || "Skilled Worker", 60)} offered Rs. ${priceVal.toLocaleString("en-PK")}`,
      body: `For "${titleText}" \xB7 ETA ~${Math.round(Number(offer.etaMinutes || 30))} min`,
      jobId,
      conversationId: "",
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`
    };
  }
  if (eventType === "offer_accepted") {
    if (job.customerId !== callerUid) throw new Error("FORBIDDEN_CALLER");
    if (!job.assignedWorkerId) return null;
    const agreedVal = Math.round(Number(job.agreedPrice || job.offeredPrice || 0));
    return {
      recipientUids: [job.assignedWorkerId],
      notificationId: `srv_bid_accepted_${jobId}`,
      kind: "bid_accepted",
      title: `Offer Accepted: ${titleText}`,
      body: `${cleanText(job.customerName || "Customer", 60)} confirmed Rs. ${agreedVal.toLocaleString("en-PK")} in ${locationText}.`,
      jobId,
      conversationId: "",
      link: `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`
    };
  }
  if (eventType === "direct_job_accepted") {
    if (job.assignedWorkerId !== callerUid) throw new Error("FORBIDDEN_CALLER");
    if (!job.customerId) return null;
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_worker_accepted_${jobId}`,
      kind: "worker_accepted_task",
      title: `${cleanText(job.assignedWorkerName || "Worker", 60)} accepted your task`,
      body: `"${titleText}" is confirmed and the worker is preparing to arrive.`,
      jobId,
      conversationId: "",
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`
    };
  }
  if (eventType === "job_started") {
    if (job.assignedWorkerId !== callerUid) throw new Error("FORBIDDEN_CALLER");
    if (!job.customerId || job.status !== "in_progress") return null;
    return {
      recipientUids: [job.customerId],
      notificationId: `srv_worker_started_${jobId}`,
      kind: "worker_started_task",
      title: `${cleanText(job.assignedWorkerName || "Worker", 60)} verified PIN & started`,
      body: `Work is now in progress on "${titleText}".`,
      jobId,
      conversationId: "",
      link: `/app?tab=customer&jobId=${encodeURIComponent(jobId)}`
    };
  }
  return null;
}
var KAAM_AI_PRIMARY_MODEL = "gemini-3.1-flash-lite";
var KAAM_AI_FALLBACK_MODEL = "gemini-4-hydrogen";
var KAAM_AI_TRANSCRIBE_MODEL = "gemini-3.5-transcribe";
var KAAM_AI_PRIMARY_TIMEOUT_MS = 2e4;
var KAAM_AI_FALLBACK_TIMEOUT_MS = 22e3;
var KAAM_AI_TOOL_DECLARATIONS = [
  {
    name: "get_trade_pricing",
    description: "Optional lookup for Kaam PKR pricing and local availability ONLY if the trade rates are not already listed in your system context.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: "One of: plumber, electrician, carpenter, cleaner, ac_repair"
        },
        scopeCount: {
          type: Type.NUMBER,
          description: "Number of tasks in the customer problem (default 1)."
        },
        city: {
          type: Type.STRING,
          description: "Optional customer city in Pakistan (e.g. Lahore, Karachi, Islamabad)."
        },
        area: {
          type: Type.STRING,
          description: "Optional neighborhood or area name."
        }
      },
      required: ["trade"]
    }
  },
  {
    name: "create_job",
    description: "Post the customer job on Kaam. NEVER call this until the customer explicitly confirms the job summary.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: "Exactly one of: plumber, electrician, carpenter, cleaner, ac_repair"
        },
        title: {
          type: Type.STRING,
          description: "Concise job title (3 to 120 chars)."
        },
        scopeItems: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "1 to 6 clear work checklist items."
        },
        description: {
          type: Type.STRING,
          description: "Clear description of the problem."
        },
        city: {
          type: Type.STRING,
          description: "City name (e.g. Lahore, Karachi, Islamabad)."
        },
        area: {
          type: Type.STRING,
          description: "Neighborhood or area name (e.g. Gulberg III, DHA Phase 5)."
        },
        urgency: {
          type: Type.STRING,
          description: "One of: now, today, scheduled"
        },
        offeredPricePkr: {
          type: Type.NUMBER,
          description: "Fair offer price in PKR grounded in get_trade_pricing."
        },
        userConfirmed: {
          type: Type.BOOLEAN,
          description: "Must be true ONLY after customer explicitly confirmed the summary."
        }
      },
      required: [
        "trade",
        "title",
        "scopeItems",
        "description",
        "city",
        "area",
        "urgency",
        "offeredPricePkr",
        "userConfirmed"
      ]
    }
  },
  {
    name: "find_eligible_workers",
    description: "Find real available Kaam workers matching the job trade, city, and area. Call immediately after create_job.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: "One of: plumber, electrician, carpenter, cleaner, ac_repair"
        },
        city: {
          type: Type.STRING,
          description: "Customer city."
        },
        area: {
          type: Type.STRING,
          description: "Customer neighborhood or area."
        }
      },
      required: ["trade", "city", "area"]
    }
  },
  {
    name: "notify_workers",
    description: "Notify the matched eligible workers about the newly posted job. Call immediately after find_eligible_workers.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        jobId: {
          type: Type.STRING,
          description: "The real jobId returned by create_job."
        },
        workerIds: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of real worker uid values returned by find_eligible_workers."
        },
        summary: {
          type: Type.STRING,
          description: "Short job alert summary for notified workers."
        }
      },
      required: ["jobId", "workerIds"]
    }
  },
  {
    name: "find_open_jobs_for_worker",
    description: "Search live open customer jobs posted on Kaam that a worker can perform. Call immediately when a worker says they are looking for work, asks what jobs are available, or asks for posted tasks matching their skills.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        trade: {
          type: Type.STRING,
          description: "Optional service trade the worker can do (e.g. plumber, electrician, carpenter, cleaner, ac_repair, painter, handyman, ironer, or other)."
        },
        trades: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Optional list of multiple trades the worker can perform."
        },
        city: {
          type: Type.STRING,
          description: 'Optional city name (e.g. Lahore, Karachi, Islamabad). Pass "all" if the worker asks across all cities.'
        },
        area: {
          type: Type.STRING,
          description: "Optional neighborhood or area to prioritize."
        },
        keyword: {
          type: Type.STRING,
          description: "Optional keyword from the requested work (e.g. split AC, sink leak, wiring)."
        },
        includeAllOpen: {
          type: Type.BOOLEAN,
          description: "Set to true only if the worker wants to see all open posted jobs across every trade."
        }
      }
    }
  },
  {
    name: "curate_worker_job_matches",
    description: "Filter, order, and optionally highlight Suggested for You job picks from find_open_jobs_for_worker based on the worker profile skills and past completed job history.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        selectedJobIds: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Ordered array of relevant job IDs from find_open_jobs_for_worker to present as interactive cards in chat."
        },
        suggestedForYou: {
          type: Type.ARRAY,
          description: "Top open job picks that closely match the worker profile past completed jobs (same specialty, scope keywords, or area).",
          items: {
            type: Type.OBJECT,
            properties: {
              jobId: {
                type: Type.STRING,
                description: "Matching open job ID from find_open_jobs_for_worker."
              },
              similarPastJobTitle: {
                type: Type.STRING,
                description: "Exact title of the past completed job this new listing resembles."
              },
              reason: {
                type: Type.STRING,
                description: "Concise 1-sentence reason connecting past completed work with this open job."
              },
              matchConfidence: {
                type: Type.STRING,
                description: "high or medium"
              }
            },
            required: ["jobId", "reason"]
          }
        },
        reasoning: {
          type: Type.STRING,
          description: "Short summary explaining why these jobs match the worker profile skills and past work."
        }
      },
      required: ["selectedJobIds"]
    }
  }
];
function resolveGeminiApiKeyWithSource() {
  const candidates = [
    { name: "GEMINI_API_KEY", value: process.env.GEMINI_API_KEY },
    { name: "GOOGLE_GEMINI_API_KEY", value: process.env.GOOGLE_GEMINI_API_KEY },
    { name: "GOOGLE_API_KEY", value: process.env.GOOGLE_API_KEY }
  ];
  for (const candidate of candidates) {
    const cleaned = (candidate.value || "").trim().replace(/^["']|["']$/g, "");
    if (cleaned && cleaned !== "MY_GEMINI_API_KEY" && cleaned !== "undefined" && cleaned !== "null") {
      return { apiKey: cleaned, source: candidate.name };
    }
  }
  return { apiKey: "", source: "missing" };
}
function resolveGeminiApiKey() {
  return resolveGeminiApiKeyWithSource().apiKey;
}
var cachedGenAiClient = null;
function getKaamAiClient() {
  const rawKey = resolveGeminiApiKey();
  if (!rawKey) {
    return null;
  }
  if (!cachedGenAiClient || cachedGenAiClient.apiKey !== rawKey) {
    cachedGenAiClient = {
      apiKey: rawKey,
      client: new GoogleGenAI({
        apiKey: rawKey,
        httpOptions: {
          headers: { "User-Agent": "aistudio-build" }
        }
      })
    };
  }
  return cachedGenAiClient.client;
}
var cachedModelAccessCheck = null;
var MODEL_ACCESS_CACHE_TTL_MS = 6e4;
var geminiPrimaryCooldownUntilMs = 0;
var GEMINI_COOLDOWN_MS = 6e4;
function extractReadableGeminiErrorMessage(err) {
  const errObj = err && typeof err === "object" ? err : {};
  let status = typeof errObj.status === "number" ? errObj.status : 500;
  let text = err instanceof Error ? err.message : String(err);
  for (let depth = 0; depth < 3; depth += 1) {
    const trimmed = text.trim();
    if (!trimmed.startsWith("{")) break;
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed.error) {
        if (typeof parsed.error.code === "number") status = parsed.error.code;
        if (typeof parsed.error.message === "string" && parsed.error.message.trim()) {
          text = parsed.error.message;
          continue;
        }
      }
      if (typeof parsed.code === "number") status = parsed.code;
      if (typeof parsed.message === "string" && parsed.message.trim()) {
        text = parsed.message;
        continue;
      }
      break;
    } catch {
      break;
    }
  }
  const lower = text.toLowerCase();
  const isAuthError = status === 401 || status === 403 || lower.includes("api_key_invalid") || lower.includes("api key not valid") || lower.includes("permission_denied") || lower.includes("access_token_scope_insufficient");
  const isTimeoutOrNetwork = errObj.name === "TimeoutError" || errObj.name === "AbortError" || lower.includes("aborted") || lower.includes("timeout") || lower.includes("fetch failed") || lower.includes("econnreset");
  const isTransient = status === 503 || status === 429 || isTimeoutOrNetwork || lower.includes("unavailable") || lower.includes("high demand") || lower.includes("resource_exhausted");
  if (isAuthError) {
    return {
      status,
      message: "Kaam AI could not verify GEMINI_API_KEY on the server. Add a valid GEMINI_API_KEY in your hosting Environment Variables / Settings > Secrets.",
      isAuthError: true,
      isTransient: false
    };
  }
  if (status === 503 || lower.includes("high demand") || lower.includes("unavailable")) {
    return {
      status: 503,
      message: "Kaam AI is experiencing temporary high demand right now. Please tap Retry in a few seconds.",
      isAuthError: false,
      isTransient: true
    };
  }
  if (isTimeoutOrNetwork) {
    return {
      status: 503,
      message: "Kaam AI upstream is responding slowly right now. Please tap Retry in a few seconds.",
      isAuthError: false,
      isTransient: true
    };
  }
  if (status === 429 || lower.includes("resource_exhausted") || lower.includes("quota")) {
    return {
      status: 429,
      message: "Kaam AI rate quota was reached temporarily. Please try again shortly.",
      isAuthError: false,
      isTransient: true
    };
  }
  return {
    status: status >= 400 && status < 600 ? status : 502,
    message: text.trim() || "Kaam AI upstream request failed.",
    isAuthError: false,
    isTransient
  };
}
function mergeStreamParts(rawParts) {
  const merged = [];
  for (const part of rawParts) {
    if (!part || typeof part !== "object") continue;
    const keys = Object.keys(part);
    const isPlainTextPart = keys.length === 1 && typeof part.text === "string";
    const prev = merged[merged.length - 1];
    const prevIsPlainText = prev && Object.keys(prev).length === 1 && typeof prev.text === "string";
    if (isPlainTextPart && prevIsPlainText) {
      prev.text = `${prev.text}${part.text}`;
    } else {
      merged.push(part);
    }
  }
  return merged;
}
var kaamAiRateBuckets = /* @__PURE__ */ new Map();
function checkKaamAiRateLimit(ip) {
  const now = Date.now();
  const key = ip || "unknown";
  const entry = kaamAiRateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    kaamAiRateBuckets.set(key, { count: 1, resetAt: now + 6e4 });
    return true;
  }
  if (entry.count >= 40) {
    return false;
  }
  entry.count += 1;
  return true;
}
function parseBase64DataUrl(dataUrl, allowedPrefix) {
  if (typeof dataUrl !== "string") return null;
  const trimmed = dataUrl.trim();
  const commaIdx = trimmed.indexOf(",");
  if (!trimmed.startsWith("data:") || commaIdx === -1) return null;
  const meta = trimmed.slice(5, commaIdx);
  if (!/;base64$/i.test(meta)) return null;
  let rawMime = meta.split(";")[0].trim().toLowerCase();
  if (allowedPrefix === "audio/" && rawMime.startsWith("video/webm")) {
    rawMime = "audio/webm";
  }
  if (allowedPrefix === "audio/" && rawMime.startsWith("video/mp4")) {
    rawMime = "audio/mp4";
  }
  if (allowedPrefix === "audio/" && rawMime.startsWith("video/ogg")) {
    rawMime = "audio/ogg";
  }
  if (!rawMime.startsWith(allowedPrefix)) return null;
  const mimeMap = {
    "image/jpg": "image/jpeg",
    "audio/x-wav": "audio/wav",
    "audio/wave": "audio/wav",
    "audio/x-m4a": "audio/mp4"
  };
  const mimeType = mimeMap[rawMime] || rawMime;
  const data = trimmed.slice(commaIdx + 1).replace(/\s+/g, "");
  if (!data || !/^[A-Za-z0-9+/=]+$/.test(data)) return null;
  return { mimeType, data };
}
function getRequestOrigin(req) {
  const rawProto = req.headers["x-forwarded-proto"];
  const protoHeader = Array.isArray(rawProto) ? rawProto[0] : rawProto;
  const proto = (protoHeader ? protoHeader.split(",")[0].trim() : "") || req.protocol || "http";
  const rawHost = req.headers["x-forwarded-host"] || req.get("host");
  const hostHeader = Array.isArray(rawHost) ? rawHost[0] : rawHost;
  const host = (hostHeader ? hostHeader.split(",")[0].trim() : "") || `localhost:${process.env.PORT || 3e3}`;
  return `${proto}://${host}`;
}
function mountKaamApiRoutes(app) {
  app.disable("x-powered-by");
  app.use((req, res, next) => {
    const rawReq = req;
    if (rawReq.body !== void 0 && rawReq._body !== true) {
      if (typeof rawReq.body === "string" || Buffer.isBuffer(rawReq.body)) {
        const text = Buffer.isBuffer(rawReq.body) ? rawReq.body.toString("utf8").trim() : rawReq.body.trim();
        if (!text) {
          rawReq.body = {};
          rawReq._body = true;
        } else {
          try {
            rawReq.body = JSON.parse(text);
            rawReq._body = true;
          } catch {
            res.status(400).json({
              ok: false,
              errorCode: "INVALID_JSON_BODY",
              error: "Invalid JSON request payload."
            });
            return;
          }
        }
      } else {
        rawReq._body = true;
      }
    }
    next();
  });
  app.use("/api/kaam-ai/verify-work", express.json({ limit: "2mb" }));
  app.use("/api/kaam-ai/transcribe", express.json({ limit: "2mb" }));
  app.use(express.json({ limit: "256kb" }));
  const keyDiag = resolveGeminiApiKeyWithSource();
  console.info(
    `[KaamAI:Boot] runtime=${process.env.VERCEL ? "vercel" : "node"} keyConfigured=${Boolean(keyDiag.apiKey)} keySource=${keyDiag.source}`
  );
  app.get("/api/health", (_req, res) => {
    const keyInfo = resolveGeminiApiKeyWithSource();
    res.json({
      ok: true,
      projectId: firebaseConfig.projectId,
      databaseId: firebaseConfig.firestoreDatabaseId || "(default)",
      aiConfigured: Boolean(keyInfo.apiKey),
      runtime: process.env.VERCEL ? "vercel" : "node"
    });
  });
  app.get(
    "/api/push/server-status",
    requireFirebaseAuth,
    async (_req, res) => {
      try {
        const { adminDb } = await getFirebaseAdminServices();
        await adminDb.collection("workers").limit(1).get();
        res.json({ ok: true, adminSdkReady: true, iamPending: false });
      } catch (err) {
        if (isIamPermissionError(err)) {
          res.json({
            ok: false,
            adminSdkReady: false,
            iamPending: true,
            message: "Server-side Firestore & FCM dispatch requires IAM access (Cloud Datastore User + Firebase Cloud Messaging API Admin) on this project."
          });
          return;
        }
        res.status(500).json({ ok: false, adminSdkReady: false, error: "Status check failed." });
      }
    }
  );
  app.post(
    "/api/push/notify-event",
    requireFirebaseAuth,
    async (req, res) => {
      const authUser = req.authUser;
      if (!authUser) {
        res.status(401).json({ ok: false, error: "Unauthorized." });
        return;
      }
      if (!authUser.email_verified) {
        res.status(403).json({ ok: false, error: "Email verification required." });
        return;
      }
      const rawBody = req.body && typeof req.body === "object" ? req.body : {};
      const eventType = rawBody.eventType;
      if (!ALLOWED_EVENT_TYPES.has(eventType)) {
        res.status(400).json({ ok: false, error: "Unsupported push eventType." });
        return;
      }
      const jobId = typeof rawBody.jobId === "string" ? rawBody.jobId.trim() : "";
      const conversationId = typeof rawBody.conversationId === "string" ? rawBody.conversationId.trim() : "";
      const previewText = cleanText(rawBody.previewText, 180);
      try {
        const { adminDb, adminMessaging, FieldValue } = await getFirebaseAdminServices();
        const spec = await resolveVerifiedNotificationSpec({
          callerUid: authUser.uid,
          eventType,
          jobId,
          conversationId,
          previewText
        });
        if (!spec || spec.recipientUids.length === 0) {
          res.json({ ok: true, deliveredCount: 0, skipped: true });
          return;
        }
        const fcmTokens = [];
        const writePromises = [];
        for (const recipientUid of spec.recipientUids) {
          if (!isValidDocId(recipientUid)) continue;
          const notifRef = adminDb.collection("users").doc(recipientUid).collection("notifications").doc(spec.notificationId);
          writePromises.push(
            notifRef.set(
              {
                id: spec.notificationId,
                uid: recipientUid,
                kind: spec.kind,
                title: spec.title,
                body: spec.body,
                jobId: spec.jobId,
                conversationId: spec.conversationId,
                read: false,
                createdAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp()
              },
              { merge: true }
            )
          );
          writePromises.push(
            adminDb.collection("users").doc(recipientUid).collection("private").doc("fcm").get().then((snap) => {
              if (!snap.exists) return;
              const data = snap.data();
              if (data.pushEnabled && typeof data.fcmToken === "string" && data.fcmToken.trim()) {
                fcmTokens.push(data.fcmToken.trim());
              }
            })
          );
        }
        await Promise.all(writePromises);
        let fcmSuccessCount = 0;
        let fcmFailureCount = 0;
        if (fcmTokens.length > 0) {
          try {
            const uniqueTokens = Array.from(new Set(fcmTokens)).slice(0, 100);
            const batchResp = await adminMessaging.sendEachForMulticast({
              tokens: uniqueTokens,
              notification: {
                title: spec.title,
                body: spec.body
              },
              data: {
                kind: spec.kind,
                jobId: spec.jobId,
                conversationId: spec.conversationId,
                url: spec.link
              },
              webpush: {
                fcmOptions: {
                  link: spec.link
                }
              }
            });
            fcmSuccessCount = batchResp.successCount;
            fcmFailureCount = batchResp.failureCount;
          } catch (fcmErr) {
            if (!isIamPermissionError(fcmErr)) {
              console.warn(
                "Server FCM multicast skipped:",
                fcmErr instanceof Error ? fcmErr.message : String(fcmErr)
              );
            }
          }
        }
        res.json({
          ok: true,
          deliveredCount: spec.recipientUids.length,
          fcmSuccessCount,
          fcmFailureCount
        });
      } catch (err) {
        if (err instanceof Error && err.message === "FORBIDDEN_CALLER") {
          res.status(403).json({ ok: false, error: "Not authorized for this resource." });
          return;
        }
        if (isIamPermissionError(err)) {
          res.json({
            ok: false,
            iamPending: true,
            deliveredCount: 0
          });
          return;
        }
        console.error(
          "Push notify-event error:",
          err instanceof Error ? err.message : String(err)
        );
        res.status(500).json({ ok: false, error: "Failed to dispatch server notification." });
      }
    }
  );
  app.get("/api/kaam-ai/status", async (_req, res) => {
    const keyInfo = resolveGeminiApiKeyWithSource();
    const ai = getKaamAiClient();
    if (!ai || !keyInfo.apiKey) {
      console.warn("[KaamAI:Status] GEMINI_API_KEY is missing on server.");
      res.status(503).json({
        ok: false,
        configured: false,
        keySource: keyInfo.source,
        runtime: process.env.VERCEL ? "vercel" : "node",
        errorCode: "MISSING_API_KEY",
        activeModel: null,
        error: "GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in hosting Environment Variables / Settings > Secrets."
      });
      return;
    }
    const keyPrefix = keyInfo.apiKey.slice(0, 6);
    const now = Date.now();
    if (cachedModelAccessCheck && cachedModelAccessCheck.apiKeyPrefix === keyPrefix && now - cachedModelAccessCheck.checkedAtMs < MODEL_ACCESS_CACHE_TTL_MS) {
      res.status(cachedModelAccessCheck.activeModel ? 200 : 502).json({
        ok: Boolean(cachedModelAccessCheck.activeModel),
        configured: true,
        keySource: keyInfo.source,
        runtime: process.env.VERCEL ? "vercel" : "node",
        activeModel: cachedModelAccessCheck.activeModel,
        models: cachedModelAccessCheck.models
      });
      return;
    }
    const candidateModels = [
      KAAM_AI_PRIMARY_MODEL,
      KAAM_AI_FALLBACK_MODEL,
      KAAM_AI_TRANSCRIBE_MODEL
    ];
    const results = [];
    let verifiedModel = null;
    for (const modelName of candidateModels) {
      try {
        await ai.models.get({
          model: modelName,
          config: { abortSignal: AbortSignal.timeout(6e3) }
        });
        results.push({ model: modelName, accessible: true });
        if (!verifiedModel) verifiedModel = modelName;
      } catch (err) {
        results.push({
          model: modelName,
          accessible: false,
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    cachedModelAccessCheck = {
      checkedAtMs: now,
      apiKeyPrefix: keyPrefix,
      activeModel: verifiedModel,
      models: results
    };
    res.status(verifiedModel ? 200 : 502).json({
      ok: Boolean(verifiedModel),
      configured: true,
      keySource: keyInfo.source,
      runtime: process.env.VERCEL ? "vercel" : "node",
      activeModel: verifiedModel,
      models: results
    });
  });
  app.post("/api/kaam-ai/chat", async (req, res) => {
    const startedAt = Date.now();
    const clientIp = (Array.isArray(req.headers["x-forwarded-for"]) ? req.headers["x-forwarded-for"][0] : req.headers["x-forwarded-for"])?.split(",")[0].trim() || req.ip || "unknown";
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        errorCode: "RATE_LIMITED",
        error: "Too many Kaam AI requests. Please wait a moment and try again."
      });
      return;
    }
    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (!Array.isArray(body.contents) || body.contents.length === 0 || body.contents.length > 36) {
      res.status(400).json({
        ok: false,
        error: "Request must include a valid conversation contents array (1\u201336 turns)."
      });
      return;
    }
    const sanitizedContents = [];
    for (const item of body.contents) {
      if (!item || typeof item !== "object") {
        res.status(400).json({ ok: false, error: "Invalid content turn format." });
        return;
      }
      const turn = item;
      if (turn.role !== "user" && turn.role !== "model" || !Array.isArray(turn.parts) || turn.parts.length === 0) {
        res.status(400).json({ ok: false, error: "Each conversation turn must include role and parts." });
        return;
      }
      sanitizedContents.push({
        role: turn.role,
        parts: turn.parts
      });
    }
    const keyInfo = resolveGeminiApiKeyWithSource();
    const ai = getKaamAiClient();
    if (!ai) {
      console.error("[KaamAI:Chat] Missing GEMINI_API_KEY in server environment.");
      res.status(503).json({
        ok: false,
        errorCode: "MISSING_API_KEY",
        error: "Kaam AI is unavailable because GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in hosting Environment Variables / Settings > Secrets."
      });
      return;
    }
    const defaultCity = cleanText(body.userContext?.defaultCity, 60);
    const defaultArea = cleanText(body.userContext?.defaultArea, 100);
    const catalogContext = typeof body.userContext?.catalogContext === "string" ? body.userContext.catalogContext.slice(0, 2400) : "";
    const workerContext = typeof body.userContext?.workerContext === "string" ? body.userContext.workerContext.slice(0, 900) : "";
    const discoveryMode = body.userContext?.discoveryMode === "worker_discovery" ? "worker_discovery" : "auto";
    const contextNote = defaultCity || defaultArea ? `

Workspace location defaults (use if helpful, confirm when needed): City="${defaultCity || "Lahore"}", Area="${defaultArea || "not set"}".` : "";
    const fullSystemInstruction = `${buildKaamAiSystemInstruction(catalogContext, workerContext, discoveryMode)}${contextNote}`;
    const wantStream = body.stream === true;
    const now = Date.now();
    const attemptPlan = buildKaamAiModelAttemptPlan({
      fastModel: KAAM_AI_PRIMARY_MODEL,
      fallbackModel: KAAM_AI_FALLBACK_MODEL,
      wantStream,
      fastModelCooldownActive: now < geminiPrimaryCooldownUntilMs,
      fastTimeoutMs: KAAM_AI_PRIMARY_TIMEOUT_MS,
      fallbackTimeoutMs: KAAM_AI_FALLBACK_TIMEOUT_MS
    });
    let lastError = null;
    for (let attempt = 0; attempt < attemptPlan.length; attempt += 1) {
      const step = attemptPlan[attempt];
      const targetModel = step.model;
      const modelContents = sanitizeGeminiContentsForModel(
        sanitizedContents,
        step.stripThought
      );
      const modelConfig = {
        systemInstruction: fullSystemInstruction,
        tools: [{ functionDeclarations: KAAM_AI_TOOL_DECLARATIONS }],
        abortSignal: AbortSignal.timeout(step.timeoutMs),
        thinkingConfig: {
          thinkingLevel: targetModel === "gemini-3.1-flash-lite" ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW
        }
      };
      if (step.backoffMs > 0) {
        const jitter = Math.floor(Math.random() * 140);
        await new Promise((resolve) => setTimeout(resolve, step.backoffMs + jitter));
      }
      try {
        if (step.stream) {
          const streamResp = await ai.models.generateContentStream({
            model: targetModel,
            contents: modelContents,
            config: modelConfig
          });
          let sseHeadersInitialized = false;
          const ensureSseHeaders = () => {
            if (sseHeadersInitialized) return;
            sseHeadersInitialized = true;
            res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
            res.setHeader("Cache-Control", "no-cache, no-transform");
            res.setHeader("Connection", "keep-alive");
            res.flushHeaders?.();
          };
          let accumulatedText = "";
          const rawParts = [];
          const collectedCalls = [];
          const seenCallKeys = /* @__PURE__ */ new Set();
          for await (const chunk of streamResp) {
            const chunkText = typeof chunk.text === "string" ? chunk.text : "";
            const chunkParts = chunk.candidates?.[0]?.content?.parts;
            const chunkCalls = Array.isArray(chunk.functionCalls) ? chunk.functionCalls : [];
            if (chunkText) {
              ensureSseHeaders();
              accumulatedText += chunkText;
              res.write(`data: ${JSON.stringify({ type: "delta", text: chunkText })}

`);
            }
            if (Array.isArray(chunkParts)) {
              for (const part of chunkParts) {
                rawParts.push(part);
              }
            }
            for (const call of chunkCalls) {
              if (typeof call.name === "string" && call.name.length > 0) {
                const argsObj = call.args && typeof call.args === "object" ? call.args : {};
                const callKey = `${call.id || ""}:${call.name}:${JSON.stringify(argsObj)}`;
                if (!seenCallKeys.has(callKey)) {
                  seenCallKeys.add(callKey);
                  collectedCalls.push({
                    id: call.id || "",
                    name: call.name,
                    args: argsObj
                  });
                }
              }
            }
          }
          const mergedParts = mergeStreamParts(rawParts);
          const assistantContent = mergedParts.length > 0 ? { role: "model", parts: mergedParts } : accumulatedText ? { role: "model", parts: [{ text: accumulatedText }] } : null;
          if (!sseHeadersInitialized && !wantStream) {
            res.json({
              ok: true,
              model: targetModel,
              replyText: accumulatedText,
              functionCalls: collectedCalls,
              assistantContent
            });
            return;
          }
          ensureSseHeaders();
          res.write(
            `data: ${JSON.stringify({
              type: "done",
              ok: true,
              model: targetModel,
              replyText: accumulatedText,
              functionCalls: collectedCalls,
              assistantContent
            })}

`
          );
          res.end();
          return;
        }
        const response = await ai.models.generateContent({
          model: targetModel,
          contents: modelContents,
          config: modelConfig
        });
        const candidateContent = response.candidates?.[0]?.content ?? null;
        const functionCalls = (response.functionCalls || []).filter((call) => typeof call.name === "string" && call.name.length > 0).map((call) => ({
          id: call.id || "",
          name: call.name || "",
          args: call.args && typeof call.args === "object" ? call.args : {}
        }));
        const replyText = typeof response.text === "string" ? response.text : "";
        if (wantStream) {
          res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
          res.setHeader("Cache-Control", "no-cache, no-transform");
          res.setHeader("Connection", "keep-alive");
          res.flushHeaders?.();
          if (replyText) {
            res.write(`data: ${JSON.stringify({ type: "delta", text: replyText })}

`);
          }
          res.write(
            `data: ${JSON.stringify({
              type: "done",
              ok: true,
              model: targetModel,
              replyText,
              functionCalls,
              assistantContent: candidateContent
            })}

`
          );
          res.end();
          return;
        }
        res.json({
          ok: true,
          model: targetModel,
          replyText,
          functionCalls,
          assistantContent: candidateContent
        });
        return;
      } catch (err) {
        lastError = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        const shouldTryFallback = !parsedErr.isAuthError && (parsedErr.isTransient || parsedErr.status === 404 || parsedErr.status === 400);
        if (targetModel === KAAM_AI_PRIMARY_MODEL && shouldTryFallback) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (res.headersSent) {
          console.error(
            `[KaamAI:Chat] stream aborted model=${targetModel} status=${parsedErr.status} elapsedMs=${Date.now() - startedAt}: ${parsedErr.message}`
          );
          if (!res.writableEnded) {
            res.write(
              `data: ${JSON.stringify({
                type: "error",
                ok: false,
                errorCode: parsedErr.isAuthError ? "INVALID_API_KEY" : "UPSTREAM_GEMINI_ERROR",
                error: parsedErr.message
              })}

`
            );
            res.end();
          }
          return;
        }
        if (!shouldTryFallback || attempt === attemptPlan.length - 1) {
          break;
        }
      }
    }
    const finalParsed = extractReadableGeminiErrorMessage(lastError);
    console.error(
      `[KaamAI:Chat] failed status=${finalParsed.status} keySource=${keyInfo.source} elapsedMs=${Date.now() - startedAt}: ${finalParsed.message}`
    );
    res.status(finalParsed.status).json({
      ok: false,
      errorCode: finalParsed.isAuthError ? "INVALID_API_KEY" : "UPSTREAM_GEMINI_ERROR",
      error: finalParsed.message
    });
  });
  app.post("/api/kaam-ai/suggest-jobs", async (req, res) => {
    const startedAt = Date.now();
    const clientIp = (Array.isArray(req.headers["x-forwarded-for"]) ? req.headers["x-forwarded-for"][0] : req.headers["x-forwarded-for"])?.split(",")[0]?.trim() || req.ip || "unknown";
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        errorCode: "RATE_LIMITED",
        error: "Too many AI suggestion requests in a minute. Please wait a few seconds."
      });
      return;
    }
    const keyInfo = resolveGeminiApiKeyWithSource();
    const ai = getKaamAiClient();
    if (!ai) {
      console.error("[KaamAI:SuggestJobs] Missing GEMINI_API_KEY.");
      res.status(503).json({
        ok: false,
        errorCode: "MISSING_API_KEY",
        error: "GEMINI_API_KEY is not configured on the server."
      });
      return;
    }
    const rawBody = req.body && typeof req.body === "object" ? req.body : {};
    const completedJobs = (Array.isArray(rawBody.completedJobs) ? rawBody.completedJobs : []).filter((item) => Boolean(item && typeof item === "object")).slice(0, 12).map((item) => ({
      id: cleanText(item.id, 120),
      title: cleanText(item.title, 120),
      trade: cleanText(item.trade, 50),
      area: cleanText(item.area, 80),
      city: cleanText(item.city, 50),
      settledPricePkr: Number(item.settledPricePkr || 0) || 0,
      scopeItems: Array.isArray(item.scopeItems) ? item.scopeItems.map((s) => cleanText(s, 80)).filter(Boolean).slice(0, 4) : []
    })).filter((item) => item.title.length > 0);
    const openJobs = (Array.isArray(rawBody.openJobs) ? rawBody.openJobs : []).filter((item) => Boolean(item && typeof item === "object")).slice(0, 20).map((item) => ({
      id: cleanText(item.id, 120),
      title: cleanText(item.title, 120),
      trade: cleanText(item.trade, 50),
      area: cleanText(item.area, 80),
      city: cleanText(item.city, 50),
      offeredPricePkr: Number(item.offeredPricePkr || 0) || 0,
      urgency: cleanText(item.urgency, 20),
      description: cleanText(item.description, 180),
      scopeItems: Array.isArray(item.scopeItems) ? item.scopeItems.map((s) => cleanText(s, 80)).filter(Boolean).slice(0, 4) : []
    })).filter((item) => item.id.length > 0 && item.title.length > 0);
    if (completedJobs.length === 0 || openJobs.length === 0) {
      res.json({ ok: true, model: null, suggestions: [] });
      return;
    }
    const validOpenJobIds = new Set(openJobs.map((j) => j.id));
    const wp = rawBody.workerProfile && typeof rawBody.workerProfile === "object" ? rawBody.workerProfile : {};
    const workerSummary = {
      workerTitle: cleanText(wp.workerTitle, 80),
      trades: Array.isArray(wp.trades) ? wp.trades.map((t) => cleanText(t, 40)).filter(Boolean) : [],
      skillsSummary: cleanText(wp.skillsSummary, 220),
      city: cleanText(wp.city, 50) || "Lahore",
      area: cleanText(wp.area, 80),
      baseRate: Number(wp.baseRate || 0) || 0
    };
    const promptText = [
      "You are Kaam AI matching engine for skilled service workers in Pakistan.",
      "Cross-reference the worker past completed job history and worker profile with the active open customer listings.",
      "Pick up to 4 open listings that are the strongest match to jobs this worker has already completed successfully (matching task type, scope, appliance/repair specialty, area, or attractive PKR price).",
      "Return ONLY valid jobIds present in activeOpenJobs. Never invent IDs or past job titles.",
      "",
      `Worker Profile: ${JSON.stringify(workerSummary)}`,
      `Completed Job History: ${JSON.stringify(completedJobs)}`,
      `Active Open Customer Jobs: ${JSON.stringify(openJobs)}`
    ].join("\n");
    const now = Date.now();
    const modelsToTry = now < geminiPrimaryCooldownUntilMs ? [KAAM_AI_FALLBACK_MODEL, KAAM_AI_PRIMARY_MODEL] : [KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL];
    let lastErr = null;
    for (const targetModel of modelsToTry) {
      try {
        const resp = await ai.models.generateContent({
          model: targetModel,
          contents: [{ role: "user", parts: [{ text: promptText }] }],
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                suggestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      jobId: { type: Type.STRING },
                      similarPastJobTitle: { type: Type.STRING },
                      reason: { type: Type.STRING },
                      matchConfidence: { type: Type.STRING }
                    },
                    required: ["jobId", "similarPastJobTitle", "reason"]
                  }
                }
              },
              required: ["suggestions"]
            },
            thinkingConfig: {
              thinkingLevel: targetModel === "gemini-3.1-flash-lite" ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW
            },
            abortSignal: AbortSignal.timeout(2e4)
          }
        });
        const parsedJson = JSON.parse((resp.text ?? "{}").trim());
        const seenIds = /* @__PURE__ */ new Set();
        const suggestions = (Array.isArray(parsedJson.suggestions) ? parsedJson.suggestions : []).map((item) => ({
          jobId: cleanText(item.jobId, 120),
          similarPastJobTitle: cleanText(item.similarPastJobTitle, 120),
          reason: cleanText(item.reason, 220),
          matchConfidence: cleanText(item.matchConfidence, 20).toLowerCase() === "medium" ? "medium" : "high"
        })).filter((item) => {
          if (!item.jobId || !validOpenJobIds.has(item.jobId) || seenIds.has(item.jobId)) {
            return false;
          }
          seenIds.add(item.jobId);
          return Boolean(item.reason);
        }).slice(0, 4);
        res.json({ ok: true, model: targetModel, suggestions });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (targetModel === KAAM_AI_PRIMARY_MODEL && parsedErr.isTransient) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (parsedErr.isAuthError || !parsedErr.isTransient) {
          break;
        }
      }
    }
    const finalParsed = extractReadableGeminiErrorMessage(lastErr);
    console.error(
      `[KaamAI:SuggestJobs] failed status=${finalParsed.status} keySource=${keyInfo.source} elapsedMs=${Date.now() - startedAt}: ${finalParsed.message}`
    );
    res.status(finalParsed.status).json({
      ok: false,
      errorCode: finalParsed.isAuthError ? "INVALID_API_KEY" : "UPSTREAM_GEMINI_ERROR",
      error: finalParsed.message
    });
  });
  app.post(
    "/api/kaam-ai/notify-workers",
    requireFirebaseAuth,
    async (req, res) => {
      const authUser = req.authUser;
      if (!authUser) {
        res.status(401).json({ ok: false, error: "Unauthorized." });
        return;
      }
      if (!authUser.email_verified) {
        res.status(403).json({ ok: false, error: "Email verification required." });
        return;
      }
      const rawBody = req.body && typeof req.body === "object" ? req.body : {};
      const jobId = typeof rawBody.jobId === "string" ? rawBody.jobId.trim() : "";
      if (!isValidDocId(jobId)) {
        res.status(400).json({ ok: false, error: "Valid jobId is required." });
        return;
      }
      const rawWorkerIds = Array.isArray(rawBody.workerIds) ? rawBody.workerIds : [];
      const workerIds = Array.from(
        new Set(
          rawWorkerIds.filter((id) => isValidDocId(id)).map((id) => id.trim()).filter((id) => id !== authUser.uid)
        )
      ).slice(0, 25);
      if (workerIds.length === 0) {
        res.json({
          ok: true,
          jobId,
          notifiedCount: 0,
          fcmSuccessCount: 0,
          fcmFailureCount: 0
        });
        return;
      }
      try {
        const { adminDb, adminMessaging, FieldValue } = await getFirebaseAdminServices();
        const jobSnap = await adminDb.collection("jobs").doc(jobId).get();
        if (!jobSnap.exists) {
          res.status(404).json({ ok: false, error: "Posted job not found." });
          return;
        }
        const job = jobSnap.data();
        if (job.customerId !== authUser.uid) {
          res.status(403).json({ ok: false, error: "Only the job owner can notify workers for this job." });
          return;
        }
        const priceVal = Math.round(Number(job.offeredPrice || 0));
        const priceLabel = priceVal > 0 ? `Rs. ${priceVal.toLocaleString("en-PK")}` : "";
        const notifTitle = `Kaam AI Match in ${cleanText(job.area || job.city || "Your Area", 50)}`;
        const notifBody = cleanText(rawBody.summary, 160) || `${cleanText(job.title || "Service Task", 90)}${priceLabel ? ` \xB7 Offer ${priceLabel}` : ""}`;
        const notifId = `srv_ai_${jobId}`;
        const link = `/app?tab=worker&jobId=${encodeURIComponent(jobId)}`;
        const fcmTokens = [];
        const ops = [];
        for (const workerUid of workerIds) {
          ops.push(
            adminDb.collection("users").doc(workerUid).collection("notifications").doc(notifId).set(
              {
                id: notifId,
                uid: workerUid,
                kind: "new_job_match",
                title: notifTitle,
                body: notifBody,
                jobId,
                conversationId: "",
                read: false,
                createdAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp()
              },
              { merge: true }
            )
          );
          ops.push(
            adminDb.collection("users").doc(workerUid).collection("private").doc("fcm").get().then((snap) => {
              if (!snap.exists) return;
              const fcmData = snap.data();
              if (fcmData.pushEnabled && typeof fcmData.fcmToken === "string" && fcmData.fcmToken.trim()) {
                fcmTokens.push(fcmData.fcmToken.trim());
              }
            })
          );
        }
        await Promise.all(ops);
        let fcmSuccessCount = 0;
        let fcmFailureCount = 0;
        if (fcmTokens.length > 0) {
          try {
            const uniqueTokens = Array.from(new Set(fcmTokens)).slice(0, 100);
            const batchResp = await adminMessaging.sendEachForMulticast({
              tokens: uniqueTokens,
              notification: {
                title: notifTitle,
                body: notifBody
              },
              data: {
                kind: "new_job_match",
                jobId,
                url: link
              },
              webpush: {
                fcmOptions: { link }
              }
            });
            fcmSuccessCount = batchResp.successCount;
            fcmFailureCount = batchResp.failureCount;
          } catch (fcmErr) {
            if (!isIamPermissionError(fcmErr)) {
              console.warn(
                "Kaam AI FCM multicast skipped:",
                fcmErr instanceof Error ? fcmErr.message : String(fcmErr)
              );
            }
          }
        }
        res.json({
          ok: true,
          jobId,
          notifiedCount: workerIds.length,
          fcmSuccessCount,
          fcmFailureCount,
          deliveryMode: "push_and_live_feed"
        });
      } catch (err) {
        if (isIamPermissionError(err)) {
          res.json({
            ok: true,
            iamPending: true,
            jobId,
            notifiedCount: workerIds.length,
            fcmSuccessCount: 0,
            fcmFailureCount: 0,
            deliveryMode: "live_feed"
          });
          return;
        }
        console.error(
          "Kaam AI notify-workers error:",
          err instanceof Error ? err.message : String(err)
        );
        res.status(500).json({ ok: false, error: "Failed to notify eligible workers." });
      }
    }
  );
  app.post("/api/kaam-ai/verify-work", async (req, res) => {
    const startedAt = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({ ok: false, error: "Too many requests. Please wait a minute." });
      return;
    }
    const keyInfo = resolveGeminiApiKeyWithSource();
    const ai = getKaamAiClient();
    if (!ai) {
      console.error("[KaamAI:VerifyWork] Missing GEMINI_API_KEY.");
      res.status(503).json({
        ok: false,
        errorCode: "MISSING_API_KEY",
        error: "Kaam AI photo verification is unavailable because GEMINI_API_KEY is not configured on the server."
      });
      return;
    }
    const body = req.body;
    const rawBefore = Array.isArray(body?.beforePhotos) ? body.beforePhotos.slice(0, 2) : [];
    const rawAfter = Array.isArray(body?.afterPhotos) ? body.afterPhotos.slice(0, 2) : [];
    const beforeParts = rawBefore.map((item) => parseBase64DataUrl(item, "image/")).filter((x) => x !== null);
    const afterParts = rawAfter.map((item) => parseBase64DataUrl(item, "image/")).filter((x) => x !== null);
    if (afterParts.length === 0) {
      res.status(400).json({
        ok: false,
        errorCode: "INVALID_PHOTOS",
        error: "Please upload at least one After completion photo to run AI verification."
      });
      return;
    }
    const rawTitle = typeof body?.jobTitle === "string" && body.jobTitle.trim() ? body.jobTitle : typeof body?.title === "string" ? body.title : "";
    const jobTitle = rawTitle.trim() ? rawTitle.trim().slice(0, 120) : "Home maintenance task";
    const rawTrade = typeof body?.trade === "string" && body.trade.trim() ? body.trade : typeof body?.serviceType === "string" ? body.serviceType : "";
    const trade = rawTrade.trim() ? rawTrade.trim().slice(0, 80) : "skilled service";
    const jobDescription = typeof body?.description === "string" && body.description.trim() ? body.description.trim().slice(0, 240) : "";
    const scopeList = Array.isArray(body?.scopeItems) ? body.scopeItems.filter((s) => typeof s === "string" && s.trim().length > 0).slice(0, 8) : [];
    const contentParts = [];
    beforeParts.forEach((img, idx) => {
      contentParts.push({ text: `BEFORE photo #${idx + 1}:` });
      contentParts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    });
    afterParts.forEach((img, idx) => {
      contentParts.push({ text: `AFTER photo #${idx + 1}:` });
      contentParts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    });
    contentParts.push({
      text: `Compare the Before and After repair photos for this Kaam marketplace job and determine if the work appears genuinely completed.
Job Title: ${jobTitle}
Trade: ${trade}${jobDescription ? `
Description: ${jobDescription}` : ""}
Checklist Items: ${scopeList.length > 0 ? scopeList.join("; ") : "General repair"}
Return structured JSON with:
- verdict: "looks_completed" (if after photos clearly show completed repair matching the job), "unclear" (if lighting/angle prevents certainty or no clear before/after match), or "doesnt_match" (if after photos still show the broken issue or unrelated subject).
- confidence: "high", "medium", or "low".
- summary: concise 1-2 sentence explanation (<= 260 chars) mentioning specific visible evidence.`
    });
    const now = Date.now();
    const modelsToTry = now < geminiPrimaryCooldownUntilMs ? [KAAM_AI_FALLBACK_MODEL, KAAM_AI_PRIMARY_MODEL] : [KAAM_AI_PRIMARY_MODEL, KAAM_AI_FALLBACK_MODEL];
    let lastErr = null;
    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: contentParts },
          config: {
            systemInstruction: "You are a careful home-service photo inspector for Kaam in Pakistan. Be honest and concise. Do not fabricate certainty when photos are blurry or unrelated.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                verdict: {
                  type: Type.STRING,
                  description: "Must be looks_completed, unclear, or doesnt_match."
                },
                confidence: {
                  type: Type.STRING,
                  description: "Must be high, medium, or low."
                },
                summary: {
                  type: Type.STRING,
                  description: "Concise factual visual comparison summary under 260 characters."
                }
              },
              required: ["verdict", "confidence", "summary"]
            },
            thinkingConfig: {
              thinkingLevel: modelName === "gemini-3.1-flash-lite" ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW
            },
            abortSignal: AbortSignal.timeout(22e3)
          }
        });
        const rawJson = (response.text ?? "{}").trim();
        const parsed = JSON.parse(rawJson);
        const verdict = parsed.verdict === "looks_completed" || parsed.verdict === "doesnt_match" ? parsed.verdict : "unclear";
        const confidence = parsed.confidence === "high" || parsed.confidence === "low" ? parsed.confidence : "medium";
        const summary = typeof parsed.summary === "string" && parsed.summary.trim() ? parsed.summary.trim().slice(0, 280) : "Inspection finished.";
        console.info(
          `[KaamAI:VerifyWork] ok model=${modelName} verdict=${verdict} confidence=${confidence} elapsedMs=${Date.now() - startedAt}`
        );
        res.json({
          ok: true,
          model: modelName,
          verdict,
          confidence,
          summary
        });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (modelName === KAAM_AI_PRIMARY_MODEL && parsedErr.isTransient) {
          geminiPrimaryCooldownUntilMs = Date.now() + GEMINI_COOLDOWN_MS;
        }
        if (parsedErr.isAuthError || !parsedErr.isTransient) {
          break;
        }
      }
    }
    const finalErr = extractReadableGeminiErrorMessage(lastErr);
    console.error(
      `[KaamAI:VerifyWork] failed status=${finalErr.status} keySource=${keyInfo.source} elapsedMs=${Date.now() - startedAt}: ${finalErr.message}`
    );
    res.status(finalErr.status >= 400 ? finalErr.status : 503).json({
      ok: false,
      errorCode: finalErr.isAuthError ? "INVALID_API_KEY" : "UPSTREAM_GEMINI_ERROR",
      error: finalErr.message || "Could not analyze Before & After photos right now."
    });
  });
  app.post("/api/kaam-ai/transcribe", async (req, res) => {
    const startedAt = Date.now();
    const clientIp = req.ip || req.socket.remoteAddress || "unknown";
    if (!checkKaamAiRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        stage: "rate_limit",
        errorCode: "RATE_LIMITED",
        error: "Too many transcription requests. Please wait a minute and retry."
      });
      return;
    }
    const body = req.body;
    const parsedAudio = parseBase64DataUrl(body?.audioDataUrl, "audio/");
    if (!parsedAudio) {
      console.warn(
        `[KaamAI:Transcribe] stage=audio_validation failed payloadType=${typeof body?.audioDataUrl} prefix=${typeof body?.audioDataUrl === "string" ? body.audioDataUrl.slice(0, 48) : "n/a"}`
      );
      res.status(400).json({
        ok: false,
        stage: "audio_validation",
        errorCode: "INVALID_AUDIO",
        error: "Valid base64 audio clip is required for transcription."
      });
      return;
    }
    const keyInfo = resolveGeminiApiKeyWithSource();
    const ai = getKaamAiClient();
    const approxBytes = Math.round(parsedAudio.data.length * 3 / 4);
    console.info(
      `[KaamAI:Transcribe] start mimeType=${parsedAudio.mimeType} approxBytes=${approxBytes} keyConfigured=${Boolean(ai)} keySource=${keyInfo.source}`
    );
    if (!ai) {
      console.error("[KaamAI:Transcribe] stage=api_key_check failed GEMINI_API_KEY missing");
      res.status(503).json({
        ok: false,
        stage: "api_key_check",
        errorCode: "MISSING_API_KEY",
        error: "Voice transcription is unavailable because GEMINI_API_KEY is missing on the server. Add GEMINI_API_KEY in hosting Environment Variables / Settings > Secrets."
      });
      return;
    }
    const audioPart = {
      inlineData: {
        mimeType: parsedAudio.mimeType,
        data: parsedAudio.data
      }
    };
    const promptPart = {
      text: 'Transcribe this short voice note accurately into clean text in its spoken language (English, Urdu, or Roman Urdu). Return only the spoken transcript with no extra commentary. If no intelligible speech is present, return "[No speech detected]".'
    };
    const modelsToTry = [
      KAAM_AI_TRANSCRIBE_MODEL,
      KAAM_AI_PRIMARY_MODEL,
      KAAM_AI_FALLBACK_MODEL
    ];
    let lastErr = null;
    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: { parts: [audioPart, promptPart] },
          config: {
            abortSignal: AbortSignal.timeout(2e4)
          }
        });
        const transcript = (response.text ?? "").trim().slice(0, 600);
        console.info(
          `[KaamAI:Transcribe] ok model=${modelName} mimeType=${parsedAudio.mimeType} transcriptLen=${transcript.length} elapsedMs=${Date.now() - startedAt}`
        );
        res.json({
          ok: true,
          model: modelName,
          transcript: transcript || "[No speech detected in voice clip]"
        });
        return;
      } catch (err) {
        lastErr = err;
        const parsedErr = extractReadableGeminiErrorMessage(err);
        if (parsedErr.isAuthError) {
          console.error(
            `[KaamAI:Transcribe] auth failed model=${modelName} status=${parsedErr.status} elapsedMs=${Date.now() - startedAt}: ${parsedErr.message}`
          );
          res.status(parsedErr.status || 403).json({
            ok: false,
            stage: "api_key_auth",
            errorCode: "INVALID_API_KEY",
            error: parsedErr.message
          });
          return;
        }
      }
    }
    const finalErr = extractReadableGeminiErrorMessage(lastErr);
    console.error(
      `[KaamAI:Transcribe] failed status=${finalErr.status} mimeType=${parsedAudio.mimeType} elapsedMs=${Date.now() - startedAt}: ${finalErr.message}`
    );
    res.status(finalErr.status >= 400 ? finalErr.status : 503).json({
      ok: false,
      stage: "gemini_upstream",
      errorCode: "UPSTREAM_GEMINI_ERROR",
      error: finalErr.message || "Voice transcription could not complete right now. Please tap retry."
    });
  });
  app.use("/api/*", (_req, res) => {
    res.status(404).json({ ok: false, errorCode: "API_NOT_FOUND", error: "API route not found." });
  });
  app.use("/api", (err, _req, res, _next) => {
    const errObj = err && typeof err === "object" ? err : {};
    const rawStatus = typeof errObj.status === "number" ? errObj.status : typeof errObj.statusCode === "number" ? errObj.statusCode : 500;
    const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500;
    const isTooLarge = status === 413 || errObj.type === "entity.too.large";
    const isParseError = status === 400 && errObj.type === "entity.parse.failed";
    const errorCode = isTooLarge ? "PAYLOAD_TOO_LARGE" : isParseError ? "INVALID_JSON_BODY" : "API_INTERNAL_ERROR";
    const errorMessage = isTooLarge ? "Uploaded clip or photo exceeds the 2MB request size limit. Please record a shorter clip or smaller photo." : isParseError ? "Invalid JSON request payload." : typeof errObj.message === "string" && errObj.message.trim() ? errObj.message.trim() : "Unexpected API server error.";
    console.error(`[KaamAI:MiddlewareError] status=${status} code=${errorCode} msg=${errorMessage}`);
    if (!res.headersSent) {
      res.status(status).json({
        ok: false,
        errorCode,
        error: errorMessage
      });
    }
  });
  app.get("/robots.txt", (req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(buildRobotsTxt(getRequestOrigin(req)));
  });
  app.get("/sitemap.xml", (req, res) => {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(buildSitemapXml(getRequestOrigin(req)));
  });
}

// src/utils/vercelRouting.ts
function readFirstHeaderValue(headers, headerName) {
  if (!headers) return "";
  const raw = headers[headerName] ?? headers[headerName.toLowerCase()];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === "string" ? value.trim() : "";
}
function restoreVercelRequestUrl(rawUrl, headers) {
  const inputUrl = rawUrl && rawUrl.trim() ? rawUrl.trim() : "/";
  let parsed;
  try {
    parsed = new URL(inputUrl, "http://localhost");
  } catch {
    return inputUrl;
  }
  const kaamPath = parsed.searchParams.get("__kaamPath");
  if (kaamPath && kaamPath.startsWith("/")) {
    parsed.searchParams.delete("__kaamPath");
    const cleanPath = kaamPath.replace(/^\/+/, "/");
    const remainingSearch = parsed.searchParams.toString();
    return remainingSearch ? `${cleanPath}?${remainingSearch}` : cleanPath;
  }
  if (parsed.pathname === "/api/index" || parsed.pathname === "/api/index.mjs") {
    const candidates = [
      readFirstHeaderValue(headers, "x-vercel-original-url"),
      readFirstHeaderValue(headers, "x-invoke-path"),
      readFirstHeaderValue(headers, "x-matched-path")
    ];
    for (const candidate of candidates) {
      if (!candidate) continue;
      let candidatePath = candidate;
      let candidateSearch = "";
      try {
        const parsedCandidate = new URL(candidate, "http://localhost");
        candidatePath = parsedCandidate.pathname;
        candidateSearch = parsedCandidate.search;
      } catch {
      }
      if (candidatePath.startsWith("/api/") && candidatePath !== "/api/index" && candidatePath !== "/api/index.mjs" || candidatePath === "/robots.txt" || candidatePath === "/sitemap.xml") {
        const searchToKeep = candidateSearch || parsed.search;
        return `${candidatePath}${searchToKeep}`;
      }
    }
  }
  return `${parsed.pathname}${parsed.search}`;
}

// serverVercel.ts
var cachedApp = null;
function getExpressApp() {
  if (cachedApp) return cachedApp;
  const app = express2();
  mountKaamApiRoutes(app);
  cachedApp = app;
  return cachedApp;
}
async function handler(req, res) {
  return await new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      res.removeListener("finish", finish);
      res.removeListener("close", finish);
      res.removeListener("error", finish);
      resolve();
    };
    res.on("finish", finish);
    res.on("close", finish);
    res.on("error", finish);
    try {
      req.url = restoreVercelRequestUrl(req.url, req.headers);
      const app = getExpressApp();
      app(req, res);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[KaamAI:VercelHandler] Unhandled serverless error:", message);
      if (!res.headersSent) {
        res.status(500).json({
          ok: false,
          errorCode: "SERVER_HANDLER_ERROR",
          error: `Kaam server handler failed: ${message}`
        });
      }
      finish();
    }
  });
}
export {
  handler as default
};
