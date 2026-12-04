// src/utils/seo.ts
var DEFAULT_OG_IMAGE_PATH = "/og-kaam-1200x630.png";
var DEFAULT_OG_IMAGE_ALT = "Kaam Services Marketplace — Hire Verified Skilled Workers in Pakistan";
var ROUTE_SEO_MAP$1 = {
	"/": {
		title: "کام · Kaam — Hire Verified Skilled Workers in Pakistan",
		description: "Hire trusted plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan. Offer your own Rupee budget and pay after work is completed."
	},
	"/app": {
		title: "Marketplace & Live Map · کام · Kaam Home Services",
		description: "Post a home repair task in Pakistan, compare local worker bids, explore the live service map, chat directly, and verify arrival with a 4-digit PIN."
	},
	"/hired-jobs": {
		title: "Hired & Active Service Jobs · کام · Kaam Home Services",
		description: "Track your hired workers, active jobs, live arrival PINs, before and after repair photos, payments, and service feedback in one clean view.",
		robots: "noindex, nofollow"
	},
	"/ai": {
		title: "Kaam AI Job Assistant · کام اے آئی · Kaam Services",
		description: "Chat with Kaam AI in Urdu, Roman Urdu, or English to describe home repair problems, estimate fair PKR rates, and notify nearby verified workers."
	},
	"/login": {
		title: "Sign In to Your Account · کام · Kaam Pakistan",
		description: "Sign in to your Kaam account to post home service requests, message local technicians, review bids, track arrival PINs, or manage worker jobs.",
		robots: "noindex, nofollow"
	},
	"/signup": {
		title: "Create a Verified Account · کام · Kaam Pakistan",
		description: "Register on Kaam with name, phone number, email, and CNIC verification to book trusted local technicians or accept nearby skilled jobs.",
		robots: "noindex, nofollow"
	},
	"/profile": {
		title: "My Profile, Tasks, Earnings & Referrals · کام · Kaam",
		description: "Manage your Kaam profile, active and completed service tasks, favorite workers, referral credits, and private monthly worker earnings reports.",
		robots: "noindex, nofollow"
	},
	"/about": {
		title: "About کام · Kaam — Direct Skilled Work Marketplace",
		description: "Learn how Kaam connects households and verified technicians across Pakistan with transparent Rupee pricing, readiness checks, and zero middleman fees."
	},
	"/founder": {
		title: "Meet Ayan Ahmed, Founder of Empact & کام · Kaam",
		description: "Meet Ayan Ahmed, the 14-year-old AI CEO, founder of Empact, graphic designer, and Silver Tier Swag Winner 2026 building Kaam for skilled workers."
	},
	"/contact": {
		title: "Contact Support & Safety Team · کام · Kaam Pakistan",
		description: "Send questions, feedback, account help requests, or service complaints directly to verified Kaam safety staff for prompt review and follow-up."
	},
	"/admin": {
		title: "Staff Safety & CNIC Moderation Console · کام · Kaam",
		description: "Restricted staff console for verified Kaam moderators to review CNIC identity uploads, resolve user disputes, and handle support inquiries.",
		robots: "noindex, nofollow"
	},
	"/privacy": {
		title: "Privacy Policy & Data Protection · کام · Kaam",
		description: "Read how Kaam isolates CNIC verification documents, phone numbers, street addresses, and payment records using strict owner-only security rules."
	},
	"/terms": {
		title: "Terms & Conditions of Service · کام · Kaam Pakistan",
		description: "Review Kaam marketplace terms covering honest booking requests, CNIC identity checks, arrival PIN handshakes, direct payments, and safety standards."
	},
	"/client-policy": {
		title: "Client Fair Booking & Safety Policy · کام · Kaam",
		description: "Guidelines for Kaam customers on workspace access readiness, fair Rupee offers, safe arrival PIN confirmation, and timely direct worker payment."
	},
	"/worker-policy": {
		title: "Worker Conduct & Quality Policy · کام · Kaam Pakistan",
		description: "Guidelines for skilled workers on Kaam covering accurate trade skills, honest bidding, arrival verification PIN entry, and fair customer service."
	}
};
var NOT_FOUND_SEO = {
	title: "404 Page Not Found · کام · Kaam Home Services",
	description: "The page you requested was not found on Kaam. Browse verified plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan.",
	robots: "noindex, nofollow"
};
function isKnownAppRoute(path) {
	return Object.prototype.hasOwnProperty.call(ROUTE_SEO_MAP$1, path);
}
function getPageSeo(route) {
	if (route === "/404") return NOT_FOUND_SEO;
	if (isKnownAppRoute(route)) return ROUTE_SEO_MAP$1[route];
	return NOT_FOUND_SEO;
}
function getBreadcrumbsForRoute(route) {
	switch (route) {
		case "/": return [{
			label: "Home",
			route: "/"
		}];
		case "/app": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Marketplace",
			route: "/app"
		}];
		case "/hired-jobs": return [
			{
				label: "Home",
				route: "/"
			},
			{
				label: "Marketplace",
				route: "/app"
			},
			{
				label: "Hired Jobs",
				route: "/hired-jobs"
			}
		];
		case "/ai": return [
			{
				label: "Home",
				route: "/"
			},
			{
				label: "Marketplace",
				route: "/app"
			},
			{
				label: "Kaam AI",
				route: "/ai"
			}
		];
		case "/about": return [{
			label: "Home",
			route: "/"
		}, {
			label: "About Us",
			route: "/about"
		}];
		case "/founder": return [
			{
				label: "Home",
				route: "/"
			},
			{
				label: "About Us",
				route: "/about"
			},
			{
				label: "Founder (Ayan Ahmed)",
				route: "/founder"
			}
		];
		case "/contact": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Contact Us",
			route: "/contact"
		}];
		case "/privacy": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Privacy Policy",
			route: "/privacy"
		}];
		case "/terms": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Terms & Conditions",
			route: "/terms"
		}];
		case "/client-policy": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Client Policy",
			route: "/client-policy"
		}];
		case "/worker-policy": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Worker Policy",
			route: "/worker-policy"
		}];
		case "/profile": return [
			{
				label: "Home",
				route: "/"
			},
			{
				label: "Marketplace",
				route: "/app"
			},
			{
				label: "My Profile & Tasks",
				route: "/profile"
			}
		];
		case "/login": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Sign In",
			route: "/login"
		}];
		case "/signup": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Create Account",
			route: "/signup"
		}];
		case "/admin": return [{
			label: "Home",
			route: "/"
		}, {
			label: "Admin Console",
			route: "/admin"
		}];
		default: return [{
			label: "Home",
			route: "/"
		}, {
			label: "Page Not Found",
			route: "/404"
		}];
	}
}
function buildOrganizationJsonLd(origin) {
	const cleanOrigin = origin.replace(/\/+$/, "");
	const ogImageUrl = `${cleanOrigin}${DEFAULT_OG_IMAGE_PATH}`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": `${cleanOrigin}/#organization`,
				name: "کام · Kaam",
				alternateName: "Kaam Services Marketplace",
				url: `${cleanOrigin}/`,
				logo: {
					"@type": "ImageObject",
					url: `${cleanOrigin}/pwa-512x512.png`,
					width: 512,
					height: 512
				},
				image: ogImageUrl,
				description: "Direct skilled worker marketplace in Pakistan connecting households and businesses with CNIC-verified plumbers, electricians, carpenters, cleaners, and AC technicians.",
				founder: {
					"@type": "Person",
					name: "Ayan Ahmed",
					url: `${cleanOrigin}/founder`,
					sameAs: ["https://www.linkedin.com/in/ayan-ahmed1712"]
				},
				sameAs: ["https://www.linkedin.com/in/ayan-ahmed1712"],
				contactPoint: {
					"@type": "ContactPoint",
					contactType: "customer support",
					url: `${cleanOrigin}/contact`,
					availableLanguage: ["English", "Urdu"]
				},
				areaServed: [
					{
						"@type": "Country",
						name: "Pakistan"
					},
					{
						"@type": "City",
						name: "Lahore"
					},
					{
						"@type": "City",
						name: "Karachi"
					},
					{
						"@type": "City",
						name: "Islamabad"
					},
					{
						"@type": "City",
						name: "Rawalpindi"
					},
					{
						"@type": "City",
						name: "Faisalabad"
					},
					{
						"@type": "City",
						name: "Multan"
					}
				]
			},
			{
				"@type": "WebSite",
				"@id": `${cleanOrigin}/#website`,
				url: `${cleanOrigin}/`,
				name: "کام · Kaam",
				publisher: { "@id": `${cleanOrigin}/#organization` },
				inLanguage: ["en", "ur"],
				potentialAction: {
					"@type": "SearchAction",
					target: `${cleanOrigin}/app?q={search_term_string}`,
					"query-input": "required name=search_term_string"
				}
			},
			{
				"@type": "WebApplication",
				"@id": `${cleanOrigin}/#webapp`,
				name: "کام · Kaam",
				url: `${cleanOrigin}/app`,
				applicationCategory: "BusinessApplication",
				operatingSystem: "Web",
				description: "Hire trusted plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan with transparent Rupee pricing.",
				image: ogImageUrl,
				publisher: { "@id": `${cleanOrigin}/#organization` }
			}
		]
	};
}
function buildBreadcrumbListJsonLd(route, origin) {
	const cleanOrigin = origin.replace(/\/+$/, "");
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: getBreadcrumbsForRoute(route).map((item, idx) => ({
			"@type": "ListItem",
			position: idx + 1,
			name: item.label,
			item: `${cleanOrigin}${item.route === "/" ? "/" : item.route}`
		}))
	};
}
// src/data/locations.ts
var CITY_CENTER_COORDS = {
	lahore: {
		lat: 31.5204,
		lng: 74.3587
	},
	karachi: {
		lat: 24.8607,
		lng: 67.0011
	},
	islamabad: {
		lat: 33.6844,
		lng: 73.0479
	},
	rawalpindi: {
		lat: 33.5651,
		lng: 73.0169
	},
	faisalabad: {
		lat: 31.4504,
		lng: 73.135
	},
	multan: {
		lat: 30.1575,
		lng: 71.5249
	},
	peshawar: {
		lat: 34.0151,
		lng: 71.5249
	},
	quetta: {
		lat: 30.1798,
		lng: 66.975
	}
};
var NEIGHBORHOOD_ANCHORS = [
	{
		city: "Lahore",
		area: "Gulberg III",
		locationName: "Gulberg III, Lahore",
		lat: 31.5102,
		lng: 74.3441
	},
	{
		city: "Lahore",
		area: "Model Town",
		locationName: "Model Town, Lahore",
		lat: 31.4805,
		lng: 74.3239
	},
	{
		city: "Lahore",
		area: "DHA Phase 5",
		locationName: "DHA Phase 5, Lahore",
		lat: 31.4664,
		lng: 74.4092
	},
	{
		city: "Lahore",
		area: "DHA Phase 6",
		locationName: "DHA Phase 6, Lahore",
		lat: 31.4671,
		lng: 74.4426
	},
	{
		city: "Lahore",
		area: "Johar Town",
		locationName: "Johar Town, Lahore",
		lat: 31.4697,
		lng: 74.2728
	},
	{
		city: "Lahore",
		area: "Bahria Town",
		locationName: "Bahria Town, Lahore",
		lat: 31.3679,
		lng: 74.1815
	},
	{
		city: "Lahore",
		area: "Wapda Town",
		locationName: "Wapda Town, Lahore",
		lat: 31.4314,
		lng: 74.2644
	},
	{
		city: "Lahore",
		area: "Cavalry Ground",
		locationName: "Cavalry Ground, Lahore",
		lat: 31.5011,
		lng: 74.3665
	},
	{
		city: "Lahore",
		area: "Shadman",
		locationName: "Shadman, Lahore",
		lat: 31.5396,
		lng: 74.3282
	},
	{
		city: "Karachi",
		area: "Clifton",
		locationName: "Clifton Block 4, Karachi",
		lat: 24.8138,
		lng: 67.0299
	},
	{
		city: "Karachi",
		area: "DHA Phase 6",
		locationName: "DHA Phase 6, Karachi",
		lat: 24.7937,
		lng: 67.0645
	},
	{
		city: "Karachi",
		area: "Gulshan-e-Iqbal",
		locationName: "Gulshan-e-Iqbal, Karachi",
		lat: 24.9204,
		lng: 67.0942
	},
	{
		city: "Karachi",
		area: "PECHS",
		locationName: "PECHS Block 2, Karachi",
		lat: 24.8719,
		lng: 67.0598
	},
	{
		city: "Karachi",
		area: "North Nazimabad",
		locationName: "North Nazimabad, Karachi",
		lat: 24.9404,
		lng: 67.0345
	},
	{
		city: "Karachi",
		area: "Saddar",
		locationName: "Saddar, Karachi",
		lat: 24.8608,
		lng: 67.0261
	},
	{
		city: "Islamabad",
		area: "F-6",
		locationName: "Sector F-6 Markaz, Islamabad",
		lat: 33.7294,
		lng: 73.0752
	},
	{
		city: "Islamabad",
		area: "F-7",
		locationName: "Sector F-7 Jinnah Super, Islamabad",
		lat: 33.7215,
		lng: 73.0561
	},
	{
		city: "Islamabad",
		area: "F-10",
		locationName: "Sector F-10 Markaz, Islamabad",
		lat: 33.6946,
		lng: 73.0124
	},
	{
		city: "Islamabad",
		area: "G-11",
		locationName: "Sector G-11 Markaz, Islamabad",
		lat: 33.6686,
		lng: 72.9963
	},
	{
		city: "Islamabad",
		area: "E-11",
		locationName: "Sector E-11, Islamabad",
		lat: 33.7026,
		lng: 72.9718
	},
	{
		city: "Islamabad",
		area: "DHA Phase 2",
		locationName: "DHA Phase 2, Islamabad",
		lat: 33.5249,
		lng: 73.1537
	},
	{
		city: "Rawalpindi",
		area: "Bahria Town",
		locationName: "Bahria Town Phase 7, Rawalpindi",
		lat: 33.4945,
		lng: 73.0998
	},
	{
		city: "Rawalpindi",
		area: "Saddar",
		locationName: "Saddar, Rawalpindi",
		lat: 33.5955,
		lng: 73.0532
	},
	{
		city: "Rawalpindi",
		area: "Chaklala Scheme 3",
		locationName: "Chaklala Scheme 3, Rawalpindi",
		lat: 33.5754,
		lng: 73.0811
	},
	{
		city: "Rawalpindi",
		area: "Satellite Town",
		locationName: "Satellite Town, Rawalpindi",
		lat: 33.6352,
		lng: 73.0719
	},
	{
		city: "Faisalabad",
		area: "Peoples Colony",
		locationName: "Peoples Colony No. 1, Faisalabad",
		lat: 31.4119,
		lng: 73.1086
	},
	{
		city: "Faisalabad",
		area: "Madina Town",
		locationName: "Madina Town, Faisalabad",
		lat: 31.4252,
		lng: 73.1235
	},
	{
		city: "Multan",
		area: "Cantt",
		locationName: "Multan Cantt, Multan",
		lat: 30.1846,
		lng: 71.4487
	},
	{
		city: "Multan",
		area: "Model Town",
		locationName: "Model Town, Multan",
		lat: 30.2145,
		lng: 71.4841
	},
	{
		city: "Peshawar",
		area: "Hayatabad",
		locationName: "Hayatabad Phase 3, Peshawar",
		lat: 33.9721,
		lng: 71.4449
	},
	{
		city: "Peshawar",
		area: "University Town",
		locationName: "University Town, Peshawar",
		lat: 33.9987,
		lng: 71.4859
	},
	{
		city: "Quetta",
		area: "Jinnah Town",
		locationName: "Jinnah Town, Quetta",
		lat: 30.1931,
		lng: 66.9896
	}
];
// src/data/services.ts
var CORE_SERVICES = [
	{
		id: "plumber",
		nameEn: "Plumber",
		nameUr: "پلمبر",
		tagline: "Fix leaking taps, blocked sinks, water motors, pipes & bathroom fittings",
		taglineUr: "لیک نلکے، بند سنک، واٹر موٹر، پائپ اور باتھ روم فٹنگ کی مرمت",
		typicalRangeLabel: "Rs. 800 – 3,500",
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
		nameUr: "بڑھئی",
		tagline: "Repair door locks, cabinet hinges, wardrobes, shelves & wooden furniture",
		taglineUr: "دروازے کے تالے، الماری کے قبضے، شیلف اور لکڑی کے فرنیچر کا کام",
		typicalRangeLabel: "Rs. 1,000 – 4,500",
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
		nameUr: "گھر کی صفائی",
		tagline: "Deep-clean bedrooms, kitchens, washrooms, windows, carpets & sofas",
		taglineUr: "کمروں، کچن، باتھ روم، کھڑکیوں، صوفوں اور قالین کی مکمل صفائی",
		typicalRangeLabel: "Rs. 1,200 – 5,000",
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
		nameUr: "استری والا",
		tagline: "Get shirts, suits, shalwar kameez & curtains neatly steam-pressed at home",
		taglineUr: "گھر بیٹھے قمیض شلوار، سوٹ اور پردوں کی معیاری استری اور تہہ بندی",
		typicalRangeLabel: "Rs. 500 – 2,000",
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
		nameUr: "الیکٹریشن",
		tagline: "Install fans, repair switchboards, fix breaker trips & inspect UPS wiring",
		taglineUr: "پنکھے، سوئچ بورڈ، بریکر ٹرپنگ، یو پی ایس وائرنگ اور لائٹس کی تنصیب",
		typicalRangeLabel: "Rs. 800 – 3,500",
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
		nameUr: "اے سی مرمت",
		tagline: "Service split ACs, refill cooling gas, fix leaks, fridges & washing machines",
		taglineUr: "اسپلٹ اے سی سروس، گیس چیک، پانی کی لیکج، فریج اور واشنگ مشین کی مرمت",
		typicalRangeLabel: "Rs. 1,500 – 5,500",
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
	nameUr: "دیگر خدمات",
	tagline: "Painter, mason, welder, gardener, movers, pest control or your custom service",
	taglineUr: "پینٹر، مستری، ویلڈر، مالی، شفٹنگ، پیسٹ کنٹرول یا کوئی بھی کسٹم سروس",
	typicalRangeLabel: "Rs. 800 – 6,000",
	suggestedStartPrice: 1200,
	quickTasks: [
		"On-site inspection & repair work",
		"Material / fixture installation",
		"Full maintenance & cleanup",
		"Urgent single-visit fix"
	]
};
var OTHER_PRESET_SERVICES = [
	{
		name: "Painter",
		nameUr: "پینٹر",
		suggestedStartPrice: 2500,
		quickTasks: [
			"Single wall or damp patch touch-up",
			"Full bedroom or lounge repaint",
			"Wooden door or gate enamel coat",
			"Wall putty & crack filling"
		]
	},
	{
		name: "Mason & Tile Fixer",
		nameUr: "مستری / ٹائل",
		suggestedStartPrice: 2e3,
		quickTasks: [
			"Loose floor or wall tile replacement",
			"Cement plaster / wall crack repair",
			"Washroom grouting & waterproofing",
			"Marble or skirting repair"
		]
	},
	{
		name: "Welder & Ironwork",
		nameUr: "ویلڈر",
		suggestedStartPrice: 1500,
		quickTasks: [
			"Main gate hinge or latch welding",
			"Window safety grill repair",
			"Stair railing / frame reinforcement",
			"Metal door lock welding"
		]
	},
	{
		name: "Gardener & Lawn Care",
		nameUr: "مالی",
		suggestedStartPrice: 1200,
		quickTasks: [
			"Lawn mowing & edging",
			"Hedge trimming & pruning",
			"Seasonal planting & soil work",
			"Garden cleanup & leaf clearing"
		]
	},
	{
		name: "Movers & Shifting",
		nameUr: "سامان منتقلی",
		suggestedStartPrice: 3e3,
		quickTasks: [
			"Heavy furniture room-to-room shift",
			"Appliance loading & unloading",
			"Box packing & wrapping help",
			"Single-pickup house shifting"
		]
	},
	{
		name: "Solar & UPS Technician",
		nameUr: "سولر ٹیکنیشن",
		suggestedStartPrice: 1800,
		quickTasks: [
			"Solar panel cleaning & wiring check",
			"Inverter / battery terminal service",
			"Backup load troubleshooting",
			"Breaker & earthing check"
		]
	},
	{
		name: "Pest Control",
		nameUr: "جراثیم کشی",
		suggestedStartPrice: 2200,
		quickTasks: [
			"Kitchen cockroach gel & spray treatment",
			"Termite inspection & barrier spray",
			"Full home mosquito & insect fogging",
			"Bedbug room treatment"
		]
	},
	{
		name: "General Handyman & Drilling",
		nameUr: "عام مرمت",
		suggestedStartPrice: 1e3,
		quickTasks: [
			"TV wall bracket or mirror mounting",
			"Doorbell, hook & curtain drilling",
			"Flat-pack furniture assembly",
			"Multiple small household fixes"
		]
	}
];
var LEGACY_EXTRA_SERVICES = [{
	id: "painter",
	nameEn: "Painter",
	nameUr: "پینٹر",
	tagline: "Wall touch-ups, dampness priming, doors & full room coats",
	typicalRangeLabel: "Rs. 1,500 – 8,000",
	suggestedStartPrice: 2500,
	quickTasks: [
		"Single wall / damp patch touch-up",
		"Full bedroom or lounge repaint",
		"Wooden door or gate enamel coat",
		"Wall putty & crack filling",
		"Ceiling whitewash / weather shield"
	]
}, {
	id: "handyman",
	nameEn: "General Handyman",
	nameUr: "عام مرمت",
	tagline: "Drilling, TV mounting, minor fixes & multi-task home jobs",
	typicalRangeLabel: "Rs. 700 – 2,500",
	suggestedStartPrice: 1e3,
	quickTasks: [
		"TV wall bracket or mirror mounting",
		"Doorbell, hook & hardware drilling",
		"Flat-pack furniture assembly",
		"Window mesh / weatherstrip repair",
		"Multiple small household fixes"
	]
}];
var SERVICE_CATALOG = [...CORE_SERVICES, OTHER_SERVICE_DEF];
var SERVICE_BY_ID = [
	...CORE_SERVICES,
	...LEGACY_EXTRA_SERVICES,
	OTHER_SERVICE_DEF
].reduce((acc, item) => {
	acc[item.id] = item;
	return acc;
}, {});
var POPULAR_CITIES = [
	"Lahore",
	"Karachi",
	"Islamabad",
	"Rawalpindi",
	"Faisalabad",
	"Multan",
	"Peshawar",
	"Quetta"
];
// src/utils/kaamLogic.ts
function sanitizeText(value, maxLength) {
	return value.trim().slice(0, maxLength);
}
function formatCurrencyRs(amount) {
	return `Rs. ${(Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0).toLocaleString("en-US")}`;
}
function adjustOfferPrice(current, delta) {
	const next = Math.round((Number.isFinite(current) ? current : 0) + delta);
	if (next < 100) return 100;
	if (next > 1e6) return 1e6;
	return next;
}
function getJobServiceDisplayName(job) {
	if (job.serviceType === "other") return (job.customServiceName || "").trim() || "Other Service";
	return SERVICE_BY_ID[job.serviceType]?.nameEn || "Service";
}
function buildStructuredJobTitle(serviceType, scopeItems, customServiceName) {
	const label = serviceType === "other" ? (customServiceName || "").trim() || "Other Service" : SERVICE_BY_ID[serviceType]?.nameEn || "Service";
	const cleanItems = scopeItems.map((item) => item.trim()).filter(Boolean);
	if (cleanItems.length === 0) return `${label} service request`.slice(0, 120);
	if (cleanItems.length === 1) return `${label}: ${cleanItems[0]}`.slice(0, 120);
	return `${label}: ${cleanItems[0]} + ${cleanItems.length - 1} more`.slice(0, 120);
}
function buildTaskSubmissionConfirmation(input) {
	const cleanArea = sanitizeText(input.area || "", 60);
	const cleanCity = sanitizeText(input.city || "", 40);
	const locationName = cleanArea && cleanCity ? `${cleanArea}, ${cleanCity}` : cleanArea || cleanCity || "Pakistan";
	const target = sanitizeText(input.targetWorkerName || "", 60);
	return {
		jobId: sanitizeText(input.jobId || "", 80),
		title: sanitizeText(input.title || "Service Request", 120),
		locationName,
		priceLabel: formatCurrencyRs(input.offeredPrice),
		targetWorkerName: target || void 0
	};
}
function validateJobDraft(draft) {
	const errors = {};
	if (!SERVICE_BY_ID[draft.serviceType]) errors.serviceType = "Select a service category.";
	if (draft.serviceType === "other" && (draft.customServiceName || "").trim().length < 2) errors.customServiceName = "Pick a service from More Services or write your service name.";
	const cleanTasks = draft.scopeItems.map((s) => s.trim()).filter(Boolean);
	if (cleanTasks.length === 0) errors.scopeItems = "Select or add at least one work task so workers can quote accurately.";
	if (cleanTasks.length > 10) errors.scopeItems = "Please keep work tasks to 10 items or fewer.";
	if (draft.city.trim().length < 2) errors.city = "Enter your city (at least 2 characters).";
	if (draft.area.trim().length < 2) errors.area = "Enter your neighborhood or area (at least 2 characters).";
	if (!Number.isFinite(draft.offeredPrice) || draft.offeredPrice < 100 || draft.offeredPrice > 1e6) errors.offeredPrice = "Offer price must be between Rs. 100 and Rs. 1,000,000.";
	if (draft.address.trim().length < 2) errors.address = "Enter your street or house reference (hidden until you accept an offer).";
	if (draft.phone.trim().length < 5) errors.phone = "Enter a valid contact phone number (hidden until you accept an offer).";
	if (!draft.siteAccessConfirmed) errors.siteAccessConfirmed = "Please verify that workspace and building/gate access will be ready for the worker.";
	if (!draft.equipmentReadyConfirmed) errors.equipmentReadyConfirmed = "Please verify required utilities/materials or tool availability before posting.";
	if ((draft.readinessNote || "").trim().length > 200) errors.readinessNote = "Equipment & access note must be 200 characters or fewer.";
	return {
		valid: Object.keys(errors).length === 0,
		errors
	};
}
function getJobReadinessInfo(job) {
	const siteAccessConfirmed = job.siteAccessConfirmed === true;
	const equipmentReadyConfirmed = job.equipmentReadyConfirmed === true;
	const isVerified = siteAccessConfirmed && equipmentReadyConfirmed;
	const note = sanitizeText(job.readinessNote || "", 200);
	if (isVerified) return {
		isVerified: true,
		siteAccessConfirmed,
		equipmentReadyConfirmed,
		statusLabel: "Verified: Site Access & Equipment Ready",
		detailLabel: "Customer confirmed clear workspace access and on-site utilities/supplies.",
		note
	};
	return {
		isVerified: false,
		siteAccessConfirmed,
		equipmentReadyConfirmed,
		statusLabel: "Access & Equipment Not Verified",
		detailLabel: "Posted before readiness verification or unconfirmed. Confirm site access, ladders, and supplies before arriving.",
		note
	};
}
function compareOfferToTarget(proposedPrice, customerOffer) {
	const diff = Math.round(proposedPrice - customerOffer);
	if (diff === 0) return {
		diff: 0,
		label: "Matches your price",
		tone: "equal"
	};
	if (diff < 0) return {
		diff,
		label: `${formatCurrencyRs(Math.abs(diff))} below your offer`,
		tone: "lower"
	};
	return {
		diff,
		label: `+${formatCurrencyRs(diff)} above your offer`,
		tone: "higher"
	};
}
function deterministicMicroOffset(seed) {
	let h = 0;
	for (let i = 0; i < seed.length; i += 1) h = (h * 33 + seed.charCodeAt(i)) % 1e4;
	const angle = h % 360 * Math.PI / 180;
	const distDeg = .004 + h % 13 * 7e-4;
	return {
		dLat: Math.sin(angle) * distDeg,
		dLng: Math.cos(angle) * distDeg
	};
}
function resolveLocationCoordinates(params) {
	const cleanArea = (params.area || "").trim();
	const cleanCity = (params.city || "").trim() || "Lahore";
	const fallbackLabel = (params.locationName || "").trim() || (cleanArea ? `${cleanArea}, ${cleanCity}` : cleanCity);
	if (typeof params.explicitLat === "number" && typeof params.explicitLng === "number" && Number.isFinite(params.explicitLat) && Number.isFinite(params.explicitLng) && Math.abs(params.explicitLat) > .01 && Math.abs(params.explicitLng) > .01) return {
		lat: params.explicitLat,
		lng: params.explicitLng,
		locationName: fallbackLabel
	};
	const normCity = cleanCity.toLowerCase();
	const normArea = cleanArea.toLowerCase();
	if (normArea) {
		const areaMatch = NEIGHBORHOOD_ANCHORS.find((anchor) => anchor.city.toLowerCase() === normCity && (normArea.includes(anchor.area.toLowerCase()) || anchor.area.toLowerCase().includes(normArea)));
		if (areaMatch) {
			const offset = params.seed ? deterministicMicroOffset(params.seed) : {
				dLat: 0,
				dLng: 0
			};
			return {
				lat: Number((areaMatch.lat + offset.dLat).toFixed(5)),
				lng: Number((areaMatch.lng + offset.dLng).toFixed(5)),
				locationName: (params.locationName || "").trim() || areaMatch.locationName
			};
		}
		const crossCityMatch = NEIGHBORHOOD_ANCHORS.find((anchor) => normArea.includes(anchor.area.toLowerCase()) || anchor.area.toLowerCase().includes(normArea));
		if (crossCityMatch) {
			const offset = params.seed ? deterministicMicroOffset(params.seed) : {
				dLat: 0,
				dLng: 0
			};
			return {
				lat: Number((crossCityMatch.lat + offset.dLat).toFixed(5)),
				lng: Number((crossCityMatch.lng + offset.dLng).toFixed(5)),
				locationName: (params.locationName || "").trim() || crossCityMatch.locationName
			};
		}
	}
	const cityCenter = CITY_CENTER_COORDS[normCity] || CITY_CENTER_COORDS.lahore;
	const offset = params.seed ? deterministicMicroOffset(params.seed + cleanArea) : cleanArea ? deterministicMicroOffset(cleanArea) : {
		dLat: 0,
		dLng: 0
	};
	return {
		lat: Number((cityCenter.lat + offset.dLat).toFixed(5)),
		lng: Number((cityCenter.lng + offset.dLng).toFixed(5)),
		locationName: fallbackLabel
	};
}
function calculateDistanceKm(a, b) {
	const toRad = (deg) => deg * Math.PI / 180;
	const R = 6371;
	const dLat = toRad(b.lat - a.lat);
	const dLng = toRad(b.lng - a.lng);
	const sinLat = Math.sin(dLat / 2);
	const sinLng = Math.sin(dLng / 2);
	const h = sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
	const km = 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
	return Math.round(km * 10) / 10;
}
function estimateEtaMinutes(distanceKm) {
	if (!Number.isFinite(distanceKm) || distanceKm <= .4) return 8;
	return Math.min(90, Math.max(8, Math.round(distanceKm * 3.5 + 6)));
}
function workerMatchesService(worker, serviceType) {
	if (worker.trades.includes(serviceType)) return true;
	if (serviceType === "other" && (worker.trades.includes("painter") || worker.trades.includes("handyman"))) return true;
	return false;
}
function matchesWorkerPriceFilter(baseRate, priceRange = "all", maxRate) {
	if (typeof maxRate === "number" && Number.isFinite(maxRate) && maxRate > 0) {
		if (baseRate > maxRate) return false;
	}
	if (priceRange === "budget") return baseRate <= 1500;
	if (priceRange === "standard") return baseRate > 1500 && baseRate <= 3e3;
	if (priceRange === "premium") return baseRate > 3e3;
	return true;
}
function filterMarketplaceWorkers(workers, options) {
	const normCity = (options.cityFilter || "").trim().toLowerCase();
	const normArea = (options.areaFilter || "").trim().toLowerCase();
	const availability = options.availability ?? "all";
	const priceRange = options.priceRange ?? "all";
	const minRating = options.minRating ?? 0;
	const verifiedOnly = options.verifiedOnly ?? false;
	const sortBy = options.sortBy ?? "match";
	const reviews = options.reviews ?? [];
	return workers.filter((w) => {
		if (availability === "available" && !w.isAvailable) return false;
		if (availability === "busy" && w.isAvailable) return false;
		if (options.serviceCategory !== "all" && !workerMatchesService(w, options.serviceCategory)) return false;
		if (!matchesWorkerPriceFilter(w.baseRate, priceRange, options.maxRate)) return false;
		if (verifiedOnly && !isWorkerVerifiedBadge(w)) return false;
		if (minRating > 0) {
			const stats = computeWorkerStats(w.uid, reviews);
			if (stats.averageRating === null || stats.averageRating < minRating) return false;
		}
		return true;
	}).map((worker) => {
		const wCity = worker.city.trim().toLowerCase();
		const wArea = worker.area.trim().toLowerCase();
		let score = 0;
		if (normCity && wCity === normCity) score += 2;
		if (normArea && (wArea.includes(normArea) || normArea.includes(wArea))) score += 4;
		else if (normArea) {
			if (normArea.split(/[\s,]+/).filter((t) => t.length >= 3).some((tok) => wArea.includes(tok))) score += 2;
		}
		if (options.serviceCategory !== "all" && worker.primaryTrade === options.serviceCategory) score += 1;
		return {
			...worker,
			areaMatchScore: score
		};
	}).filter((worker) => {
		if (!options.onlyMatchingArea) return true;
		if (!normCity && !normArea) return true;
		return worker.areaMatchScore >= 2;
	}).sort((a, b) => {
		if (availability === "all" && a.isAvailable !== b.isAvailable) return Number(b.isAvailable) - Number(a.isAvailable);
		if (sortBy === "rate") {
			if (a.baseRate !== b.baseRate) return a.baseRate - b.baseRate;
			if (b.areaMatchScore !== a.areaMatchScore) return b.areaMatchScore - a.areaMatchScore;
			return Number(isWorkerVerifiedBadge(b)) - Number(isWorkerVerifiedBadge(a));
		}
		if (sortBy === "rating") {
			const sa = computeWorkerStats(a.uid, reviews);
			const sb = computeWorkerStats(b.uid, reviews);
			const ra = sa.averageRating ?? 0;
			const rb = sb.averageRating ?? 0;
			if (rb !== ra) return rb - ra;
			if (sb.reviewCount !== sa.reviewCount) return sb.reviewCount - sa.reviewCount;
		}
		if (sortBy === "reviews") {
			const sa = computeWorkerStats(a.uid, reviews);
			const sb = computeWorkerStats(b.uid, reviews);
			if (sb.reviewCount !== sa.reviewCount) return sb.reviewCount - sa.reviewCount;
			const ra = sa.averageRating ?? 0;
			const rb = sb.averageRating ?? 0;
			if (rb !== ra) return rb - ra;
		}
		if (b.areaMatchScore !== a.areaMatchScore) return b.areaMatchScore - a.areaMatchScore;
		if (isWorkerVerifiedBadge(b) !== isWorkerVerifiedBadge(a)) return Number(isWorkerVerifiedBadge(b)) - Number(isWorkerVerifiedBadge(a));
		if (a.baseRate !== b.baseRate) return a.baseRate - b.baseRate;
		return b.experienceYears - a.experienceYears;
	});
}
function filterAndRankWorkers(workers, serviceType, cityFilter, areaFilter, onlyMatchingArea, sortBy = "match", reviews = [], verifiedOnly = false) {
	return filterMarketplaceWorkers(workers, {
		serviceCategory: serviceType,
		cityFilter,
		areaFilter,
		onlyMatchingArea,
		availability: "available",
		sortBy,
		reviews,
		verifiedOnly
	});
}
function hashUidAngle(uid) {
	let hash = 0;
	for (let i = 0; i < uid.length; i += 1) hash = (hash * 31 + uid.charCodeAt(i)) % 360;
	return hash;
}
function computeNearbyMapPins(rankedWorkers, customerOrigin) {
	const origin = customerOrigin || CITY_CENTER_COORDS.lahore;
	return rankedWorkers.slice(0, 12).map((worker, idx) => {
		const resolved = resolveLocationCoordinates({
			city: worker.city,
			area: worker.area,
			explicitLat: worker.lat,
			explicitLng: worker.lng,
			locationName: worker.locationName,
			seed: worker.uid
		});
		const distanceKm = calculateDistanceKm(origin, resolved);
		const etaMinutes = estimateEtaMinutes(distanceKm);
		const rad = (hashUidAngle(worker.uid) + idx * 53) % 360 * Math.PI / 180;
		const radius = worker.areaMatchScore >= 6 ? 14 + idx % 3 * 4 : worker.areaMatchScore >= 2 ? 24 + idx % 3 * 5 : 33 + idx % 3 * 4;
		const xPercent = Math.min(86, Math.max(14, Math.round(50 + Math.cos(rad) * radius)));
		const yPercent = Math.min(82, Math.max(18, Math.round(50 + Math.sin(rad) * radius * .78)));
		const distanceLabel = worker.areaMatchScore >= 6 ? "In your area" : worker.areaMatchScore >= 2 ? `Nearby in ${worker.city}` : worker.city;
		return {
			worker,
			coords: {
				lat: resolved.lat,
				lng: resolved.lng
			},
			locationName: resolved.locationName,
			distanceKm,
			etaMinutes,
			xPercent,
			yPercent,
			distanceLabel
		};
	});
}
function computeWorkerStats(workerId, reviews) {
	const matching = reviews.filter((r) => r.workerId === workerId);
	if (matching.length === 0) return {
		reviewCount: 0,
		averageRating: null
	};
	const sum = matching.reduce((acc, r) => acc + r.rating, 0);
	return {
		reviewCount: matching.length,
		averageRating: Math.round(sum / matching.length * 10) / 10
	};
}
function computeRatingDistribution(workerId, reviews) {
	const matching = reviews.filter((r) => r.workerId === workerId);
	const total = matching.length;
	return {
		stats: computeWorkerStats(workerId, reviews),
		buckets: [
			5,
			4,
			3,
			2,
			1
		].map((stars) => {
			const count = matching.filter((r) => Math.round(r.rating) === stars).length;
			return {
				stars,
				count,
				percent: total > 0 ? Math.round(count / total * 100) : 0
			};
		})
	};
}
function getJobCompletionTimestampMs(job) {
	return extractCreatedAtMs(job.updatedAt) || extractCreatedAtMs(job.createdAt);
}
function computeWorkerEarningsSummary(assignedJobs) {
	const completedJobs = assignedJobs.filter((j) => j.status === "completed").sort((a, b) => getJobCompletionTimestampMs(b) - getJobCompletionTimestampMs(a));
	const paidJobs = completedJobs.filter((j) => (j.paymentStatus || "unpaid") === "paid");
	const unpaidCompleted = completedJobs.filter((j) => (j.paymentStatus || "unpaid") !== "paid");
	const activeJobs = assignedJobs.filter((j) => j.status === "accepted" || j.status === "in_progress");
	const jobAmount = (j) => j.agreedPrice > 0 ? j.agreedPrice : j.offeredPrice;
	return {
		totalEarnings: paidJobs.reduce((sum, j) => sum + jobAmount(j), 0),
		pendingPaymentTotal: unpaidCompleted.reduce((sum, j) => sum + jobAmount(j), 0),
		paidJobsCount: paidJobs.length,
		unpaidCompletedCount: unpaidCompleted.length,
		activeJobsCount: activeJobs.length,
		completedJobs,
		historyJobs: assignedJobs
	};
}
function toLocalDateKey(ms) {
	const d = new Date(ms);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function computeWeeklyWorkerEarnings(assignedJobs, referenceNowMs = Date.now(), days = 7) {
	const safeDays = Math.max(1, Math.min(31, Math.round(days)));
	const summary = computeWorkerEarningsSummary(assignedJobs);
	const endDate = new Date(referenceNowMs);
	endDate.setHours(0, 0, 0, 0);
	const buckets = [];
	const bucketByKey = /* @__PURE__ */ new Map();
	for (let offset = safeDays - 1; offset >= 0; offset -= 1) {
		const d = new Date(endDate.getTime());
		d.setDate(endDate.getDate() - offset);
		const key = toLocalDateKey(d.getTime());
		const bucket = {
			dateKey: key,
			dayLabel: d.toLocaleDateString("en-US", { weekday: "short" }),
			fullDateLabel: d.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric"
			}),
			completedJobsCount: 0,
			paidJobsCount: 0,
			unpaidJobsCount: 0,
			paidEarnings: 0,
			pendingAmount: 0,
			totalValue: 0
		};
		buckets.push(bucket);
		bucketByKey.set(key, bucket);
	}
	let weekPaidEarnings = 0;
	let weekPendingPayments = 0;
	let weekCompletedJobsCount = 0;
	let weekPaidJobsCount = 0;
	let weekUnpaidJobsCount = 0;
	for (const job of summary.completedJobs) {
		const key = toLocalDateKey(getJobCompletionTimestampMs(job) || referenceNowMs);
		const bucket = bucketByKey.get(key);
		if (!bucket) continue;
		const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
		const isPaid = (job.paymentStatus || "unpaid") === "paid";
		bucket.completedJobsCount += 1;
		bucket.totalValue += amount;
		weekCompletedJobsCount += 1;
		if (isPaid) {
			bucket.paidJobsCount += 1;
			bucket.paidEarnings += amount;
			weekPaidJobsCount += 1;
			weekPaidEarnings += amount;
		} else {
			bucket.unpaidJobsCount += 1;
			bucket.pendingAmount += amount;
			weekUnpaidJobsCount += 1;
			weekPendingPayments += amount;
		}
	}
	const maxDailyEarnings = buckets.reduce((max, b) => Math.max(max, b.totalValue), 0);
	const maxDailyJobs = buckets.reduce((max, b) => Math.max(max, b.completedJobsCount), 0);
	const pendingJobs = summary.completedJobs.filter((j) => (j.paymentStatus || "unpaid") !== "paid");
	return {
		weekStartDateLabel: buckets[0]?.fullDateLabel || "",
		weekEndDateLabel: buckets[buckets.length - 1]?.fullDateLabel || "",
		weekPaidEarnings,
		weekPendingPayments,
		weekCompletedJobsCount,
		weekPaidJobsCount,
		weekUnpaidJobsCount,
		allTimePaidEarnings: summary.totalEarnings,
		allTimePendingPayments: summary.pendingPaymentTotal,
		allTimeCompletedJobsCount: summary.completedJobs.length,
		allTimeUnpaidJobsCount: summary.unpaidCompletedCount,
		activeJobsCount: summary.activeJobsCount,
		dailyBuckets: buckets,
		pendingJobs,
		recentCompletedJobs: summary.completedJobs,
		maxDailyEarnings,
		maxDailyJobs
	};
}
function getMondayStart(ms) {
	const d = new Date(ms);
	d.setHours(0, 0, 0, 0);
	const dayOfWeek = d.getDay();
	const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
	d.setDate(d.getDate() - diffToMonday);
	return d;
}
function computeWeeklyPerformanceSeries(assignedJobs, referenceNowMs = Date.now(), weeksCount = 8) {
	const safeWeeks = Math.max(2, Math.min(26, Math.round(weeksCount)));
	const summary = computeWorkerEarningsSummary(assignedJobs);
	const currentMonday = getMondayStart(referenceNowMs);
	const weeklyBuckets = [];
	const bucketByKey = /* @__PURE__ */ new Map();
	for (let offset = safeWeeks - 1; offset >= 0; offset -= 1) {
		const start = new Date(currentMonday.getTime());
		start.setDate(currentMonday.getDate() - offset * 7);
		const end = new Date(start.getTime());
		end.setDate(start.getDate() + 6);
		const weekKey = toLocalDateKey(start.getTime());
		const startLabel = start.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric"
		});
		const rangeLabel = `${startLabel} – ${end.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric"
		})}`;
		const bucket = {
			weekKey,
			weekLabel: offset === 0 ? "This Wk" : startLabel,
			rangeLabel: offset === 0 ? `${rangeLabel} (This Week)` : rangeLabel,
			completedJobsCount: 0,
			paidJobsCount: 0,
			unpaidJobsCount: 0,
			paidEarnings: 0,
			pendingAmount: 0,
			totalValue: 0,
			avgPerJob: 0
		};
		weeklyBuckets.push(bucket);
		bucketByKey.set(weekKey, bucket);
	}
	let totalPeriodPaid = 0;
	let totalPeriodPending = 0;
	let totalPeriodJobs = 0;
	for (const job of summary.completedJobs) {
		const jobMondayKey = toLocalDateKey(getMondayStart(getJobCompletionTimestampMs(job) || referenceNowMs).getTime());
		const bucket = bucketByKey.get(jobMondayKey);
		if (!bucket) continue;
		const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
		const isPaid = (job.paymentStatus || "unpaid") === "paid";
		bucket.completedJobsCount += 1;
		bucket.totalValue += amount;
		totalPeriodJobs += 1;
		if (isPaid) {
			bucket.paidJobsCount += 1;
			bucket.paidEarnings += amount;
			totalPeriodPaid += amount;
		} else {
			bucket.unpaidJobsCount += 1;
			bucket.pendingAmount += amount;
			totalPeriodPending += amount;
		}
	}
	let bestWeekLabel = weeklyBuckets[weeklyBuckets.length - 1]?.rangeLabel || "";
	let bestWeekTotal = 0;
	let maxWeeklyEarnings = 0;
	let maxWeeklyJobs = 0;
	for (const b of weeklyBuckets) {
		b.avgPerJob = b.completedJobsCount > 0 ? Math.round(b.totalValue / b.completedJobsCount) : 0;
		if (b.totalValue > bestWeekTotal) {
			bestWeekTotal = b.totalValue;
			bestWeekLabel = b.rangeLabel;
		}
		if (b.totalValue > maxWeeklyEarnings) maxWeeklyEarnings = b.totalValue;
		if (b.completedJobsCount > maxWeeklyJobs) maxWeeklyJobs = b.completedJobsCount;
	}
	const currentWeekPaid = weeklyBuckets[weeklyBuckets.length - 1]?.paidEarnings ?? 0;
	const previousWeekPaid = weeklyBuckets[weeklyBuckets.length - 2]?.paidEarnings ?? 0;
	const weekOverWeekDeltaPct = previousWeekPaid > 0 ? Math.round((currentWeekPaid - previousWeekPaid) / previousWeekPaid * 100) : null;
	return {
		weeksCount: safeWeeks,
		weeklyBuckets,
		totalPeriodPaid,
		totalPeriodPending,
		totalPeriodJobs,
		currentWeekPaid,
		previousWeekPaid,
		weekOverWeekDeltaPct,
		bestWeekLabel,
		bestWeekTotal,
		maxWeeklyEarnings,
		maxWeeklyJobs
	};
}
function formatCompactRupeeTick(value) {
	const safe = Number.isFinite(value) ? value : 0;
	if (safe === 0) return "0";
	if (Math.abs(safe) >= 1e3) {
		const k = safe / 1e3;
		return `${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/, "")}k`;
	}
	return String(Math.round(safe));
}
function canViewPrivateWorkerEarnings(workerUid, currentUserUid) {
	if (!workerUid || !currentUserUid) return false;
	return workerUid.trim() === currentUserUid.trim();
}
function formatMonthKey(ms) {
	const date = new Date(ms);
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}
function formatMonthLabel(monthKey) {
	const match = /^(\d{4})-(\d{2})$/.exec(monthKey.trim());
	if (!match) return monthKey;
	const year = Number(match[1]);
	const monthIdx = Number(match[2]) - 1;
	return new Date(year, monthIdx, 1).toLocaleDateString("en-US", {
		month: "long",
		year: "numeric"
	});
}
function getAvailableEarningsMonths(assignedJobs, referenceNowMs = Date.now()) {
	const currentKey = formatMonthKey(referenceNowMs);
	const byMonth = /* @__PURE__ */ new Map();
	byMonth.set(currentKey, {
		completedCount: 0,
		paidAmount: 0
	});
	for (const job of assignedJobs) {
		if (job.status !== "completed") continue;
		const key = formatMonthKey(getJobCompletionTimestampMs(job) || referenceNowMs);
		const prev = byMonth.get(key) || {
			completedCount: 0,
			paidAmount: 0
		};
		const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
		const isPaid = (job.paymentStatus || "unpaid") === "paid";
		byMonth.set(key, {
			completedCount: prev.completedCount + 1,
			paidAmount: prev.paidAmount + (isPaid ? amount : 0)
		});
	}
	return Array.from(byMonth.entries()).sort(([a], [b]) => b.localeCompare(a)).map(([key, stats]) => ({
		key,
		label: formatMonthLabel(key),
		completedCount: stats.completedCount,
		paidAmount: stats.paidAmount
	}));
}
function buildMonthlyEarningsReport(assignedJobs, monthKey, referenceNowMs = Date.now()) {
	const matching = assignedJobs.filter((job) => {
		if (job.status !== "completed") return false;
		return formatMonthKey(getJobCompletionTimestampMs(job) || referenceNowMs) === monthKey;
	}).sort((a, b) => (getJobCompletionTimestampMs(b) || referenceNowMs) - (getJobCompletionTimestampMs(a) || referenceNowMs));
	let paidCount = 0;
	let unpaidCount = 0;
	let totalPaymentsReceived = 0;
	let pendingPaymentsAmount = 0;
	const jobs = matching.map((job) => {
		const ms = getJobCompletionTimestampMs(job) || referenceNowMs;
		const d = new Date(ms);
		const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
		const paymentStatus = (job.paymentStatus || "unpaid") === "paid" ? "paid" : "unpaid";
		if (paymentStatus === "paid") {
			paidCount += 1;
			totalPaymentsReceived += amount;
		} else {
			unpaidCount += 1;
			pendingPaymentsAmount += amount;
		}
		return {
			id: job.id,
			title: job.title,
			serviceName: getJobServiceDisplayName(job),
			customerName: job.customerName,
			area: job.area,
			city: job.city,
			paymentStatus,
			paymentMethodLabel: PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] || "Cash",
			amount,
			dateIso: d.toISOString().slice(0, 10),
			dateLabel: d.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			})
		};
	});
	return {
		monthKey,
		monthLabel: formatMonthLabel(monthKey),
		completedCount: jobs.length,
		paidCount,
		unpaidCount,
		totalPaymentsReceived,
		pendingPaymentsAmount,
		jobs
	};
}
function escapeCsvCell(value) {
	const str = String(value ?? "");
	if (/[",\n\r]/.test(str)) return `"${str.replace(/"/g, "\"\"")}"`;
	return str;
}
function formatMonthlyEarningsCsv(report, worker) {
	const lines = [
		["Kaam Worker Monthly Earnings Report", report.monthLabel].map(escapeCsvCell).join(","),
		[
			"Worker",
			worker.displayName,
			worker.workerTitle || "",
			`${worker.area}, ${worker.city}`
		].map(escapeCsvCell).join(","),
		[
			"Summary",
			`Completed Jobs: ${report.completedCount}`,
			`Paid Jobs: ${report.paidCount}`,
			`Total Payments Received (PKR): ${report.totalPaymentsReceived}`,
			`Pending Unpaid (PKR): ${report.pendingPaymentsAmount}`
		].map(escapeCsvCell).join(","),
		"",
		[
			"Date",
			"Job ID",
			"Service",
			"Task Title",
			"Customer",
			"Location",
			"Payment Status",
			"Payment Method",
			"Amount (PKR)"
		].map(escapeCsvCell).join(",")
	];
	for (const row of report.jobs) lines.push([
		row.dateIso,
		row.id,
		row.serviceName,
		row.title,
		row.customerName,
		`${row.area}, ${row.city}`,
		row.paymentStatus === "paid" ? "Paid" : "Unpaid",
		row.paymentMethodLabel,
		row.amount
	].map(escapeCsvCell).join(","));
	return lines.join("\n");
}
function buildPeriodEarningsReport(assignedJobs, periodKey, referenceNowMs = Date.now()) {
	let windowStart;
	let windowEnd;
	let titlePrefix;
	let fileSlug;
	if (periodKey === "weekly-8") {
		const currentMonday = getMondayStart(referenceNowMs);
		windowStart = new Date(currentMonday.getTime());
		windowStart.setDate(currentMonday.getDate() - 49);
		windowStart.setHours(0, 0, 0, 0);
		windowEnd = new Date(currentMonday.getTime());
		windowEnd.setDate(currentMonday.getDate() + 6);
		windowEnd.setHours(23, 59, 59, 999);
		titlePrefix = "Last 8 Weeks";
		fileSlug = "last-8-weeks";
	} else {
		const days = periodKey === "daily-14" ? 14 : 7;
		const endDay = new Date(referenceNowMs);
		endDay.setHours(23, 59, 59, 999);
		windowEnd = endDay;
		const startDay = new Date(referenceNowMs);
		startDay.setHours(0, 0, 0, 0);
		startDay.setDate(startDay.getDate() - (days - 1));
		windowStart = startDay;
		titlePrefix = days === 14 ? "Last 14 Days" : "Last 7 Days";
		fileSlug = days === 14 ? "last-14-days" : "last-7-days";
	}
	const startMs = windowStart.getTime();
	const endMs = windowEnd.getTime();
	const startLabel = windowStart.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric"
	});
	const endLabel = windowEnd.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric"
	});
	const periodLabel = `${titlePrefix} (${startLabel} – ${endLabel})`;
	const matching = assignedJobs.filter((job) => {
		if (job.status !== "completed") return false;
		const ms = getJobCompletionTimestampMs(job) || referenceNowMs;
		return ms >= startMs && ms <= endMs;
	}).sort((a, b) => (getJobCompletionTimestampMs(b) || referenceNowMs) - (getJobCompletionTimestampMs(a) || referenceNowMs));
	let paidCount = 0;
	let unpaidCount = 0;
	let totalPaymentsReceived = 0;
	let pendingPaymentsAmount = 0;
	const jobs = matching.map((job) => {
		const ms = getJobCompletionTimestampMs(job) || referenceNowMs;
		const d = new Date(ms);
		const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
		const paymentStatus = (job.paymentStatus || "unpaid") === "paid" ? "paid" : "unpaid";
		if (paymentStatus === "paid") {
			paidCount += 1;
			totalPaymentsReceived += amount;
		} else {
			unpaidCount += 1;
			pendingPaymentsAmount += amount;
		}
		return {
			id: job.id,
			title: job.title,
			serviceName: getJobServiceDisplayName(job),
			customerName: job.customerName,
			area: job.area,
			city: job.city,
			paymentStatus,
			paymentMethodLabel: PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] || "Cash",
			amount,
			dateIso: d.toISOString().slice(0, 10),
			dateLabel: d.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			})
		};
	});
	return {
		periodKey,
		periodLabel,
		fileSlug,
		completedCount: jobs.length,
		paidCount,
		unpaidCount,
		totalEarnings: totalPaymentsReceived + pendingPaymentsAmount,
		totalPaymentsReceived,
		pendingPaymentsAmount,
		jobs
	};
}
function formatPeriodEarningsCsv(report, worker) {
	const lines = [
		["Kaam Worker Earnings Report", report.periodLabel].map(escapeCsvCell).join(","),
		[
			"Worker",
			worker.displayName,
			worker.workerTitle || "",
			`${worker.area}, ${worker.city}`
		].map(escapeCsvCell).join(","),
		[
			"Summary",
			`Completed Jobs: ${report.completedCount}`,
			`Paid Jobs: ${report.paidCount}`,
			`Confirmed Paid Earnings (PKR): ${report.totalPaymentsReceived}`,
			`Pending Payments (PKR): ${report.pendingPaymentsAmount}`,
			`Total Earnings (PKR): ${report.totalEarnings}`
		].map(escapeCsvCell).join(","),
		"",
		[
			"Date",
			"Job ID",
			"Service",
			"Task Title",
			"Customer",
			"Location",
			"Payment Status",
			"Payment Method",
			"Amount (PKR)"
		].map(escapeCsvCell).join(",")
	];
	for (const row of report.jobs) lines.push([
		row.dateIso,
		row.id,
		row.serviceName,
		row.title,
		row.customerName,
		`${row.area}, ${row.city}`,
		row.paymentStatus === "paid" ? "Paid" : "Pending",
		row.paymentMethodLabel,
		row.amount
	].map(escapeCsvCell).join(","));
	lines.push([
		"TOTAL",
		"",
		"",
		`${report.completedCount} completed ${report.completedCount === 1 ? "job" : "jobs"}`,
		"",
		"",
		`${report.paidCount} paid / ${report.unpaidCount} pending`,
		"",
		report.totalEarnings
	].map(escapeCsvCell).join(","));
	return lines.join("\n");
}
function computeCustomerHistorySummary(customerJobs) {
	const completedJobs = customerJobs.filter((j) => j.status === "completed");
	const paidJobs = completedJobs.filter((j) => (j.paymentStatus || "unpaid") === "paid");
	const activeOrOpenCount = customerJobs.filter((j) => j.status === "open" || j.status === "accepted" || j.status === "in_progress").length;
	return {
		totalSpent: paidJobs.reduce((sum, j) => sum + (j.agreedPrice > 0 ? j.agreedPrice : j.offeredPrice), 0),
		completedCount: completedJobs.length,
		paidCount: paidJobs.length,
		activeOrOpenCount,
		historyJobs: customerJobs
	};
}
function canAcceptOffer(job, offer) {
	return job.status === "open" && offer.status === "pending" && offer.jobId === job.id;
}
function buildConversationId(clientId, workerId) {
	return `conv_${clientId.replace(/[^a-zA-Z0-9_-]/g, "")}_${workerId.replace(/[^a-zA-Z0-9_-]/g, "")}`.slice(0, 128);
}
function canAcceptInboxCustomOffer(msg, actorUid) {
	if (msg.kind !== "custom_offer" || msg.offerStatus !== "pending") return false;
	if (actorUid === msg.clientId) return !msg.clientAccepted && msg.workerAccepted;
	if (actorUid === msg.workerId) return !msg.workerAccepted && msg.clientAccepted;
	return false;
}
function getStatusStepIndex(status) {
	switch (status) {
		case "open": return 0;
		case "accepted": return 1;
		case "in_progress": return 2;
		case "completed": return 3;
		case "cancelled": return -1;
		default: return 0;
	}
}
function filterOpenJobsForWorker(jobs, worker, onlyMyTrades, onlyMyCity) {
	const wCity = worker.city.trim().toLowerCase();
	return jobs.filter((job) => {
		if (job.status !== "open") return false;
		if (onlyMyTrades && !workerMatchesService(worker, job.serviceType)) return false;
		if (onlyMyCity && wCity && job.city.trim().toLowerCase() !== wCity) return false;
		return true;
	});
}
function filterFaqItems(items, category) {
	if (!category || category === "all") return items;
	return items.filter((item) => item.category === category);
}
function getAreasForCity(city) {
	const norm = (city || "").trim().toLowerCase();
	if (!norm) return [];
	return NEIGHBORHOOD_ANCHORS.filter((anchor) => anchor.city.toLowerCase() === norm);
}
function getCityOptionsWithSummary() {
	const seen = [];
	const cities = [];
	for (const anchor of NEIGHBORHOOD_ANCHORS) {
		const key = anchor.city.toLowerCase();
		if (!seen.includes(key)) {
			seen.push(key);
			cities.push(anchor.city);
		}
	}
	return cities.map((cityName) => ({
		city: cityName,
		center: CITY_CENTER_COORDS[cityName.toLowerCase()] || CITY_CENTER_COORDS.lahore,
		areas: getAreasForCity(cityName)
	}));
}
function extractCreatedAtMs(value) {
	if (typeof value === "number") return value;
	if (value instanceof Date) return value.getTime();
	if (value && typeof value === "object") {
		const maybe = value;
		if (typeof maybe.toMillis === "function") return maybe.toMillis();
		if (typeof maybe.seconds === "number") return maybe.seconds * 1e3;
	}
	return 0;
}
function partitionUserTasks(customerJobs, assignedWorkerJobs) {
	const mergedMap = /* @__PURE__ */ new Map();
	[...customerJobs, ...assignedWorkerJobs].forEach((job) => {
		if (!mergedMap.has(job.id)) mergedMap.set(job.id, job);
	});
	const sorted = Array.from(mergedMap.values()).sort((a, b) => extractCreatedAtMs(b.createdAt) - extractCreatedAtMs(a.createdAt));
	const activeTasks = [];
	const pastTasks = [];
	for (const job of sorted) if (job.status === "completed" || job.status === "cancelled") pastTasks.push(job);
	else activeTasks.push(job);
	return {
		activeTasks,
		pastTasks
	};
}
function buildOfferNotificationKey(jobId, offer) {
	return `${jobId}__${offer.workerId}__${Math.round(offer.proposedPrice || 0)}`;
}
function computePendingBidNotifications(customerJobs, offersByJobId, seenKeysInput) {
	const seenSet = seenKeysInput instanceof Set ? seenKeysInput : new Set(seenKeysInput);
	const pendingOffersByJobId = {};
	const allPendingKeys = [];
	const unseenKeys = [];
	const jobIdsWithNewBids = [];
	let totalPendingBids = 0;
	for (const job of customerJobs) {
		if (job.status !== "open") continue;
		const jobOffers = (offersByJobId[job.id] || []).filter((o) => o.status === "pending");
		if (jobOffers.length === 0) continue;
		pendingOffersByJobId[job.id] = jobOffers;
		totalPendingBids += jobOffers.length;
		let jobHasUnseen = false;
		for (const offer of jobOffers) {
			const key = buildOfferNotificationKey(job.id, offer);
			allPendingKeys.push(key);
			if (!seenSet.has(key)) {
				unseenKeys.push(key);
				jobHasUnseen = true;
			}
		}
		if (jobHasUnseen) jobIdsWithNewBids.push(job.id);
	}
	return {
		totalPendingBids,
		unseenBidCount: unseenKeys.length,
		unseenKeys,
		allPendingKeys,
		jobIdsWithNewBids,
		pendingOffersByJobId
	};
}
function mergeCustomLocationAnchor(anchors, candidate) {
	const normArea = candidate.area.trim().toLowerCase();
	const normCity = candidate.city.trim().toLowerCase();
	const existing = anchors.find((item) => item.city.trim().toLowerCase() === normCity && (item.area.trim().toLowerCase() === normArea || Math.abs(item.lat - candidate.lat) < .0015 && Math.abs(item.lng - candidate.lng) < .0015));
	if (existing) return {
		anchors,
		selected: existing,
		added: false
	};
	const cleanCandidate = {
		city: candidate.city.trim() || "Lahore",
		area: candidate.area.trim(),
		locationName: candidate.locationName.trim() || `${candidate.area.trim()}, ${candidate.city.trim() || "Lahore"}`,
		lat: Number(candidate.lat.toFixed(5)),
		lng: Number(candidate.lng.toFixed(5))
	};
	return {
		anchors: [cleanCandidate, ...anchors],
		selected: cleanCandidate,
		added: true
	};
}
function extractNeighborhoodLabelFromGeocode(result, fallbackCity) {
	const cleanFallbackCity = fallbackCity.trim() || "Lahore";
	if (!result) return {
		area: `${cleanFallbackCity} Area`,
		city: cleanFallbackCity,
		locationName: `${cleanFallbackCity} Area, ${cleanFallbackCity}`
	};
	const components = result.address_components || [];
	const findByType = (type) => components.find((c) => c.types.includes(type))?.long_name?.trim() || "";
	const city = findByType("locality") || findByType("administrative_area_level_2") || cleanFallbackCity;
	let area = findByType("neighborhood") || findByType("sublocality_level_2") || findByType("sublocality_level_1") || findByType("sublocality") || findByType("point_of_interest") || findByType("premise") || findByType("route");
	if (!area && result.formatted_address) area = result.formatted_address.split(",").map((s) => s.trim()).find((part) => part.length >= 2 && part.toLowerCase() !== "pakistan" && part.toLowerCase() !== city.toLowerCase() && !/^\d{4,6}$/.test(part)) || "";
	if (!area) area = `${city} Pin`;
	const cleanCity = city.trim() || cleanFallbackCity;
	const locationName = area.toLowerCase().includes(cleanCity.toLowerCase()) ? area : `${area}, ${cleanCity}`;
	return {
		area,
		city: cleanCity,
		locationName
	};
}
var KNOWN_AREA_FALLBACKS = [
	{
		city: "Lahore",
		area: "Baghbanpura",
		locationName: "Baghbanpura, Lahore",
		lat: 31.5844,
		lng: 74.3847
	},
	{
		city: "Lahore",
		area: "Lake City",
		locationName: "Lake City, Lahore",
		lat: 31.3519,
		lng: 74.2442
	},
	{
		city: "Lahore",
		area: "Valencia Town",
		locationName: "Valencia Town, Lahore",
		lat: 31.4027,
		lng: 74.2602
	},
	{
		city: "Lahore",
		area: "Allama Iqbal Town",
		locationName: "Allama Iqbal Town, Lahore",
		lat: 31.5122,
		lng: 74.2845
	},
	{
		city: "Lahore",
		area: "Samanabad",
		locationName: "Samanabad, Lahore",
		lat: 31.5313,
		lng: 74.3046
	},
	{
		city: "Lahore",
		area: "Cantt",
		locationName: "Lahore Cantt, Lahore",
		lat: 31.5178,
		lng: 74.3895
	},
	{
		city: "Lahore",
		area: "Mughalpura",
		locationName: "Mughalpura, Lahore",
		lat: 31.5641,
		lng: 74.3652
	},
	{
		city: "Lahore",
		area: "Garden Town",
		locationName: "Garden Town, Lahore",
		lat: 31.5037,
		lng: 74.3278
	},
	{
		city: "Karachi",
		area: "Bahadurabad",
		locationName: "Bahadurabad, Karachi",
		lat: 24.8825,
		lng: 67.0694
	},
	{
		city: "Karachi",
		area: "Korangi",
		locationName: "Korangi, Karachi",
		lat: 24.8359,
		lng: 67.1319
	},
	{
		city: "Islamabad",
		area: "Bahria Enclave",
		locationName: "Bahria Enclave, Islamabad",
		lat: 33.6869,
		lng: 73.2044
	},
	{
		city: "Islamabad",
		area: "G-9",
		locationName: "Sector G-9 Markaz, Islamabad",
		lat: 33.6897,
		lng: 73.0332
	}
];
function fallbackResolveAreaQuery(queryText, preferredCity) {
	const clean = queryText.trim();
	const norm = clean.toLowerCase().replace(/[^a-z0-9\s]/g, "");
	const canonical = {
		bagbanpura: "baghbanpura",
		"baghban pura": "baghbanpura",
		lakecity: "lake city"
	}[norm] || norm;
	const allPool = [...NEIGHBORHOOD_ANCHORS, ...KNOWN_AREA_FALLBACKS];
	const hit = allPool.find((a) => a.area.toLowerCase() === canonical || a.area.toLowerCase().includes(canonical) || canonical.includes(a.area.toLowerCase())) || allPool.find((a) => canonical.split(/\s+/).filter((t) => t.length >= 4).some((tok) => a.area.toLowerCase().includes(tok.slice(0, 4))));
	if (hit) return hit;
	const resolved = resolveLocationCoordinates({
		city: preferredCity || "Lahore",
		area: clean,
		seed: clean
	});
	return {
		city: preferredCity || "Lahore",
		area: clean,
		locationName: `${clean}, ${preferredCity || "Lahore"}`,
		lat: resolved.lat,
		lng: resolved.lng
	};
}
function canChatOnAcceptedJob(job, currentUid) {
	if (!job.assignedWorkerId) return false;
	if (job.status !== "accepted" && job.status !== "in_progress" && job.status !== "completed") return false;
	if (!currentUid) return true;
	return job.customerId === currentUid || job.assignedWorkerId === currentUid;
}
function canRateCompletedJob(job, reviews, currentUid) {
	if (job.status !== "completed") return false;
	if (!job.assignedWorkerId) return false;
	if (currentUid && job.customerId !== currentUid) return false;
	return !reviews.some((r) => r.jobId === job.id);
}
function validateReviewInput(rating, comment, behaviorRating, behaviorComment) {
	const rounded = Math.round(rating);
	const sanitizedComment = sanitizeText(comment, 300);
	const sanitizedBehaviorComment = sanitizeText(behaviorComment || "", 300);
	const roundedBehavior = typeof behaviorRating === "number" && Number.isFinite(behaviorRating) ? Math.round(behaviorRating) : void 0;
	if (!Number.isFinite(rating) || rounded < 1 || rounded > 5) return {
		valid: false,
		error: "Please select a star rating from 1 to 5.",
		normalizedRating: 5,
		sanitizedComment,
		normalizedBehaviorRating: roundedBehavior,
		sanitizedBehaviorComment
	};
	if (roundedBehavior !== void 0 && (roundedBehavior < 1 || roundedBehavior > 5)) return {
		valid: false,
		error: "Please select a behavior rating from 1 to 5.",
		normalizedRating: rounded,
		sanitizedComment,
		normalizedBehaviorRating: 5,
		sanitizedBehaviorComment
	};
	if (comment.trim().length > 300) return {
		valid: false,
		error: "Review comment must be 300 characters or fewer.",
		normalizedRating: rounded,
		sanitizedComment,
		normalizedBehaviorRating: roundedBehavior,
		sanitizedBehaviorComment
	};
	if ((behaviorComment || "").trim().length > 300) return {
		valid: false,
		error: "Behavior feedback comment must be 300 characters or fewer.",
		normalizedRating: rounded,
		sanitizedComment,
		normalizedBehaviorRating: roundedBehavior,
		sanitizedBehaviorComment
	};
	return {
		valid: true,
		normalizedRating: rounded,
		sanitizedComment,
		normalizedBehaviorRating: roundedBehavior,
		sanitizedBehaviorComment
	};
}
function formatWorkerAverageRating(workerId, reviews) {
	const stats = computeWorkerStats(workerId, reviews);
	if (stats.averageRating === null || stats.reviewCount === 0) return {
		averageRating: null,
		reviewCount: 0,
		displayRating: "New",
		summaryLabel: "No ratings yet"
	};
	const displayRating = stats.averageRating.toFixed(1);
	const unit = stats.reviewCount === 1 ? "review" : "reviews";
	return {
		averageRating: stats.averageRating,
		reviewCount: stats.reviewCount,
		displayRating,
		summaryLabel: `${displayRating} (${stats.reviewCount} ${unit})`
	};
}
function getStarFillRatios(rating) {
	const clamped = Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 0;
	return [
		0,
		1,
		2,
		3,
		4
	].map((idx) => {
		const raw = clamped - idx;
		if (raw <= 0) return 0;
		if (raw >= 1) return 1;
		return Math.round(raw * 100) / 100;
	});
}
function getWorkerRecentReviews(workerId, reviews, starFilter = 0) {
	return reviews.filter((r) => {
		if (r.workerId !== workerId) return false;
		if (starFilter > 0 && Math.round(r.rating) !== starFilter) return false;
		return true;
	}).sort((a, b) => extractCreatedAtMs(b.createdAt) - extractCreatedAtMs(a.createdAt));
}
function formatReviewDateLabel(ts) {
	const ms = extractCreatedAtMs(ts);
	if (!ms) return "Verified work";
	try {
		return new Date(ms).toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		});
	} catch {
		return "Verified work";
	}
}
function formatChatTimestamp(ts) {
	const ms = extractCreatedAtMs(ts);
	if (!ms) return "Just now";
	try {
		return new Date(ms).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function isTaskActive(job) {
	return job.status === "open" || job.status === "accepted" || job.status === "in_progress";
}
function filterTasksByKeyword(jobs, keywordQuery, options) {
	const activeOnly = options?.activeOnly ?? false;
	const tokens = keywordQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
	return jobs.filter((job) => {
		if (activeOnly && !isTaskActive(job)) return false;
		if (tokens.length === 0) return true;
		const haystack = [
			job.title,
			job.description,
			job.customServiceName,
			getJobServiceDisplayName(job),
			...job.scopeItems || [],
			job.city,
			job.area,
			job.locationName || "",
			job.assignedWorkerName,
			job.customerName
		].join(" ").toLowerCase();
		return tokens.every((token) => haystack.includes(token));
	});
}
function buildFaqPageJsonLd(items, language = "en") {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: language === "ur" ? item.questionUr : item.questionEn,
			acceptedAnswer: {
				"@type": "Answer",
				text: language === "ur" ? item.answerUr : item.answerEn
			}
		}))
	};
}
function isValidFirebaseStorageUrl(value, maxLength = 1200) {
	if (typeof value !== "string") return false;
	const trimmed = value.trim();
	if (trimmed.length < 40 || trimmed.length > maxLength) return false;
	return /^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/[a-zA-Z0-9._-]+\/o\/[^\s?#]+(?:\?[^\s#]+)?$/.test(trimmed);
}
function isValidCnicImageDataUrl(value) {
	if (typeof value !== "string") return false;
	if (isValidFirebaseStorageUrl(value)) return true;
	if (value.length < 30 || value.length > 35e4) return false;
	return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
}
function validateMandatoryAccountFields(input) {
	const fieldErrors = {};
	if (sanitizeText(input.displayName, 80).length < 2) fieldErrors.displayName = "Please enter your full name (at least 2 characters).";
	const cleanPhone = sanitizeText(input.phone, 30);
	const digits = cleanPhone.replace(/\D/g, "");
	if (!cleanPhone || digits.length < 10 || digits.length > 15) fieldErrors.phone = "Please enter a valid phone number (e.g. 0300-1234567, 10–15 digits).";
	if (input.requireEmailAndPassword) {
		const cleanEmail = (input.email || "").trim();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) fieldErrors.email = "Please enter a valid email address.";
		if (!input.password || input.password.length < 6) fieldErrors.password = "Password must be at least 6 characters long.";
	} else if (input.email && input.email.trim()) {
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) fieldErrors.email = "Please enter a valid email address.";
	}
	if (!isValidCnicImageDataUrl(input.cnicFrontDataUrl)) fieldErrors.cnicFront = "CNIC Front side photo is mandatory. Please upload a valid image.";
	if (!isValidCnicImageDataUrl(input.cnicBackDataUrl)) fieldErrors.cnicBack = "CNIC Back side photo is mandatory. Please upload a valid image.";
	if (!input.acceptedPolicies) fieldErrors.acceptedPolicies = "Please accept the Terms & Conditions and Privacy Policy before creating an account.";
	const firstError = fieldErrors.displayName || fieldErrors.phone || fieldErrors.email || fieldErrors.password || fieldErrors.cnicFront || fieldErrors.cnicBack || fieldErrors.acceptedPolicies;
	return {
		valid: Object.keys(fieldErrors).length === 0,
		error: firstError,
		fieldErrors
	};
}
function doesJobMatchWorkerArea(job, worker) {
	const workerCity = (worker.city || "").trim().toLowerCase();
	const workerArea = (worker.area || "").trim().toLowerCase();
	const hasExplicitWorkerCoords = typeof worker.lat === "number" && typeof worker.lng === "number" && Number.isFinite(worker.lat) && Number.isFinite(worker.lng) && Math.abs(worker.lat) > .01 && Math.abs(worker.lng) > .01;
	if (!workerCity && !workerArea && !hasExplicitWorkerCoords) return true;
	const jobCity = (job.city || "").trim().toLowerCase();
	const jobArea = (job.area || "").trim().toLowerCase();
	const hasExplicitJobCoords = typeof job.lat === "number" && typeof job.lng === "number" && Number.isFinite(job.lat) && Number.isFinite(job.lng) && Math.abs(job.lat) > .01 && Math.abs(job.lng) > .01;
	if (workerCity && jobCity && workerCity === jobCity) {
		if (hasExplicitWorkerCoords && hasExplicitJobCoords) return calculateDistanceKm({
			lat: worker.lat,
			lng: worker.lng
		}, {
			lat: job.lat,
			lng: job.lng
		}) <= 35;
		return true;
	}
	if (workerArea && jobArea && (!workerCity || !jobCity) && (workerArea.includes(jobArea) || jobArea.includes(workerArea))) return true;
	return calculateDistanceKm(resolveLocationCoordinates({
		city: job.city || "Lahore",
		area: job.area || "",
		explicitLat: job.lat,
		explicitLng: job.lng
	}), resolveLocationCoordinates({
		city: worker.city || job.city || "Lahore",
		area: worker.area || "",
		explicitLat: worker.lat,
		explicitLng: worker.lng
	})) <= 25;
}
function detectNewWorkerPushEvents(params) {
	const { currentUserId, workerProfile, openJobs, assignedJobs, conversations, knownOpenJobIds, knownAssignedJobIds, knownConversationActivity } = params;
	const events = [];
	for (const job of openJobs) {
		if (job.customerId === currentUserId) continue;
		if (knownOpenJobIds.has(job.id)) continue;
		const isDirect = job.preferredWorkerId === currentUserId;
		const matchesTrade = workerProfile.trades.includes(job.serviceType);
		const matchesArea = doesJobMatchWorkerArea(job, workerProfile);
		if (!isDirect && (!matchesTrade || !matchesArea)) continue;
		const serviceLabel = getJobServiceDisplayName(job);
		const kind = isDirect ? "direct_job_request" : "new_job_match";
		events.push({
			id: `notif_job_${job.id}`.slice(0, 128),
			kind,
			title: isDirect ? `Direct Request: ${serviceLabel} (${formatCurrencyRs(job.offeredPrice)})` : `New Job in Your Area: ${serviceLabel} (${formatCurrencyRs(job.offeredPrice)})`,
			body: sanitizeText(`${job.area}, ${job.city} · ${job.title} by ${job.customerName}`, 280),
			jobId: job.id,
			conversationId: ""
		});
	}
	for (const job of assignedJobs) {
		if (knownAssignedJobIds.has(job.id)) continue;
		if (job.status !== "accepted" && job.status !== "in_progress") continue;
		events.push({
			id: `notif_acc_${job.id}`.slice(0, 128),
			kind: "bid_accepted",
			title: `Your Offer Was Accepted (${formatCurrencyRs(job.agreedPrice || job.offeredPrice)})`,
			body: sanitizeText(`${job.customerName} confirmed "${job.title}" in ${job.area}, ${job.city}.`, 280),
			jobId: job.id,
			conversationId: ""
		});
	}
	for (const conv of conversations) {
		if (conv.workerId !== currentUserId) continue;
		if (!conv.lastSenderId || conv.lastSenderId === currentUserId) continue;
		const ms = extractCreatedAtMs(conv.lastMessageAt) || extractCreatedAtMs(conv.updatedAt);
		if (!ms) continue;
		if (ms <= (knownConversationActivity.get(conv.id) ?? 0)) continue;
		events.push({
			id: `notif_conv_${conv.id}_${ms}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
			kind: "inbox_offer",
			title: sanitizeText(`New Offer / Message from ${conv.clientName}`, 130),
			body: sanitizeText(conv.lastMessageText || "Customer sent a new inquiry or custom offer in Inbox.", 280),
			jobId: "",
			conversationId: conv.id
		});
	}
	return events;
}
function detectNewCustomerPushEvents(params) {
	const { currentUserId, customerJobs, offersByJobId, conversations, knownJobStates, knownOfferKeys, knownConversationActivity } = params;
	const events = [];
	for (const job of customerJobs) {
		if (job.customerId !== currentUserId) continue;
		const stateKey = `${job.status}:${job.assignedWorkerId || ""}`;
		const prevState = knownJobStates.get(job.id);
		const workerLabel = (job.assignedWorkerName || "").trim() || "A skilled worker";
		const priceLabel = formatCurrencyRs(job.agreedPrice || job.offeredPrice);
		if (job.status === "accepted" && job.assignedWorkerId) {
			if (prevState !== stateKey && (!prevState || prevState.startsWith("open:"))) events.push({
				id: `notif_cust_acc_${job.id}_${job.assignedWorkerId}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
				kind: "worker_accepted_task",
				title: sanitizeText(`${workerLabel} accepted your task`, 130),
				body: sanitizeText(`"${job.title}" in ${job.area}, ${job.city} is confirmed at ${priceLabel}.`, 280),
				jobId: job.id,
				conversationId: "",
				proposedPricePkr: job.agreedPrice || job.offeredPrice,
				offeredPricePkr: job.offeredPrice,
				workerName: workerLabel,
				areaLabel: sanitizeText([job.area, job.city].filter(Boolean).join(", "), 100)
			});
		} else if (job.status === "in_progress" && job.assignedWorkerId) {
			if (!prevState) events.push({
				id: `notif_cust_acc_${job.id}_${job.assignedWorkerId}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
				kind: "worker_accepted_task",
				title: sanitizeText(`${workerLabel} accepted your task`, 130),
				body: sanitizeText(`"${job.title}" in ${job.area}, ${job.city} is active at ${priceLabel}.`, 280),
				jobId: job.id,
				conversationId: "",
				proposedPricePkr: job.agreedPrice || job.offeredPrice,
				offeredPricePkr: job.offeredPrice,
				workerName: workerLabel,
				areaLabel: sanitizeText([job.area, job.city].filter(Boolean).join(", "), 100)
			});
			else if (prevState.startsWith("accepted:")) events.push({
				id: `notif_cust_start_${job.id}_${job.assignedWorkerId}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
				kind: "worker_started_task",
				title: sanitizeText(`${workerLabel} started your task`, 130),
				body: sanitizeText(`Work has officially begun on "${job.title}" in ${job.area}, ${job.city}.`, 280),
				jobId: job.id,
				conversationId: "",
				proposedPricePkr: job.agreedPrice || job.offeredPrice,
				offeredPricePkr: job.offeredPrice,
				workerName: workerLabel,
				areaLabel: sanitizeText([job.area, job.city].filter(Boolean).join(", "), 100)
			});
		}
		const jobOffers = offersByJobId[job.id] || [];
		for (const offer of jobOffers) {
			if (offer.status !== "pending") continue;
			const offerKey = `${job.id}::${offer.workerId}::${offer.proposedPrice}`;
			if (knownOfferKeys.has(offerKey)) continue;
			const proposedRounded = Math.round(offer.proposedPrice || 0);
			const originalRounded = Math.round(job.offeredPrice || 0);
			const isCounterBid = originalRounded > 0 && proposedRounded !== originalRounded;
			events.push({
				id: `notif_cust_offer_${job.id}_${offer.workerId}_${offer.proposedPrice}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
				kind: "worker_offer_received",
				title: sanitizeText(`New Offer from ${offer.workerName} (${formatCurrencyRs(offer.proposedPrice)})`, 130),
				body: sanitizeText(`ETA ~${offer.etaMinutes} min for "${job.title}"${isCounterBid ? ` (Counter-bid vs ${formatCurrencyRs(job.offeredPrice)})` : ""}.${offer.note ? ` ${offer.note}` : ""}`, 280),
				jobId: job.id,
				conversationId: "",
				isCounterBid,
				proposedPricePkr: offer.proposedPrice,
				offeredPricePkr: job.offeredPrice,
				etaMinutes: offer.etaMinutes,
				workerName: offer.workerName,
				areaLabel: sanitizeText([job.area, job.city].filter(Boolean).join(", "), 100)
			});
		}
	}
	for (const conv of conversations) {
		if (conv.clientId !== currentUserId) continue;
		if (!conv.lastSenderId || conv.lastSenderId === currentUserId) continue;
		const ms = extractCreatedAtMs(conv.lastMessageAt) || extractCreatedAtMs(conv.updatedAt);
		if (!ms) continue;
		if (ms <= (knownConversationActivity.get(conv.id) ?? 0)) continue;
		events.push({
			id: `notif_cust_conv_${conv.id}_${ms}`.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128),
			kind: "inbox_offer",
			title: sanitizeText(`New Update from ${conv.workerName}`, 130),
			body: sanitizeText(conv.lastMessageText || "Worker sent a new message or offer in Inbox.", 280),
			jobId: "",
			conversationId: conv.id
		});
	}
	return events;
}
var BOOTSTRAPPED_ADMIN_EMAIL = "ayanahmadpro75@gmail.com";
var DISPUTE_CATEGORY_LABELS = {
	pricing_dispute: "Pricing Dispute",
	no_show: "No Show / Late Arrival",
	work_quality: "Work Quality",
	safety_conduct: "Safety & Conduct",
	payment_issue: "Payment Issue",
	other: "Other Issue"
};
function isVerifiedStaffMember(params) {
	if (!params.emailVerified) return false;
	if ((params.email || "").trim().toLowerCase() === "ayanahmadpro75@gmail.com") return true;
	return Boolean(params.staffRecord && params.staffRecord.active === true);
}
function getEffectiveVerificationStatus(account) {
	if (account.verificationStatus === "approved") return "approved";
	if (account.verificationStatus === "rejected") return "rejected";
	return "pending";
}
function computeAdminQueueMetrics(users, disputes) {
	let pendingRegistrations = 0;
	let approvedRegistrations = 0;
	let rejectedRegistrations = 0;
	for (const u of users) {
		const status = getEffectiveVerificationStatus(u);
		if (status === "approved") approvedRegistrations += 1;
		else if (status === "rejected") rejectedRegistrations += 1;
		else pendingRegistrations += 1;
	}
	let openDisputes = 0;
	let investigatingDisputes = 0;
	let resolvedDisputes = 0;
	for (const d of disputes) if (d.status === "open") openDisputes += 1;
	else if (d.status === "investigating") investigatingDisputes += 1;
	else resolvedDisputes += 1;
	return {
		totalUsers: users.length,
		pendingRegistrations,
		approvedRegistrations,
		rejectedRegistrations,
		openDisputes,
		investigatingDisputes,
		resolvedDisputes
	};
}
function filterRegistrationsForAdmin(users, statusFilter, keywordQuery) {
	const tokens = keywordQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
	return users.filter((u) => {
		const effectiveStatus = getEffectiveVerificationStatus(u);
		if (statusFilter !== "all" && effectiveStatus !== statusFilter) return false;
		if (tokens.length === 0) return true;
		const haystack = [
			u.displayName,
			u.email,
			u.phone,
			u.defaultArea,
			u.accountType,
			u.uid
		].join(" ").toLowerCase();
		return tokens.every((tok) => haystack.includes(tok));
	}).sort((a, b) => extractCreatedAtMs(b.createdAt) - extractCreatedAtMs(a.createdAt));
}
function validateCnicModerationDecision(decision, note) {
	const sanitizedNote = sanitizeText(note, 300);
	if (decision === "rejected" && sanitizedNote.length < 5) return {
		valid: false,
		error: "Please enter a clear rejection reason (at least 5 characters) for the user.",
		sanitizedNote
	};
	return {
		valid: true,
		sanitizedNote
	};
}
function validateDisputeSubmission(input) {
	const sanitizedTitle = sanitizeText(input.jobTitle, 120) || "General Platform Report";
	const sanitizedDescription = sanitizeText(input.description, 800);
	if (sanitizedDescription.length < 10) return {
		valid: false,
		error: "Please describe the issue in at least 10 characters so staff can review it.",
		sanitizedTitle,
		sanitizedDescription
	};
	return {
		valid: true,
		sanitizedTitle,
		sanitizedDescription
	};
}
function filterDisputesForAdmin(disputes, filter, keywordQuery) {
	const tokens = keywordQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
	return disputes.filter((d) => {
		if (filter === "active") {
			if (d.status !== "open" && d.status !== "investigating") return false;
		} else if (filter !== "all" && d.status !== filter) return false;
		if (tokens.length === 0) return true;
		const haystack = [
			d.jobTitle,
			d.jobId,
			d.reporterName,
			d.reportedUserName,
			d.category,
			DISPUTE_CATEGORY_LABELS[d.category] || "",
			d.description,
			d.resolutionNote
		].join(" ").toLowerCase();
		return tokens.every((tok) => haystack.includes(tok));
	}).sort((a, b) => extractCreatedAtMs(b.createdAt) - extractCreatedAtMs(a.createdAt));
}
var MARKETPLACE_SEARCH_HISTORY_KEY = "kaam_marketplace_search_history_v1";
function buildMarketplaceSearchLabel(input) {
	const customLabel = (input.label || "").trim();
	if (customLabel) return sanitizeText(customLabel, 90);
	const parts = [];
	if (input.serviceType && SERVICE_BY_ID[input.serviceType]) parts.push(SERVICE_BY_ID[input.serviceType].nameEn);
	const area = (input.area || "").trim();
	const city = (input.city || "").trim();
	if (area && city) parts.push(`${area}, ${city}`);
	else if (area || city) parts.push(area || city);
	const keyword = (input.keyword || "").trim();
	if (keyword) parts.push(`"${keyword}"`);
	return sanitizeText(parts.join(" · "), 90);
}
function buildSearchDedupKey(entry) {
	return [
		entry.serviceType || "",
		(entry.city || "").trim().toLowerCase(),
		(entry.area || "").trim().toLowerCase(),
		(entry.keyword || "").trim().toLowerCase(),
		(entry.label || "").trim().toLowerCase()
	].join("|");
}
function resolveMarketplaceQuickQuery(rawQuery, fallbackCity = "Lahore") {
	const clean = sanitizeText(rawQuery, 90);
	if (clean.length < 2) return null;
	const lower = clean.toLowerCase();
	const matchedService = CORE_SERVICES.find((s) => s.nameEn.toLowerCase() === lower || s.nameEn.toLowerCase().includes(lower) || lower.includes(s.nameEn.toLowerCase()) || s.id.replace("_", " ") === lower);
	const matchedCityKey = Object.keys(CITY_CENTER_COORDS).find((ck) => lower === ck || lower.includes(ck));
	const matchedCityName = matchedCityKey ? NEIGHBORHOOD_ANCHORS.find((a) => a.city.toLowerCase() === matchedCityKey)?.city || matchedCityKey.charAt(0).toUpperCase() + matchedCityKey.slice(1) : void 0;
	const anchorMatch = NEIGHBORHOOD_ANCHORS.find((a) => a.area.toLowerCase() === lower || a.area.toLowerCase().includes(lower) || lower.includes(a.area.toLowerCase())) || KNOWN_AREA_FALLBACKS.find((a) => a.area.toLowerCase() === lower || a.area.toLowerCase().includes(lower) || lower.includes(a.area.toLowerCase()));
	const result = {
		label: clean,
		serviceType: matchedService?.id,
		city: anchorMatch?.city || matchedCityName || (matchedService ? void 0 : fallbackCity),
		area: anchorMatch?.area,
		keyword: !matchedService && !anchorMatch && !matchedCityName ? clean : void 0
	};
	if (!result.area && !result.serviceType && !result.city) result.keyword = clean;
	return result;
}
function upsertMarketplaceSearchHistory(existing, input, maxItems = 8) {
	const label = buildMarketplaceSearchLabel(input);
	if (!label) return existing;
	const candidate = {
		id: `hist_${Math.abs(hashString(buildSearchDedupKey({
			...input,
			label
		}))).toString(36)}`,
		label,
		...input.serviceType ? { serviceType: input.serviceType } : {},
		...input.city?.trim() ? { city: sanitizeText(input.city, 60) } : {},
		...input.area?.trim() ? { area: sanitizeText(input.area, 100) } : {},
		...input.keyword?.trim() ? { keyword: sanitizeText(input.keyword, 80) } : {},
		savedAt: input.savedAt ?? Date.now()
	};
	const candKey = buildSearchDedupKey(candidate);
	return [candidate, ...existing.filter((item) => buildSearchDedupKey(item) !== candKey)].slice(0, Math.max(1, maxItems));
}
function hashString(value) {
	let h = 0;
	for (let i = 0; i < value.length; i += 1) h = h * 31 + value.charCodeAt(i) | 0;
	return h;
}
function removeMarketplaceSearchHistoryItem(existing, id) {
	return existing.filter((item) => item.id !== id);
}
function loadMarketplaceSearchHistory() {
	try {
		const raw = localStorage.getItem(MARKETPLACE_SEARCH_HISTORY_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => Boolean(item) && typeof item.id === "string" && typeof item.label === "string" && item.label.trim().length > 0).slice(0, 8);
	} catch {
		return [];
	}
}
function saveMarketplaceSearchHistory(items) {
	try {
		localStorage.setItem(MARKETPLACE_SEARCH_HISTORY_KEY, JSON.stringify(items.slice(0, 8)));
	} catch {}
}
var CONTACT_CATEGORY_LABELS = {
	complaint: "Service Complaint",
	safety_report: "Safety Concern",
	account_support: "Account & CNIC Help",
	general_inquiry: "General Inquiry",
	feedback: "Feedback & Suggestion"
};
function validateContactMessageInput(input) {
	const fieldErrors = {};
	const senderName = sanitizeText(input.senderName || "", 80);
	const senderEmail = sanitizeText(input.senderEmail || "", 120);
	const senderPhone = sanitizeText(input.senderPhone || "", 30);
	const subject = sanitizeText(input.subject || "", 120);
	const message = sanitizeText(input.message || "", 1200);
	if (senderName.length < 2) fieldErrors.senderName = "Please enter your full name (at least 2 characters).";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) fieldErrors.senderEmail = "Please enter a valid email address so our team can reply.";
	if (senderPhone) {
		const digits = senderPhone.replace(/\D/g, "");
		if (digits.length < 7 || digits.length > 15) fieldErrors.senderPhone = "Enter a valid phone number (7–15 digits) or leave it blank.";
	}
	if (subject.length < 3) fieldErrors.subject = "Please add a clear subject (at least 3 characters).";
	if (message.length < 10) fieldErrors.message = "Please describe your message or complaint in at least 10 characters.";
	const firstError = fieldErrors.senderName || fieldErrors.senderEmail || fieldErrors.senderPhone || fieldErrors.subject || fieldErrors.message;
	return {
		valid: Object.keys(fieldErrors).length === 0,
		error: firstError,
		fieldErrors,
		sanitized: {
			senderName,
			senderEmail,
			senderPhone,
			category: input.category,
			subject,
			message
		}
	};
}
function filterContactMessagesForAdmin(messages, filter, keywordQuery) {
	const tokens = keywordQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
	return messages.filter((m) => {
		if (filter === "active") {
			if (m.status !== "new" && m.status !== "in_review") return false;
		} else if (filter !== "all" && m.status !== filter) return false;
		if (tokens.length === 0) return true;
		const haystack = [
			m.senderName,
			m.senderEmail,
			m.senderPhone,
			m.subject,
			m.message,
			m.category,
			CONTACT_CATEGORY_LABELS[m.category] || "",
			m.adminNote,
			m.id
		].join(" ").toLowerCase();
		return tokens.every((tok) => haystack.includes(tok));
	}).sort((a, b) => extractCreatedAtMs(b.createdAt) - extractCreatedAtMs(a.createdAt));
}
var ROUTE_SEO_MAP = {
	"/": {
		title: "کام · Kaam — Hire Verified Skilled Workers in Pakistan",
		description: "Hire trusted plumbers, electricians, carpenters, cleaners, and AC technicians across Pakistan. Offer your own Rupee budget and pay after work is completed."
	},
	"/app": {
		title: "Marketplace & Live Map · کام · Kaam Home Services",
		description: "Post a home repair task in Pakistan, compare local worker bids, explore the live service map, chat directly, and verify arrival with a 4-digit PIN."
	},
	"/hired-jobs": {
		title: "Hired & Active Service Jobs · کام · Kaam Home Services",
		description: "Track your hired workers, active jobs, live arrival PINs, before and after repair photos, payments, and service feedback in one clean view."
	},
	"/ai": {
		title: "Kaam AI Job Assistant · کام اے آئی · Kaam Services",
		description: "Chat with Kaam AI in Urdu, Roman Urdu, or English to describe home repair problems, estimate fair PKR rates, and notify nearby verified workers."
	},
	"/login": {
		title: "Sign In to Your Account · کام · Kaam Pakistan",
		description: "Sign in to your Kaam account to post home service requests, message local technicians, review bids, track arrival PINs, or manage worker jobs."
	},
	"/signup": {
		title: "Create a Verified Account · کام · Kaam Pakistan",
		description: "Register on Kaam with name, phone number, email, and CNIC verification to book trusted local technicians or accept nearby skilled jobs."
	},
	"/profile": {
		title: "My Profile, Tasks, Earnings & Referrals · کام · Kaam",
		description: "Manage your Kaam profile, active and completed service tasks, favorite workers, referral credits, and private monthly worker earnings reports."
	},
	"/about": {
		title: "About کام · Kaam — Direct Skilled Work Marketplace",
		description: "Learn how Kaam connects households and verified technicians across Pakistan with transparent Rupee pricing, readiness checks, and zero middleman fees."
	},
	"/founder": {
		title: "Meet Ayan Ahmed, Founder of Empact & کام · Kaam",
		description: "Meet Ayan Ahmed, the 14-year-old AI CEO, founder of Empact, graphic designer, and Silver Tier Swag Winner 2026 building Kaam for skilled workers."
	},
	"/contact": {
		title: "Contact Support & Safety Team · کام · Kaam Pakistan",
		description: "Send questions, feedback, account help requests, or service complaints directly to verified Kaam safety staff for prompt review and follow-up."
	},
	"/admin": {
		title: "Staff Safety & CNIC Moderation Console · کام · Kaam",
		description: "Restricted staff console for verified Kaam moderators to review CNIC identity uploads, resolve user disputes, and handle support inquiries."
	},
	"/privacy": {
		title: "Privacy Policy & Data Protection · کام · Kaam",
		description: "Read how Kaam isolates CNIC verification documents, phone numbers, street addresses, and payment records using strict owner-only security rules."
	},
	"/terms": {
		title: "Terms & Conditions of Service · کام · Kaam Pakistan",
		description: "Review Kaam marketplace terms covering honest booking requests, CNIC identity checks, arrival PIN handshakes, direct payments, and safety standards."
	},
	"/client-policy": {
		title: "Client Fair Booking & Safety Policy · کام · Kaam",
		description: "Guidelines for Kaam customers on workspace access readiness, fair Rupee offers, safe arrival PIN confirmation, and timely direct worker payment."
	},
	"/worker-policy": {
		title: "Worker Conduct & Quality Policy · کام · Kaam Pakistan",
		description: "Guidelines for skilled workers on Kaam covering accurate trade skills, honest bidding, arrival verification PIN entry, and fair customer service."
	}
};
function getRouteSeo(route) {
	if (route in ROUTE_SEO_MAP) return ROUTE_SEO_MAP[route];
	return ROUTE_SEO_MAP["/"];
}
function setMetaContent(selector, attribute, key, content) {
	if (typeof document === "undefined") return;
	let el = document.head.querySelector(selector);
	if (!el) {
		el = document.createElement("meta");
		el.setAttribute(attribute, key);
		document.head.appendChild(el);
	}
	el.setAttribute("content", content);
}
function setJsonLdScript(id, payload) {
	if (typeof document === "undefined") return;
	let scriptEl = document.getElementById(id);
	if (!scriptEl) {
		scriptEl = document.createElement("script");
		scriptEl.id = id;
		scriptEl.type = "application/ld+json";
		document.head.appendChild(scriptEl);
	}
	scriptEl.textContent = JSON.stringify(payload);
}
function applyRouteSeo(route) {
	const seo = route === "/404" || !(route in ROUTE_SEO_MAP) ? getPageSeo(route) : getRouteSeo(route);
	const robotsValue = route === "/404" || !(route in ROUTE_SEO_MAP) ? "noindex, nofollow" : getPageSeo(route).robots || "index, follow";
	if (typeof document === "undefined") return seo;
	const origin = typeof window !== "undefined" ? window.location.origin : "";
	const ogImageUrl = origin ? `${origin}${DEFAULT_OG_IMAGE_PATH}` : DEFAULT_OG_IMAGE_PATH;
	document.title = seo.title;
	setMetaContent("meta[name=\"description\"]", "name", "description", seo.description);
	setMetaContent("meta[name=\"robots\"]", "name", "robots", robotsValue);
	setMetaContent("meta[property=\"og:title\"]", "property", "og:title", seo.title);
	setMetaContent("meta[property=\"og:description\"]", "property", "og:description", seo.description);
	setMetaContent("meta[property=\"og:image\"]", "property", "og:image", ogImageUrl);
	setMetaContent("meta[property=\"og:image:width\"]", "property", "og:image:width", "1200");
	setMetaContent("meta[property=\"og:image:height\"]", "property", "og:image:height", "630");
	setMetaContent("meta[property=\"og:image:alt\"]", "property", "og:image:alt", DEFAULT_OG_IMAGE_ALT);
	setMetaContent("meta[name=\"twitter:card\"]", "name", "twitter:card", "summary_large_image");
	setMetaContent("meta[name=\"twitter:title\"]", "name", "twitter:title", seo.title);
	setMetaContent("meta[name=\"twitter:description\"]", "name", "twitter:description", seo.description);
	setMetaContent("meta[name=\"twitter:image\"]", "name", "twitter:image", ogImageUrl);
	if (typeof window !== "undefined") {
		const cleanRoute = route in ROUTE_SEO_MAP ? route : "/404";
		const cleanUrl = `${window.location.origin}${cleanRoute === "/" ? "/" : cleanRoute}`;
		setMetaContent("meta[property=\"og:url\"]", "property", "og:url", cleanUrl);
		let canonical = document.head.querySelector("link[rel=\"canonical\"]");
		if (!canonical) {
			canonical = document.createElement("link");
			canonical.setAttribute("rel", "canonical");
			document.head.appendChild(canonical);
		}
		canonical.setAttribute("href", cleanUrl);
		setJsonLdScript("kaam-app-jsonld", buildOrganizationJsonLd(window.location.origin));
		setJsonLdScript("kaam-breadcrumb-jsonld", buildBreadcrumbListJsonLd(cleanRoute, window.location.origin));
	}
	return seo;
}
var JOB_TIME_WINDOW_LABELS = {
	morning: "Morning (9 AM – 12 PM)",
	afternoon: "Afternoon (12 PM – 4 PM)",
	evening: "Evening (4 PM – 8 PM)",
	night: "Night (After 8 PM)"
};
var JOB_RECURRENCE_LABELS = {
	once: "One-Time Visit",
	weekly: "Repeat Weekly",
	biweekly: "Every 2 Weeks",
	monthly: "Repeat Monthly"
};
var PAYMENT_METHOD_LABELS = {
	cash: "Cash in Hand",
	jazzcash: "JazzCash",
	easypaisa: "Easypaisa",
	bank_transfer: "Bank Transfer / Raast"
};
function formatJobScheduleSummary(job) {
	const parts = [];
	if (job.urgency === "now") parts.push("Right Now");
	else if (job.urgency === "today") parts.push("Today");
	else if (job.scheduledFor) parts.push(job.scheduledFor);
	else parts.push("Scheduled");
	if (job.timeWindow && JOB_TIME_WINDOW_LABELS[job.timeWindow]) parts.push(JOB_TIME_WINDOW_LABELS[job.timeWindow]);
	if (job.recurrence && job.recurrence !== "once" && JOB_RECURRENCE_LABELS[job.recurrence]) parts.push(JOB_RECURRENCE_LABELS[job.recurrence]);
	return parts.join(" · ");
}
function isValidTaskPhotoDataUrl(value) {
	if (typeof value !== "string") return false;
	if (isValidFirebaseStorageUrl(value)) return true;
	if (value.length < 30 || value.length > 13e4) return false;
	return /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
}
function isValidVoiceDataUrl(value) {
	if (typeof value !== "string") return false;
	if (isValidFirebaseStorageUrl(value)) return true;
	if (value.length < 30 || value.length > 45e4) return false;
	return /^data:audio\/(webm|ogg|mp4|mpeg|wav|aac)(;codecs=[a-zA-Z0-9._-]+)?;base64,[A-Za-z0-9+/=]+$/.test(value);
}
function generateArrivalPin() {
	return String(Math.floor(1e3 + Math.random() * 9e3));
}
function validateArrivalPinEntry(enteredPin, expectedPin) {
	const normalizedPin = enteredPin.replace(/\D/g, "").slice(0, 4);
	if (!/^\d{4}$/.test(normalizedPin)) return {
		valid: false,
		normalizedPin,
		error: "Enter the 4-digit arrival PIN shown on the customer’s booking card."
	};
	if (expectedPin && expectedPin.trim() !== normalizedPin) return {
		valid: false,
		normalizedPin,
		error: "That 4-digit PIN does not match. Ask the customer to check their booking card."
	};
	return {
		valid: true,
		normalizedPin
	};
}
function toggleFavoriteWorkerId(currentIds = [], workerId) {
	const cleanId = sanitizeText(workerId, 128);
	if (!cleanId) return currentIds;
	if (currentIds.includes(cleanId)) return currentIds.filter((id) => id !== cleanId);
	return [cleanId, ...currentIds.filter((id) => id !== cleanId)].slice(0, 50);
}
function normalizeReferralCode(raw) {
	return raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
}
function generateReferralCode(uid, displayName) {
	return `KAAM${displayName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4).padEnd(3, "K")}${uid.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(-4).padStart(4, "7")}`.slice(0, 12);
}
function validateReferralClaimInput(params) {
	const normalizedCode = normalizeReferralCode(params.code);
	if (normalizedCode.length < 4) return {
		valid: false,
		normalizedCode,
		error: "Enter a valid Kaam referral code (at least 4 characters)."
	};
	if (params.alreadyReferredBy && params.alreadyReferredBy.trim().length > 0) return {
		valid: false,
		normalizedCode,
		error: "A referral welcome bonus has already been applied to your account."
	};
	if (params.claimantUid && params.referrerUid && params.claimantUid === params.referrerUid) return {
		valid: false,
		normalizedCode,
		error: "You cannot claim your own referral code."
	};
	return {
		valid: true,
		normalizedCode
	};
}
function escapeHtml(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function buildJobReceiptHtml(job) {
	const serviceName = getJobServiceDisplayName(job);
	const amount = job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice;
	const paymentMethodLabel = PAYMENT_METHOD_LABELS[job.paymentMethod || "cash"] || "Cash in Hand";
	const dateMs = getJobCompletionTimestampMs(job) || Date.now();
	const formattedDate = new Date(dateMs).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric"
	});
	const refLine = job.paymentReference ? `<p><strong>Payment Reference:</strong> ${escapeHtml(job.paymentReference)}</p>` : "";
	const tasksHtml = (job.scopeItems || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Kaam Receipt — ${escapeHtml(job.id)}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; background: #fafaf9; margin: 0; padding: 32px; }
  .card { max-width: 680px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 32px; }
  .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px; }
  .brand { font-size: 22px; font-weight: 800; color: #0f766e; }
  .meta { font-size: 13px; color: #475569; text-align: right; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; font-size: 14px; }
  .total { background: #f0fdfa; border: 1px solid #99f6e4; border-radius: 12px; padding: 16px; display: flex; justify-content: space-between; align-items: center; margin-top: 20px; }
  .amount { font-size: 24px; font-weight: 800; color: #0f766e; }
  ul { margin: 8px 0 0 20px; padding: 0; font-size: 14px; color: #334155; }
  .foot { margin-top: 24px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px; }
</style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <div class="brand">کام · Kaam Digital Receipt</div>
        <div style="font-size:13px;color:#475569;margin-top:4px;">Direct Skilled Services Marketplace · Pakistan</div>
      </div>
      <div class="meta">
        <div><strong>Receipt ID:</strong> ${escapeHtml(job.id)}</div>
        <div><strong>Date:</strong> ${escapeHtml(formattedDate)}</div>
        <div><strong>Status:</strong> ${job.paymentStatus === "paid" ? "Paid" : "Completed (Payment Pending)"}</div>
      </div>
    </div>
    <div class="grid">
      <div>
        <p><strong>Customer:</strong> ${escapeHtml(job.customerName || "Customer")}</p>
        <p><strong>Location:</strong> ${escapeHtml(job.area)}, ${escapeHtml(job.city)}</p>
        <p><strong>Schedule:</strong> ${escapeHtml(formatJobScheduleSummary(job))}</p>
      </div>
      <div>
        <p><strong>Assigned Worker:</strong> ${escapeHtml(job.assignedWorkerName || "Assigned Worker")}</p>
        <p><strong>Service Trade:</strong> ${escapeHtml(serviceName)}</p>
        <p><strong>Payment Method:</strong> ${escapeHtml(paymentMethodLabel)}</p>
        ${refLine}
      </div>
    </div>
    <div>
      <strong>Work Scope (${escapeHtml(job.title)}):</strong>
      <ul>${tasksHtml}</ul>
    </div>
    <div class="total">
      <span><strong>Total Agreed Amount</strong></span>
      <span class="amount">${escapeHtml(formatCurrencyRs(amount))}</span>
    </div>
    <div class="foot">
      Generated cleanly by کام · Kaam (0% commission — 100% paid directly to the skilled worker).
    </div>
  </div>
</body>
</html>`;
}
function getUnratedCompletedJobsForWorker(customerJobs, workerId, reviews, currentUid) {
	if (!workerId || !currentUid) return [];
	return customerJobs.filter((job) => job.assignedWorkerId === workerId && canRateCompletedJob(job, reviews, currentUid)).sort((a, b) => getJobCompletionTimestampMs(b) - getJobCompletionTimestampMs(a));
}
function getRatedJobsByCustomerForWorker(customerJobs, workerId, reviews, currentUid) {
	if (!workerId || !currentUid) return [];
	const results = [];
	for (const job of customerJobs) {
		if (job.status !== "completed" || job.assignedWorkerId !== workerId || job.customerId !== currentUid) continue;
		const matchedReview = reviews.find((r) => r.jobId === job.id);
		if (matchedReview) results.push({
			job,
			review: matchedReview
		});
	}
	return results.sort((a, b) => getJobCompletionTimestampMs(b.job) - getJobCompletionTimestampMs(a.job));
}
var REPAIR_PHOTO_TAG_LABELS = {
	issue_closeup: "Issue Photo",
	before_repair: "Before Repair",
	in_progress: "Work In Progress",
	after_repair: "After Repair",
	parts_needed: "Parts / Tools"
};
var ARRIVAL_STATUS_LABELS = {
	proposing_time: "Proposed Arrival",
	on_the_way: "On the Way",
	arrived: "Arrived at Gate",
	rescheduled: "Rescheduled Time"
};
var QUICK_ARRIVAL_PRESETS = [
	{
		label: "In 15 min",
		timeLabel: "Arriving in ~15 minutes",
		etaMinutes: 15,
		status: "on_the_way"
	},
	{
		label: "In 30 min",
		timeLabel: "Arriving in ~30 minutes",
		etaMinutes: 30,
		status: "on_the_way"
	},
	{
		label: "Today 2–4 PM",
		timeLabel: "Today, 2:00 PM – 4:00 PM",
		etaMinutes: 120,
		status: "proposing_time"
	},
	{
		label: "Today 5–7 PM",
		timeLabel: "Today, 5:00 PM – 7:00 PM",
		etaMinutes: 180,
		status: "proposing_time"
	},
	{
		label: "Arrived at Gate",
		timeLabel: "Arrived at your gate / street",
		etaMinutes: 0,
		status: "arrived"
	}
];
function validateRepairPhotoMessageInput(params) {
	const photoTag = params.tag && [
		"issue_closeup",
		"before_repair",
		"in_progress",
		"after_repair",
		"parts_needed"
	].includes(params.tag) ? params.tag : "issue_closeup";
	const caption = sanitizeText(params.caption || "", 800);
	if (!isValidTaskPhotoDataUrl(params.photoDataUrl)) return {
		valid: false,
		photoDataUrl: "",
		photoTag,
		caption,
		previewText: "",
		error: "Please select a valid JPG, PNG, or WebP repair photo under 115 KB."
	};
	const tagLabel = REPAIR_PHOTO_TAG_LABELS[photoTag];
	const previewText = sanitizeText(caption ? `${tagLabel} photo: ${caption}` : `Shared ${tagLabel.toLowerCase()}`, 300);
	return {
		valid: true,
		photoDataUrl: params.photoDataUrl,
		photoTag,
		caption,
		previewText
	};
}
function validateArrivalUpdateInput(params) {
	const arrivalStatus = [
		"proposing_time",
		"on_the_way",
		"arrived",
		"rescheduled"
	].includes(params.status) ? params.status : "proposing_time";
	const arrivalTimeLabel = sanitizeText(params.timeLabel, 80);
	const rawEta = typeof params.etaMinutes === "number" && Number.isFinite(params.etaMinutes) ? params.etaMinutes : 0;
	const arrivalEtaMinutes = Math.min(1440, Math.max(0, Math.round(rawEta)));
	const note = sanitizeText(params.note || "", 800);
	if (arrivalTimeLabel.length < 2) return {
		valid: false,
		arrivalStatus,
		arrivalTimeLabel,
		arrivalEtaMinutes,
		note,
		previewText: "",
		error: "Please specify an arrival window or status (e.g. \"Today 4:00 PM\" or \"In 20 min\")."
	};
	const statusLabel = ARRIVAL_STATUS_LABELS[arrivalStatus];
	return {
		valid: true,
		arrivalStatus,
		arrivalTimeLabel,
		arrivalEtaMinutes,
		note,
		previewText: sanitizeText(note ? `${statusLabel}: ${arrivalTimeLabel} — ${note}` : `${statusLabel}: ${arrivalTimeLabel}`, 300)
	};
}
function getMatchingJobsForConversation(conversation, jobs) {
	if (!conversation) return [];
	return jobs.filter((job) => job.customerId === conversation.clientId && (job.assignedWorkerId === conversation.workerId || job.preferredWorkerId === conversation.workerId)).sort((a, b) => getJobCompletionTimestampMs(b) - getJobCompletionTimestampMs(a));
}
function getConversationJobPartnersForWorker(workerUid, assignedJobs) {
	if (!workerUid) return [];
	const sorted = [...assignedJobs].filter((j) => j.assignedWorkerId === workerUid && j.customerId && j.customerId !== workerUid).sort((a, b) => getJobCompletionTimestampMs(b) - getJobCompletionTimestampMs(a));
	const seen = /* @__PURE__ */ new Set();
	const partners = [];
	for (const job of sorted) {
		if (seen.has(job.customerId)) continue;
		seen.add(job.customerId);
		partners.push({
			clientId: job.customerId,
			clientName: job.customerName || "Customer",
			latestJobTitle: job.title,
			latestJobStatus: job.status
		});
	}
	return partners;
}
var WORKER_CREDENTIAL_TYPE_LABELS = {
	cnic_id: "National ID / CNIC",
	trade_certificate: "Trade / Skill Certificate",
	diploma: "Technical Diploma (TEVTA / NAVTTC)",
	license: "Electrician / Gas / Trade License",
	experience_letter: "Workshop / Employer Letter"
};
var VALID_CREDENTIAL_DOC_TYPES = /* @__PURE__ */ new Set([
	"cnic_id",
	"trade_certificate",
	"diploma",
	"license",
	"experience_letter"
]);
function isWorkerVerifiedBadge(worker) {
	if (!worker) return false;
	return Boolean(worker.isVerified === true || worker.verificationBadgeStatus === "verified");
}
function getWorkerVerificationBadgeInfo(worker) {
	if (!worker) return {
		isVerified: false,
		status: "unverified",
		shortLabel: "Not Verified",
		label: "Verification Not Submitted",
		detailText: "Upload ID or trade certifications to earn the Verified Worker Badge.",
		certificationTitle: "",
		docCount: 0
	};
	const status = isWorkerVerifiedBadge(worker) ? "verified" : worker.verificationBadgeStatus || "unverified";
	const certificationTitle = sanitizeText(worker.certificationTitle || "", 100);
	const docCount = Math.max(0, Math.min(3, Math.round(worker.verificationDocCount || 0)));
	if (status === "verified") return {
		isVerified: true,
		status: "verified",
		shortLabel: "Verified",
		label: "Verified Worker",
		detailText: certificationTitle ? `Staff-reviewed credentials: ${certificationTitle}` : "Staff-verified ID and trade credentials on file.",
		certificationTitle,
		docCount
	};
	if (status === "pending") return {
		isVerified: false,
		status: "pending",
		shortLabel: "Review Pending",
		label: "Verification Pending Review",
		detailText: `${docCount || 1} uploaded credential${docCount === 1 ? "" : "s"} queued for staff verification.`,
		certificationTitle,
		docCount
	};
	if (status === "rejected") return {
		isVerified: false,
		status: "rejected",
		shortLabel: "Re-upload Needed",
		label: "Verification Declined",
		detailText: sanitizeText(worker.verificationFeedback || "", 300) || "Please upload a clearer photo of your ID or trade certificate.",
		certificationTitle,
		docCount
	};
	return {
		isVerified: false,
		status: "unverified",
		shortLabel: "Not Verified",
		label: "Unverified Profile",
		detailText: "Upload a CNIC ID or trade certification to display the Verified badge.",
		certificationTitle,
		docCount
	};
}
function validateWorkerCredentialUpload(docs) {
	if (!Array.isArray(docs) || docs.length === 0) return {
		valid: false,
		error: "Upload at least 1 certification or ID document photo to apply for verification.",
		sanitizedDocs: [],
		primaryTitle: ""
	};
	if (docs.length > 3) return {
		valid: false,
		error: "You can attach up to 3 verification documents per submission.",
		sanitizedDocs: [],
		primaryTitle: ""
	};
	const sanitizedDocs = [];
	for (let i = 0; i < docs.length; i += 1) {
		const raw = docs[i];
		if (!VALID_CREDENTIAL_DOC_TYPES.has(raw.docType)) return {
			valid: false,
			error: `Document ${i + 1} has an invalid document category.`,
			sanitizedDocs: [],
			primaryTitle: ""
		};
		const title = sanitizeText(raw.title || "", 80);
		if (title.length < 2) return {
			valid: false,
			error: `Enter a clear document title for attachment ${i + 1} (at least 2 characters).`,
			sanitizedDocs: [],
			primaryTitle: ""
		};
		if (!isValidCnicImageDataUrl(raw.imageDataUrl || "")) return {
			valid: false,
			error: `Attachment ${i + 1} ("${title}") must be a compressed JPG, PNG, or WebP photo.`,
			sanitizedDocs: [],
			primaryTitle: ""
		};
		const cleanId = (raw.id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64) || `cred_${i + 1}`;
		sanitizedDocs.push({
			id: cleanId,
			docType: raw.docType,
			title,
			issuer: sanitizeText(raw.issuer || "", 80),
			imageDataUrl: raw.imageDataUrl
		});
	}
	return {
		valid: true,
		sanitizedDocs,
		primaryTitle: sanitizeText(sanitizedDocs.map((d) => d.title).join(" · "), 100)
	};
}
function validateWorkerBadgeModeration(decision, note, certificationTitle) {
	const sanitizedNote = sanitizeText(note || "", 300);
	const sanitizedTitle = sanitizeText(certificationTitle || "", 100);
	if (decision === "rejected" && sanitizedNote.length < 5) return {
		valid: false,
		error: "Please enter a short reason (at least 5 characters) when rejecting worker documents.",
		sanitizedNote,
		sanitizedTitle
	};
	return {
		valid: true,
		sanitizedNote,
		sanitizedTitle
	};
}
function resolveSimulatedWorkerOrigin(destination, explicitOrigin, seed = "kaam_dispatch") {
	if (explicitOrigin && Number.isFinite(explicitOrigin.lat) && Number.isFinite(explicitOrigin.lng) && calculateDistanceKm(explicitOrigin, destination) >= .35) return {
		lat: Number(explicitOrigin.lat.toFixed(5)),
		lng: Number(explicitOrigin.lng.toFixed(5))
	};
	let hash = 0;
	for (let i = 0; i < seed.length; i += 1) hash = (hash * 37 + seed.charCodeAt(i)) % 1e4;
	const angleRad = hash % 360 * Math.PI / 180 || .85;
	const offsetDeg = .019 + hash % 7 * .001;
	return {
		lat: Number((destination.lat + Math.sin(angleRad) * offsetDeg).toFixed(5)),
		lng: Number((destination.lng + Math.cos(angleRad) * offsetDeg).toFixed(5))
	};
}
function generateSimulatedGpsWaypoints(origin, destination, steps = 14) {
	const safeSteps = Math.max(2, Math.min(60, Math.round(steps)));
	const dLat = destination.lat - origin.lat;
	const dLng = destination.lng - origin.lng;
	const routeSpan = Math.hypot(dLat, dLng);
	const perpLat = routeSpan > 0 ? -dLng / routeSpan * routeSpan * .14 : 0;
	const perpLng = routeSpan > 0 ? dLat / routeSpan * routeSpan * .14 : 0;
	const waypoints = [];
	for (let i = 0; i <= safeSteps; i += 1) if (i === 0) waypoints.push({
		lat: Number(origin.lat.toFixed(5)),
		lng: Number(origin.lng.toFixed(5))
	});
	else if (i === safeSteps) waypoints.push({
		lat: Number(destination.lat.toFixed(5)),
		lng: Number(destination.lng.toFixed(5))
	});
	else {
		const t = i / safeSteps;
		const curveFactor = Math.sin(t * Math.PI);
		waypoints.push({
			lat: Number((origin.lat + dLat * t + perpLat * curveFactor).toFixed(5)),
			lng: Number((origin.lng + dLng * t + perpLng * curveFactor).toFixed(5))
		});
	}
	return waypoints;
}
function interpolateTrackedWorkerPosition(waypoints, stepIndex) {
	if (!waypoints.length) {
		const fallback = {
			lat: 31.5204,
			lng: 74.3587
		};
		return {
			coords: fallback,
			distanceKm: 0,
			etaMinutes: 0,
			progressPercent: 100,
			statusLabel: "Arrived at Location",
			hasArrived: true,
			remainingWaypoints: [fallback]
		};
	}
	const maxIdx = waypoints.length - 1;
	const clampedIdx = Math.max(0, Math.min(maxIdx, Math.round(stepIndex)));
	const coords = waypoints[clampedIdx];
	const destination = waypoints[maxIdx];
	const hasArrived = clampedIdx >= maxIdx;
	const distanceKm = hasArrived ? 0 : calculateDistanceKm(coords, destination);
	return {
		coords,
		distanceKm,
		etaMinutes: hasArrived || distanceKm <= .1 ? 0 : Math.max(2, Math.round(distanceKm * 3.5 + 1)),
		progressPercent: maxIdx === 0 ? 100 : Math.round(clampedIdx / maxIdx * 100),
		statusLabel: hasArrived ? "Arrived at Location" : distanceKm <= .4 ? "Arriving Now" : "En Route",
		hasArrived,
		remainingWaypoints: waypoints.slice(clampedIdx)
	};
}
function encodeBytesToBase64(bytes) {
	if (typeof btoa === "function") {
		let binary = "";
		for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
		return btoa(binary);
	}
	return Buffer.from(bytes).toString("base64");
}
function generateSampleVoiceNoteDataUrl(durationSec = 1) {
	const sampleRate = 8e3;
	const safeDuration = Math.max(.4, Math.min(2, durationSec));
	const numSamples = Math.round(sampleRate * safeDuration);
	const buffer = new Uint8Array(44 + numSamples);
	const view = new DataView(buffer.buffer);
	const writeStr = (offset, str) => {
		for (let i = 0; i < str.length; i += 1) buffer[offset + i] = str.charCodeAt(i);
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + numSamples, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate, true);
	view.setUint16(32, 1, true);
	view.setUint16(34, 8, true);
	writeStr(36, "data");
	view.setUint32(40, numSamples, true);
	for (let i = 0; i < numSamples; i += 1) {
		const t = i / sampleRate;
		const envelope = Math.sin(i / numSamples * Math.PI);
		const freq = t < safeDuration / 2 ? 440 : 554.37;
		const sample = 128 + Math.round(Math.sin(2 * Math.PI * freq * t) * 28 * envelope);
		buffer[44 + i] = Math.max(0, Math.min(255, sample));
	}
	return `data:audio/wav;base64,${encodeBytesToBase64(buffer)}`;
}
function searchAndFilterFaqItems(items, category, query = "", language = "en") {
	const categoryFiltered = filterFaqItems(items, category);
	const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
	if (tokens.length === 0) return categoryFiltered;
	return categoryFiltered.filter((item) => {
		const haystack = (language === "ur" ? [
			item.questionUr,
			item.answerUr,
			...item.highlightsUr || [],
			item.questionEn,
			item.answerEn
		] : [
			item.questionEn,
			item.answerEn,
			...item.highlightsEn || [],
			item.questionUr,
			item.answerUr
		]).join(" ").toLowerCase();
		return tokens.every((token) => haystack.includes(token));
	});
}
function getFaqCategoryCounts(items) {
	let booking = 0;
	let payment = 0;
	let service = 0;
	for (const item of items) if (item.category === "booking") booking += 1;
	else if (item.category === "payment") payment += 1;
	else if (item.category === "service") service += 1;
	return {
		all: items.length,
		booking,
		payment,
		service
	};
}
function toggleAccordionItemId(expandedIds, id, allowMultiple = true) {
	const exists = expandedIds.includes(id);
	if (allowMultiple) return exists ? expandedIds.filter((item) => item !== id) : [...expandedIds, id];
	return exists ? [] : [id];
}
function areAllFaqItemsExpanded(visibleItems, expandedIds) {
	if (visibleItems.length === 0) return false;
	return visibleItems.every((item) => expandedIds.includes(item.id));
}
var BOOST_PRICE_INCREMENTS = [
	100,
	250,
	500
];
function computeFairPriceHint(serviceType, scopeItemsCount, offeredPrice, customServiceName) {
	const safeScopeCount = Math.max(1, Math.min(10, Math.round(scopeItemsCount || 1)));
	const cleanCustom = (customServiceName || "").trim().toLowerCase();
	const baseStart = (serviceType === "other" && cleanCustom ? OTHER_PRESET_SERVICES.find((p) => p.name.toLowerCase() === cleanCustom) : void 0)?.suggestedStartPrice || SERVICE_BY_ID[serviceType]?.suggestedStartPrice || 1200;
	const extraTasks = Math.max(0, safeScopeCount - 1);
	const taskIncrement = Math.round(baseStart * .2 * extraTasks / 50) * 50;
	const recommendedPrice = Math.max(200, Math.round((baseStart + taskIncrement) / 50) * 50);
	const minFairPrice = Math.max(150, Math.round(recommendedPrice * .85 / 50) * 50);
	const maxFairPrice = Math.max(recommendedPrice + 200, Math.round(recommendedPrice * 1.4 / 50) * 50);
	const safeOffer = Number.isFinite(offeredPrice) ? offeredPrice : 0;
	if (safeOffer < minFairPrice) return {
		status: "low",
		recommendedPrice,
		minFairPrice,
		maxFairPrice,
		headline: `Below typical ${formatCurrencyRs(minFairPrice)} floor`,
		guidance: `Offers near ${formatCurrencyRs(recommendedPrice)} usually get faster responses from nearby workers.`
	};
	if (safeOffer > maxFairPrice) return {
		status: "generous",
		recommendedPrice,
		minFairPrice,
		maxFairPrice,
		headline: "Strong priority offer",
		guidance: `Above typical ${formatCurrencyRs(minFairPrice)}–${formatCurrencyRs(maxFairPrice)} range — nearby workers will prioritize your request.`
	};
	return {
		status: "fair",
		recommendedPrice,
		minFairPrice,
		maxFairPrice,
		headline: "Fair neighborhood offer",
		guidance: `Matches the local ${formatCurrencyRs(minFairPrice)}–${formatCurrencyRs(maxFairPrice)} range for ${safeScopeCount} task${safeScopeCount === 1 ? "" : "s"}.`
	};
}
var WORKER_QUICK_ETA_OPTIONS = [
	15,
	30,
	45,
	60
];
var WORKER_OFFER_VALIDITY_MINUTES = [
	10,
	20,
	30
];
function buildWorkerQuickBidPresets(customerOffer) {
	const safeOffer = adjustOfferPrice(customerOffer, 0);
	return [
		{
			id: "match",
			label: `Accept ${formatCurrencyRs(safeOffer)}`,
			price: safeOffer
		},
		{
			id: "plus_200",
			label: `+Rs. 200 (${formatCurrencyRs(adjustOfferPrice(safeOffer, 200))})`,
			price: adjustOfferPrice(safeOffer, 200)
		},
		{
			id: "plus_500",
			label: `+Rs. 500 (${formatCurrencyRs(adjustOfferPrice(safeOffer, 500))})`,
			price: adjustOfferPrice(safeOffer, 500)
		}
	];
}
function computeOfferExpiryTimestamp(minutesValid, nowMs = Date.now()) {
	return Math.round(nowMs + Math.max(5, Math.min(120, Math.round(minutesValid || 20))) * 60 * 1e3);
}
function computeOfferRemainingSeconds(expiresAtMs, nowMs = Date.now()) {
	if (typeof expiresAtMs !== "number" || !Number.isFinite(expiresAtMs) || expiresAtMs <= 0) return null;
	const diffMs = expiresAtMs - nowMs;
	if (diffMs <= 0) return 0;
	return Math.ceil(diffMs / 1e3);
}
function formatCountdownMmSs(seconds) {
	const safe = Math.max(0, Math.floor(seconds || 0));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function sortJobOffers(offers, sortBy, nowMs = Date.now()) {
	return [...offers].sort((a, b) => {
		const remA = computeOfferRemainingSeconds(a.expiresAtMs, nowMs);
		const remB = computeOfferRemainingSeconds(b.expiresAtMs, nowMs);
		const expiredA = remA === 0;
		if (expiredA !== (remB === 0)) return expiredA ? 1 : -1;
		if (sortBy === "eta") {
			if (a.etaMinutes !== b.etaMinutes) return a.etaMinutes - b.etaMinutes;
			return a.proposedPrice - b.proposedPrice;
		}
		if (a.proposedPrice !== b.proposedPrice) return a.proposedPrice - b.proposedPrice;
		return a.etaMinutes - b.etaMinutes;
	});
}
var EMERGENCY_HELPLINES = [{
	id: "police_15",
	number: "15",
	telHref: "tel:15",
	labelEn: "Police Emergency (15)",
	labelUr: "پولیس ہیلپ لائن (15)",
	description: "Immediate police assistance anywhere in Pakistan"
}, {
	id: "rescue_1122",
	number: "1122",
	telHref: "tel:1122",
	labelEn: "Rescue Emergency (1122)",
	labelUr: "ریسکیو ایمرجنسی (1122)",
	description: "Medical, fire & emergency rescue response"
}];
function validateTrustedContactInput(input) {
	const name = sanitizeText(input.name || "", 60);
	const phone = sanitizeText(input.phone || "", 30);
	const relation = sanitizeText(input.relation || "", 40) || "Family";
	if (name.length < 2) return {
		valid: false,
		error: "Enter a trusted contact name (at least 2 characters)."
	};
	const digitsOnly = phone.replace(/\D/g, "");
	if (phone.length < 5 || digitsOnly.length < 5) return {
		valid: false,
		error: "Enter a valid phone number (at least 5 digits)."
	};
	return {
		valid: true,
		sanitized: {
			name,
			phone,
			relation
		}
	};
}
function upsertTrustedContact(list, contact) {
	const cleanContact = {
		id: sanitizeText(contact.id, 64).replace(/[^a-zA-Z0-9_-]/g, "") || `tc_${Date.now()}`,
		name: sanitizeText(contact.name, 60),
		phone: sanitizeText(contact.phone, 30),
		relation: sanitizeText(contact.relation || "Family", 40) || "Family"
	};
	const idx = list.findIndex((item) => item.id === cleanContact.id);
	if (idx >= 0) {
		const next = [...list];
		next[idx] = cleanContact;
		return next.slice(0, 5);
	}
	return [cleanContact, ...list].slice(0, 5);
}
function removeTrustedContact(list, contactId) {
	return list.filter((item) => item.id !== contactId);
}
function buildLiveVisitShareSummary(params) {
	const { job, actorRole, pinCode, appOrigin } = params;
	const locationLabel = job.locationName || `${job.area}, ${job.city}`;
	const priceLabel = formatCurrencyRs(job.agreedPrice > 0 ? job.agreedPrice : job.offeredPrice);
	const partnerLine = actorRole === "customer" ? `Skilled Worker: ${job.assignedWorkerName || "Assigned Worker"}` : `Customer: ${job.customerName || "Customer"}`;
	const activePin = pinCode || job.verifiedArrivalPin;
	const lines = [
		`Kaam Live Home Visit Summary`,
		`Service: ${job.title}`,
		partnerLine,
		`Neighborhood: ${locationLabel}`,
		`Agreed Rate: ${priceLabel}`,
		`Visit Status: ${job.status.replace("_", " ")}`
	];
	if (activePin) lines.push(`Arrival PIN: ${activePin}`);
	if (appOrigin) lines.push(`Booking Reference: ${appOrigin}/app#job-${job.id}`);
	else lines.push(`Booking ID: ${job.id}`);
	return lines.join("\n");
}
function validateSavedPlaceInput(input) {
	const label = sanitizeText(input.label || "", 40);
	const city = sanitizeText(input.city || "", 60);
	const area = sanitizeText(input.area || "", 100);
	const address = sanitizeText(input.address || "", 200);
	if (label.length < 1) return {
		valid: false,
		error: "Give this place a short label (e.g. Home, Office)."
	};
	if (city.length < 2) return {
		valid: false,
		error: "Enter a valid city name."
	};
	if (area.length < 2) return {
		valid: false,
		error: "Enter a neighborhood or sector area."
	};
	return {
		valid: true,
		sanitized: {
			label,
			city,
			area,
			address
		}
	};
}
function upsertSavedPlace(list, place) {
	const cleanPlace = {
		id: sanitizeText(place.id, 64).replace(/[^a-zA-Z0-9_-]/g, "") || `place_${Date.now()}`,
		label: sanitizeText(place.label, 40),
		city: sanitizeText(place.city, 60),
		area: sanitizeText(place.area, 100),
		address: sanitizeText(place.address || "", 200),
		...typeof place.lat === "number" && Number.isFinite(place.lat) ? { lat: place.lat } : {},
		...typeof place.lng === "number" && Number.isFinite(place.lng) ? { lng: place.lng } : {}
	};
	const idx = list.findIndex((item) => item.id === cleanPlace.id || item.label.toLowerCase() === cleanPlace.label.toLowerCase());
	if (idx >= 0) {
		const next = [...list];
		next[idx] = {
			...cleanPlace,
			id: next[idx].id
		};
		return next.slice(0, 6);
	}
	return [cleanPlace, ...list].slice(0, 6);
}
function removeSavedPlace(list, placeId) {
	return list.filter((item) => item.id !== placeId);
}
function getQuickReplyChatChips(role, language = "en") {
	if (language === "ur") {
		if (role === "worker") return [
			{
				id: "ur_w_way",
				label: "راستے میں ہوں",
				text: "میں راستے میں ہوں اور تقریباً 15 منٹ میں پہنچ جاؤں گا۔"
			},
			{
				id: "ur_w_gate",
				label: "گیٹ پر پہنچ گیا",
				text: "میں مین گیٹ پر پہنچ گیا ہوں، براہ کرم آمد کا 4 ہندسوں والا پن شیئر کریں۔"
			},
			{
				id: "ur_w_tools",
				label: "اوزار تیار ہیں",
				text: "میرے تمام ضروری اوزار تیار ہیں، کیا میں وقت پر آ جاؤں؟"
			},
			{
				id: "ur_w_photo",
				label: "مسئلے کی تصویر بھیجیں",
				text: "براہ کرم مسئلے کی ایک واضح تصویر یا مختصر وائس نوٹ بھیج دیں۔"
			}
		];
		return [
			{
				id: "ur_c_gate",
				label: "گیٹ پر آ کر کال کریں",
				text: "براہ کرم مین گیٹ پر پہنچ کر مجھے کال یا میسج کر دیں۔"
			},
			{
				id: "ur_c_pin",
				label: "آمد کا پن تیار ہے",
				text: "میرے پاس 4 ہندسوں والا آمد کا پن موجود ہے، پہنچنے پر بتا دیں۔"
			},
			{
				id: "ur_c_eta",
				label: "کتنی دیر میں پہنچیں گے؟",
				text: "آپ تقریباً کتنی دیر میں گھر پہنچ جائیں گے؟"
			},
			{
				id: "ur_c_cash",
				label: "نقد / جیز کیش تیار",
				text: "طے شدہ رقم نقد یا جیز کیش / ایزی پیسہ کے ذریعے ادائیگی کے لیے تیار ہے۔"
			}
		];
	}
	if (role === "worker") return [
		{
			id: "en_w_way",
			label: "On my way (~15m)",
			text: "I am on my way now and should arrive in about 15 minutes."
		},
		{
			id: "en_w_gate",
			label: "At main gate",
			text: "I have arrived at the main gate — please share your 4-digit arrival PIN when ready."
		},
		{
			id: "en_w_tools",
			label: "Tools ready",
			text: "All tools are packed and ready. Confirming our arrival slot now."
		},
		{
			id: "en_w_photo",
			label: "Share close-up photo",
			text: "Could you please share one close-up photo of the issue so I bring exact parts?"
		}
	];
	return [
		{
			id: "en_c_gate",
			label: "Call at main gate",
			text: "Please message or call me when you reach the main gate."
		},
		{
			id: "en_c_eta",
			label: "Current ETA?",
			text: "Could you share your updated arrival time (ETA)?"
		},
		{
			id: "en_c_pin",
			label: "Arrival PIN ready",
			text: "I have your 4-digit Arrival PIN ready on my booking card for when you arrive."
		},
		{
			id: "en_c_pay",
			label: "Payment ready",
			text: "Agreed Rupees amount is ready in cash or JazzCash / Easypaisa upon completion."
		}
	];
}
var CUSTOMER_CANCELLATION_REASONS = [
	{
		code: "worker_delayed",
		labelEn: "Worker delayed / ETA too long",
		labelUr: "کاریگر کو دیر ہو رہی ہے"
	},
	{
		code: "found_elsewhere",
		labelEn: "Resolved or arranged locally",
		labelUr: "کام خود یا مقامی طور پر حل ہو گیا"
	},
	{
		code: "price_changed",
		labelEn: "Budget or scope changed",
		labelUr: "بجٹ یا کام کی نوعیت بدل گئی"
	},
	{
		code: "schedule_changed",
		labelEn: "Need to reschedule for another day",
		labelUr: "کسی اور دن کے لیے شیڈول کرنا ہے"
	},
	{
		code: "safety_concern",
		labelEn: "Safety or verification concern",
		labelUr: "حفاظت یا تصدیق کا مسئلہ"
	},
	{
		code: "other",
		labelEn: "Other reason",
		labelUr: "کوئی اور وجہ"
	}
];
var WORKER_CANCELLATION_REASONS = [
	{
		code: "schedule_changed",
		labelEn: "Previous job overran / schedule conflict",
		labelUr: "پچھلا کام لمبا ہو گیا / وقت کا مسئلہ"
	},
	{
		code: "customer_unresponsive",
		labelEn: "Customer unreachable for gate / location",
		labelUr: "کسٹمر سے رابطہ نہیں ہو سکا"
	},
	{
		code: "price_changed",
		labelEn: "On-site work scope differs from listing",
		labelUr: "کام لسٹنگ سے مختلف ہے"
	},
	{
		code: "safety_concern",
		labelEn: "Unsafe site conditions",
		labelUr: "جگہ پر حفاظتی خدشہ"
	},
	{
		code: "other",
		labelEn: "Other emergency / personal reason",
		labelUr: "ہنگامی یا ذاتی مصروفیت"
	}
];
function getCancellationReasonLabel(code, language = "en") {
	if (!code) return language === "ur" ? "منسوخ" : "Cancelled";
	const match = [...CUSTOMER_CANCELLATION_REASONS, ...WORKER_CANCELLATION_REASONS].find((item) => item.code === code);
	if (!match) return language === "ur" ? "دیگر وجہ" : "Other reason";
	return language === "ur" ? match.labelUr : match.labelEn;
}
function validateCancellationReason(input) {
	const reason = [
		"worker_delayed",
		"found_elsewhere",
		"price_changed",
		"schedule_changed",
		"customer_unresponsive",
		"safety_concern",
		"other"
	].find((c) => c === input.reason);
	const sanitizedNote = sanitizeText(input.note || "", 200);
	if (!reason) return {
		valid: false,
		error: "Please select a cancellation reason.",
		sanitizedNote
	};
	if (reason === "other" && sanitizedNote.length < 3) return {
		valid: false,
		error: "Please write a short note explaining why you are cancelling.",
		sanitizedNote
	};
	return {
		valid: true,
		reason,
		sanitizedNote
	};
}
function computeWorkerCompletionSummary(params) {
	let completed = Math.max(0, Math.round(params.completedJobsCount || 0));
	let cancelled = Math.max(0, Math.round(params.cancelledJobsCount || 0));
	if (Array.isArray(params.jobs)) {
		let jobCompleted = 0;
		let jobCancelled = 0;
		for (const job of params.jobs) {
			if (params.workerId && job.assignedWorkerId !== params.workerId) continue;
			if (job.status === "completed") jobCompleted += 1;
			else if (job.status === "cancelled" && job.cancelledByRole !== "customer") jobCancelled += 1;
		}
		completed = Math.max(completed, jobCompleted);
		cancelled = Math.max(cancelled, jobCancelled);
	}
	const finishedCount = completed + cancelled;
	if (finishedCount === 0) return {
		completedCount: 0,
		cancelledCount: 0,
		finishedCount: 0,
		completionRatePercent: null,
		label: "New"
	};
	const completionRatePercent = Math.round(completed / finishedCount * 100);
	return {
		completedCount: completed,
		cancelledCount: cancelled,
		finishedCount,
		completionRatePercent,
		label: `${completionRatePercent}% completion`
	};
}
function encodePcmFloat32ToWavDataUrl(params) {
	const sourceRate = Number.isFinite(params.sourceSampleRate) && params.sourceSampleRate >= 4e3 ? params.sourceSampleRate : 44100;
	const targetRate = params.targetSampleRate ?? 8e3;
	const maxDurationSec = params.maxDurationSec ?? 30;
	let totalInputSamples = 0;
	for (const c of params.chunks) totalInputSamples += c.length;
	if (totalInputSamples === 0) return {
		dataUrl: "",
		durationSec: 0
	};
	const ratio = sourceRate / targetRate;
	const maxOutSamples = Math.round(targetRate * maxDurationSec);
	const rawOutSamples = Math.max(1, Math.floor(totalInputSamples / ratio));
	const outSamples = Math.min(maxOutSamples, rawOutSamples);
	const durationSec = Math.max(1, Math.min(maxDurationSec, Math.round(outSamples / targetRate)));
	const merged = new Float32Array(totalInputSamples);
	let offset = 0;
	for (const chunk of params.chunks) {
		merged.set(chunk, offset);
		offset += chunk.length;
	}
	const buffer = new Uint8Array(44 + outSamples);
	const view = new DataView(buffer.buffer);
	const writeStr = (pos, str) => {
		for (let i = 0; i < str.length; i += 1) buffer[pos + i] = str.charCodeAt(i);
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + outSamples, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, targetRate, true);
	view.setUint32(28, targetRate, true);
	view.setUint16(32, 1, true);
	view.setUint16(34, 8, true);
	writeStr(36, "data");
	view.setUint32(40, outSamples, true);
	for (let i = 0; i < outSamples; i += 1) {
		const startIdx = Math.floor(i * ratio);
		const endIdx = Math.min(totalInputSamples, Math.max(startIdx + 1, Math.floor((i + 1) * ratio)));
		let sum = 0;
		for (let j = startIdx; j < endIdx; j += 1) sum += merged[j];
		const avg = sum / Math.max(1, endIdx - startIdx);
		const u8 = Math.round((Math.max(-1, Math.min(1, avg)) + 1) * 127.5);
		buffer[44 + i] = Math.max(0, Math.min(255, u8));
	}
	return {
		dataUrl: `data:audio/wav;base64,${encodeBytesToBase64(buffer)}`,
		durationSec
	};
}
function resolveHeroNotificationTarget(params) {
	const cleanJobId = (params.jobId || "").trim();
	const cleanConvId = (params.conversationId || "").trim();
	if (cleanConvId) return {
		targetTab: "inbox",
		routeQuery: `tab=inbox&conv=${encodeURIComponent(cleanConvId)}`,
		badgeLabel: "Inbox Message"
	};
	if (params.kind === "new_job_match" || params.kind === "direct_job_request" || params.kind === "bid_accepted") return {
		targetTab: "worker",
		routeQuery: cleanJobId ? `tab=worker&jobId=${encodeURIComponent(cleanJobId)}` : "tab=worker",
		badgeLabel: params.kind === "direct_job_request" ? "Direct Job Request" : params.kind === "bid_accepted" ? "Offer Accepted" : "Nearby Job Offer"
	};
	return {
		targetTab: "customer",
		routeQuery: cleanJobId ? `tab=customer&jobId=${encodeURIComponent(cleanJobId)}` : "tab=customer",
		badgeLabel: params.kind === "worker_accepted_task" ? "Worker Accepted" : params.kind === "worker_started_task" ? "Work Started" : "New Worker Bid"
	};
}
function buildHeroJobNotificationItems(params) {
	const maxItems = params.maxItems ?? 6;
	const allJobsMap = /* @__PURE__ */ new Map();
	for (const job of [
		...params.customerJobs || [],
		...params.assignedWorkerJobs || [],
		...params.openJobs || []
	]) if (job?.id && !allJobsMap.has(job.id)) allJobsMap.set(job.id, job);
	const unseenSet = new Set(params.unseenBidKeys || []);
	const items = [];
	const coveredBidJobIds = /* @__PURE__ */ new Set();
	for (const notif of params.workerNotifications) {
		const target = resolveHeroNotificationTarget({
			kind: notif.kind,
			jobId: notif.jobId,
			conversationId: notif.conversationId
		});
		const matchedJob = notif.jobId ? allJobsMap.get(notif.jobId) : void 0;
		if (notif.kind === "worker_offer_received" && notif.jobId) coveredBidJobIds.add(notif.jobId);
		const ts = extractCreatedAtMs(notif.updatedAt) || extractCreatedAtMs(notif.createdAt) || 0;
		const price = matchedJob ? matchedJob.agreedPrice > 0 ? matchedJob.agreedPrice : matchedJob.offeredPrice : 0;
		items.push({
			id: notif.id,
			source: "worker_alert",
			kind: notif.kind,
			title: notif.title,
			body: notif.body,
			jobId: notif.jobId || "",
			conversationId: notif.conversationId || "",
			targetTab: target.targetTab,
			routeQuery: target.routeQuery,
			badgeLabel: target.badgeLabel,
			unread: !notif.read,
			timestampMs: ts,
			jobTitle: matchedJob?.title,
			locationLabel: matchedJob ? `${matchedJob.area}, ${matchedJob.city}` : void 0,
			priceLabel: price > 0 ? formatCurrencyRs(price) : void 0
		});
	}
	const pendingMap = params.pendingOffersByJobId || {};
	for (const [jobId, offers] of Object.entries(pendingMap)) {
		if (!offers || offers.length === 0 || coveredBidJobIds.has(jobId)) continue;
		const job = allJobsMap.get(jobId);
		if (!job || job.status !== "open") continue;
		const sorted = [...offers].sort((a, b) => a.proposedPrice - b.proposedPrice);
		const best = sorted[0];
		const hasUnseen = sorted.some((o) => unseenSet.has(`${jobId}__${o.workerId}__${o.proposedPrice}`));
		const ts = extractCreatedAtMs(best.updatedAt) || extractCreatedAtMs(best.createdAt) || 0;
		const target = resolveHeroNotificationTarget({
			kind: "pending_bid",
			jobId
		});
		items.push({
			id: `bid_summary_${jobId}`,
			source: "pending_bid",
			kind: "pending_bid",
			title: sorted.length === 1 ? `${best.workerName} offered ${formatCurrencyRs(best.proposedPrice)}` : `${sorted.length} worker offers from ${formatCurrencyRs(best.proposedPrice)}`,
			body: `For "${job.title}" in ${job.area}, ${job.city} · ETA ~${best.etaMinutes} min`,
			jobId,
			conversationId: "",
			targetTab: target.targetTab,
			routeQuery: target.routeQuery,
			badgeLabel: sorted.length === 1 ? "Live Bid" : `${sorted.length} Live Bids`,
			unread: hasUnseen,
			timestampMs: ts,
			jobTitle: job.title,
			locationLabel: `${job.area}, ${job.city}`,
			priceLabel: formatCurrencyRs(best.proposedPrice)
		});
	}
	return items.sort((a, b) => {
		if (a.unread !== b.unread) return a.unread ? -1 : 1;
		return b.timestampMs - a.timestampMs;
	}).slice(0, maxItems);
}
var HERO_STATUS_LABELS = {
	open: "Open · Receiving Bids",
	accepted: "Accepted · Assigned",
	in_progress: "In Progress",
	completed: "Completed",
	cancelled: "Cancelled"
};
function resolveNotificationJobDetails(params) {
	const targetJobId = (params.notification?.jobId || "").trim();
	const matchedJob = targetJobId ? params.jobs.find((j) => j.id === targetJobId) || null : params.fallbackJob || null;
	if (!matchedJob) return null;
	const amount = matchedJob.agreedPrice > 0 ? matchedJob.agreedPrice : matchedJob.offeredPrice;
	const counterpartLabel = matchedJob.customerId === params.currentUserId ? matchedJob.assignedWorkerName ? `Worker: ${matchedJob.assignedWorkerName}` : "Awaiting worker selection" : matchedJob.customerName ? `Customer: ${matchedJob.customerName}` : "Customer request";
	return {
		job: matchedJob,
		serviceLabel: getJobServiceDisplayName(matchedJob),
		statusLabel: HERO_STATUS_LABELS[matchedJob.status] || matchedJob.status,
		priceLabel: formatCurrencyRs(amount),
		locationLabel: matchedJob.locationName || `${matchedJob.area}, ${matchedJob.city}`,
		scheduleLabel: formatJobScheduleSummary(matchedJob),
		counterpartLabel,
		checklistLabels: matchedJob.scopeItems || []
	};
}
function sanitizeDraftPhotoList(photos) {
	if (!Array.isArray(photos)) return [];
	return photos.filter((item) => typeof item === "string" && isValidTaskPhotoDataUrl(item)).slice(0, 2);
}
function serializeJobDraftForStorage(draft) {
	const safeDraft = {
		...draft.serviceType && SERVICE_BY_ID[draft.serviceType] ? { serviceType: draft.serviceType } : {},
		customServiceName: sanitizeText(draft.customServiceName || "", 80),
		scopeItems: Array.isArray(draft.scopeItems) ? draft.scopeItems.map((item) => sanitizeText(String(item || ""), 120)).filter(Boolean).slice(0, 10) : [],
		description: sanitizeText(draft.description || "", 600),
		city: sanitizeText(draft.city || "", 60),
		area: sanitizeText(draft.area || "", 100),
		...draft.urgency ? { urgency: draft.urgency } : {},
		scheduledFor: sanitizeText(draft.scheduledFor || "", 120),
		...draft.timeWindow ? { timeWindow: draft.timeWindow } : {},
		...draft.recurrence ? { recurrence: draft.recurrence } : {},
		...typeof draft.offeredPrice === "number" && Number.isFinite(draft.offeredPrice) ? { offeredPrice: Math.max(0, Math.min(1e6, Math.round(draft.offeredPrice))) } : {},
		address: sanitizeText(draft.address || "", 200),
		phone: sanitizeText(draft.phone || "", 30),
		contactNotes: sanitizeText(draft.contactNotes || "", 200),
		siteAccessConfirmed: Boolean(draft.siteAccessConfirmed),
		equipmentReadyConfirmed: Boolean(draft.equipmentReadyConfirmed),
		readinessNote: sanitizeText(draft.readinessNote || "", 200),
		issuePhotoDataUrls: sanitizeDraftPhotoList(draft.issuePhotoDataUrls)
	};
	return JSON.stringify(safeDraft);
}
function parseJobDraftFromStorage(raw) {
	if (!raw || typeof raw !== "string") return null;
	try {
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return null;
		const result = {};
		if (typeof parsed.serviceType === "string" && SERVICE_BY_ID[parsed.serviceType]) result.serviceType = parsed.serviceType;
		if (typeof parsed.customServiceName === "string") result.customServiceName = sanitizeText(parsed.customServiceName, 80);
		if (Array.isArray(parsed.scopeItems)) {
			const items = parsed.scopeItems.map((item) => sanitizeText(String(item || ""), 120)).filter(Boolean).slice(0, 10);
			if (items.length > 0) result.scopeItems = items;
		}
		if (typeof parsed.description === "string") result.description = sanitizeText(parsed.description, 600);
		if (typeof parsed.city === "string" && parsed.city.trim()) result.city = sanitizeText(parsed.city, 60);
		if (typeof parsed.area === "string" && parsed.area.trim()) result.area = sanitizeText(parsed.area, 100);
		if (parsed.urgency === "now" || parsed.urgency === "today" || parsed.urgency === "scheduled") result.urgency = parsed.urgency;
		if (typeof parsed.scheduledFor === "string") result.scheduledFor = sanitizeText(parsed.scheduledFor, 120);
		if (parsed.timeWindow === "morning" || parsed.timeWindow === "afternoon" || parsed.timeWindow === "evening" || parsed.timeWindow === "night") result.timeWindow = parsed.timeWindow;
		if (parsed.recurrence === "once" || parsed.recurrence === "weekly" || parsed.recurrence === "biweekly" || parsed.recurrence === "monthly") result.recurrence = parsed.recurrence;
		if (typeof parsed.offeredPrice === "number" && Number.isFinite(parsed.offeredPrice) && parsed.offeredPrice >= 100) result.offeredPrice = Math.min(1e6, Math.round(parsed.offeredPrice));
		if (typeof parsed.address === "string") result.address = sanitizeText(parsed.address, 200);
		if (typeof parsed.phone === "string") result.phone = sanitizeText(parsed.phone, 30);
		if (typeof parsed.contactNotes === "string") result.contactNotes = sanitizeText(parsed.contactNotes, 200);
		if (typeof parsed.siteAccessConfirmed === "boolean") result.siteAccessConfirmed = parsed.siteAccessConfirmed;
		if (typeof parsed.equipmentReadyConfirmed === "boolean") result.equipmentReadyConfirmed = parsed.equipmentReadyConfirmed;
		if (typeof parsed.readinessNote === "string") result.readinessNote = sanitizeText(parsed.readinessNote, 200);
		const photos = sanitizeDraftPhotoList(parsed.issuePhotoDataUrls);
		if (photos.length > 0) result.issuePhotoDataUrls = photos;
		return result;
	} catch {
		return null;
	}
}
var SAMPLE_PREVIEW_REQUESTS = [
	{
		id: "sample_plumber_gulberg",
		serviceType: "plumber",
		title: "Kitchen Sink Mixer Leak & Drain Unblock",
		scopeItems: ["Leaking tap or mixer repair", "Sink / floor drain unblocking"],
		description: "Hot water copper elbow drips under the kitchen cabinet and floor trap drains slowly after dishwashing.",
		city: "Lahore",
		area: "Gulberg III",
		urgency: "now",
		urgencyLabel: "Right Now · Today",
		offeredPrice: 1400,
		readinessNote: "New brass mixer spindle ready on site; ground-floor kitchen access.",
		photoHintLabel: "Sample issue photo attached (sink elbow)",
		sampleBids: [{
			workerLabel: "Verified Plumber · 1.2 km away",
			rating: 4.9,
			reviewCount: 28,
			pricePkr: 1350,
			etaMinutes: 20,
			note: "Spindle washer & drain snake in kit, can reach in 20 mins."
		}, {
			workerLabel: "Senior Plumber · 2.4 km away",
			rating: 4.7,
			reviewCount: 15,
			pricePkr: 1500,
			etaMinutes: 30,
			note: "Includes Teflon sealing and full water pressure check."
		}]
	},
	{
		id: "sample_electrician_dha",
		serviceType: "electrician",
		title: "Ceiling Fan Regulator & Breaker Trip Check",
		scopeItems: ["Breaker tripping & short-circuit check", "Switchboard / socket replacement"],
		description: "Lounge 16A breaker trips whenever the UPS switches over and two dimmer switches spark lightly.",
		city: "Lahore",
		area: "DHA Phase 5",
		urgency: "today",
		urgencyLabel: "Later Today · Afternoon",
		offeredPrice: 1600,
		readinessNote: "Main DB box accessible in corridor; 2 China-fit sockets purchased.",
		photoHintLabel: "Sample issue photo attached (DB panel)",
		sampleBids: [{
			workerLabel: "Licensed Electrician · 1.8 km away",
			rating: 4.8,
			reviewCount: 34,
			pricePkr: 1600,
			etaMinutes: 25,
			note: "Accepts your Rs. 1,600 offer directly — carrying clamp meter."
		}]
	},
	{
		id: "sample_carpenter_f7",
		serviceType: "carpenter",
		title: "Wardrobe Sliding Hinges & Main Door Lock Fix",
		scopeItems: ["Door lock or handle replacement", "Cabinet hinge & drawer alignment"],
		description: "Two soft-close hinges came loose on walnut wardrobe door and main door cylindrical latch sticks.",
		city: "Islamabad",
		area: "F-7 Markaz",
		urgency: "today",
		urgencyLabel: "Later Today · Morning",
		offeredPrice: 1800,
		readinessNote: "Spare mortise lock box on site; elevator building access clear.",
		photoHintLabel: "Sample issue photo attached (cabinet hinge)",
		sampleBids: [{
			workerLabel: "Master Carpenter · 2.1 km away",
			rating: 4.9,
			reviewCount: 19,
			pricePkr: 1750,
			etaMinutes: 35,
			note: "Carrying cordless drill, wood screws, and planing chisel."
		}]
	},
	{
		id: "sample_ac_clifton",
		serviceType: "ac_repair",
		title: "1.5 Ton Inverter AC Drain Leak & Coil Wash",
		scopeItems: ["Split AC indoor + outdoor pressure wash", "AC water leakage drain clearing"],
		description: "Bedroom inverter split unit drips water down indoor wall and airflow has weakened after dust storm.",
		city: "Karachi",
		area: "Clifton Block 5",
		urgency: "now",
		urgencyLabel: "Right Now · Afternoon",
		offeredPrice: 2400,
		readinessNote: "6ft aluminum ladder & balcony water tap ready for wash bag.",
		photoHintLabel: "Sample issue photo attached (indoor unit)",
		sampleBids: [{
			workerLabel: "HVAC Specialist · 1.5 km away",
			rating: 4.8,
			reviewCount: 41,
			pricePkr: 2400,
			etaMinutes: 30,
			note: "Accepts Rs. 2,400 with waterproof jacket wash & drain flush."
		}]
	}
];
function getSamplePreviewRequests(preferredService) {
	if (!preferredService) return SAMPLE_PREVIEW_REQUESTS;
	return [...SAMPLE_PREVIEW_REQUESTS].sort((a, b) => {
		return (a.serviceType === preferredService ? 0 : 1) - (b.serviceType === preferredService ? 0 : 1);
	});
}
var SITE_THEME_STORAGE_KEY = "kaam_occasion_theme_v1";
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
		nameUr: "سادہ",
		occasionDateEn: "Standard Clean Look",
		occasionDateUr: "معیاری سادہ ڈیزائن",
		taglineEn: "Clean signature #045a3e emerald design with zero seasonal banners.",
		taglineUr: "بغیر کسی تہوار کی سجاوٹ کے صاف اور سادہ ڈیزائن۔",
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
		swatches: [
			"#045a3e",
			"#fafaf9",
			"#0f172a"
		]
	},
	christmas: {
		id: "christmas",
		nameEn: "Christmas",
		nameUr: "کرسمس",
		occasionDateEn: "December 25 · Festive Season",
		occasionDateUr: "۲۵ دسمبر · کرسمس",
		taglineEn: "Warm holly-crimson & evergreen pine accents with winter snowflake warmth.",
		taglineUr: "سرخ اور گہرے سبز رنگوں کے ساتھ کرسمس کی خوشیاں۔",
		visualSummaryEn: "Drifting snowfall, pine wreath & twinkling lights",
		bannerHeadlineEn: "Merry Christmas · Warm wishes from the entire Kaam community",
		bannerHeadlineUr: "کرسمس مبارک · کام کمیونٹی کی جانب سے نیک تمنائیں",
		dashboardHeadingEn: "Christmas Edition · Admin Console",
		dashboardSubtitleEn: "Festive evergreen and holly-crimson workspace across CNIC checks, worker badges, disputes, and support.",
		primaryHex: "#166534",
		secondaryHex: "#b91c1c",
		surfaceHex: "#fcfaf7",
		bannerBgHex: "#7f1d1d",
		motif: "snowflakes",
		swatches: [
			"#166534",
			"#b91c1c",
			"#fcfaf7"
		]
	},
	iqbal_day: {
		id: "iqbal_day",
		nameEn: "Iqbal Day",
		nameUr: "یومِ اقبال",
		occasionDateEn: "November 9 · Allama Muhammad Iqbal",
		occasionDateUr: "۹ نومبر · یومِ ولادتِ علامہ اقبالؒ",
		taglineEn: "Heritage forest emerald and antique Shaheen gold honoring dignity of craft.",
		taglineUr: "شاہینِ اقبالؒ اور محنت کی عظمت کے نام سنہری اور سبز تھیم۔",
		visualSummaryEn: "Soaring Shaheen falcon & rotating Shamsa motif",
		bannerHeadlineEn: "Iqbal Day Tribute · Honoring Khudi, craftsmanship & honest work",
		bannerHeadlineUr: "یومِ اقبالؒ · خودی، محنت اور ہنر کی عظمت کو سلام",
		dashboardHeadingEn: "Iqbal Day Edition · Admin Console",
		dashboardSubtitleEn: "Warm ivory parchment and antique gold styling celebrating Allama Iqbal Day across every dashboard view.",
		primaryHex: "#064e3b",
		secondaryHex: "#b45309",
		surfaceHex: "#fdfaf2",
		bannerBgHex: "#022c22",
		motif: "shaheen",
		swatches: [
			"#064e3b",
			"#b45309",
			"#fdfaf2"
		]
	},
	quaid_day: {
		id: "quaid_day",
		nameEn: "Quaid-e-Azam Day",
		nameUr: "یومِ قائداعظمؒ",
		occasionDateEn: "December 25 · Unity, Faith, Discipline",
		occasionDateUr: "۲۵ دسمبر · اتحاد، تنظیم، یقینِ محکم",
		taglineEn: "Sovereign Pakistan green, crisp white crescent & dignified gold accents.",
		taglineUr: "قائداعظم محمد علی جناحؒ کے یومِ پیدائش پر سبز و سفید قومی رنگ۔",
		visualSummaryEn: "Waving Pakistan flag, crescent star & gold filigree",
		bannerHeadlineEn: "Quaid-e-Azam Day · Unity, Faith & Discipline across Pakistan",
		bannerHeadlineUr: "یومِ قائداعظمؒ · اتحاد، تنظیم اور یقینِ محکم",
		dashboardHeadingEn: "Quaid-e-Azam Day · Admin Console",
		dashboardSubtitleEn: "Sovereign green and gold tribute honoring the Founder of the Nation across all moderation queues.",
		primaryHex: "#01411c",
		secondaryHex: "#a16207",
		surfaceHex: "#f5faf6",
		bannerBgHex: "#01411c",
		motif: "crescent_star",
		swatches: [
			"#01411c",
			"#a16207",
			"#f5faf6"
		]
	},
	basant: {
		id: "basant",
		nameEn: "Basant",
		nameUr: "بسنت بہار",
		occasionDateEn: "Spring Kite Festival",
		occasionDateUr: "جشنِ بہاراں اور پتنگ بازی",
		taglineEn: "Vibrant sunlit marigold yellow & kite-magenta festival energy.",
		taglineUr: "بسنت کی روشن زرد اور شوخ رنگوں سے سجی بہار تھیم۔",
		visualSummaryEn: "Flying Patang kites, fluttering tails & spring bunting",
		bannerHeadlineEn: "Basant Mubarak · Bright spring skies, kites & warm hospitality",
		bannerHeadlineUr: "بسنت مبارک · کھلتے رنگ اور خوشگوار بہار کا جشن",
		dashboardHeadingEn: "Basant Festival · Admin Console",
		dashboardSubtitleEn: "Sunlit marigold and vibrant kite-magenta dashboard celebrating the arrival of spring.",
		primaryHex: "#be185d",
		secondaryHex: "#d97706",
		surfaceHex: "#fffdf0",
		bannerBgHex: "#9d174d",
		motif: "kites",
		swatches: [
			"#be185d",
			"#eab308",
			"#fffdf0"
		]
	},
	eid: {
		id: "eid",
		nameEn: "Eid Mubarak",
		nameUr: "عید مبارک",
		occasionDateEn: "Eid-ul-Fitr & Eid-ul-Adha",
		occasionDateUr: "عید الفطر اور عید الاضحیٰ",
		taglineEn: "Deep jewel emerald & warm crescent gold for joyful Eid gatherings.",
		taglineUr: "عید کی خوشیوں کے لیے زمرد اور سنہری ہلال کی خوبصورت تھیم۔",
		visualSummaryEn: "Swinging Fanoos lanterns & twinkling Eid stars",
		bannerHeadlineEn: "Eid Mubarak · Wishing peace, joy & blessed homes across your neighborhood",
		bannerHeadlineUr: "عید مبارک · آپ کے گھر اور محلے کے لیے خوشیوں بھری عید",
		dashboardHeadingEn: "Eid Mubarak · Admin Console",
		dashboardSubtitleEn: "Jewel emerald and crescent-gold accents illuminating verification and marketplace operations.",
		primaryHex: "#046c4e",
		secondaryHex: "#b45309",
		surfaceHex: "#fcfaf3",
		bannerBgHex: "#064e3b",
		motif: "lantern",
		swatches: [
			"#046c4e",
			"#d97706",
			"#fcfaf3"
		]
	},
	independence_day: {
		id: "independence_day",
		nameEn: "14 August",
		nameUr: "۱۴ اگست یومِ آزادی",
		occasionDateEn: "August 14 · Pakistan Independence Day",
		occasionDateUr: "۱۴ اگست · جشنِ آزادی پاکستان",
		taglineEn: "Flag emerald green & bright white crescent-star patriotic celebration.",
		taglineUr: "جشنِ آزادی پاکستان کے موقع پر سبز ہلالی پرچم کے رنگ۔",
		visualSummaryEn: "Waving Azadi flags, Minar silhouette & rising stars",
		bannerHeadlineEn: "Happy Independence Day · Pakistan Zindabad · 14 August",
		bannerHeadlineUr: "جشنِ آزادی مبارک · پاکستان زندہ باد · ۱۴ اگست",
		dashboardHeadingEn: "14 August Azadi Edition · Admin Console",
		dashboardSubtitleEn: "Patriotic flag green and crisp white crescent highlights across the Kaam operations center.",
		primaryHex: "#01411c",
		secondaryHex: "#15803d",
		surfaceHex: "#f3fbf5",
		bannerBgHex: "#01411c",
		motif: "azadi",
		swatches: [
			"#01411c",
			"#15803d",
			"#ffffff"
		]
	}
};
var OCCASION_THEME_LIST = OCCASION_THEME_IDS.map((id) => OCCASION_THEMES[id]);
function isValidOccasionThemeId(value) {
	return typeof value === "string" && OCCASION_THEME_IDS.includes(value);
}
function normalizeOccasionThemeId(value) {
	return isValidOccasionThemeId(value) ? value : "simple";
}
function sanitizeThemeCustomNote(note) {
	return (note || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 140);
}
function loadCachedOccasionTheme() {
	try {
		const raw = localStorage.getItem(SITE_THEME_STORAGE_KEY);
		if (!raw) return {
			occasionTheme: "simple",
			customNote: ""
		};
		const parsed = JSON.parse(raw);
		return {
			occasionTheme: normalizeOccasionThemeId(parsed?.occasionTheme),
			customNote: typeof parsed?.customNote === "string" ? sanitizeThemeCustomNote(parsed.customNote) : ""
		};
	} catch {
		return {
			occasionTheme: "simple",
			customNote: ""
		};
	}
}
function saveCachedOccasionTheme(occasionTheme, customNote = "") {
	try {
		localStorage.setItem(SITE_THEME_STORAGE_KEY, JSON.stringify({
			occasionTheme: normalizeOccasionThemeId(occasionTheme),
			customNote: sanitizeThemeCustomNote(customNote)
		}));
	} catch {}
}
var LIVE_TOAST_TTL_MS = 14e3;
function enqueueLiveToastItems(existing, incoming, nowMs = Date.now(), maxItems = 4) {
	if (!Array.isArray(incoming) || incoming.length === 0) return existing;
	const incomingIds = new Set(incoming.map((ev) => ev.id));
	const stampedIncoming = incoming.map((ev) => ({
		...ev,
		receivedAtMs: nowMs
	}));
	const remaining = existing.filter((item) => !incomingIds.has(item.id));
	return [...stampedIncoming, ...remaining].slice(0, Math.max(1, maxItems));
}
function dismissLiveToastItem(existing, toastId) {
	return existing.filter((item) => item.id !== toastId);
}
function pruneExpiredLiveToasts(existing, nowMs = Date.now(), ttlMs = LIVE_TOAST_TTL_MS) {
	return existing.filter((item) => nowMs - item.receivedAtMs < ttlMs);
}
function resolveLiveToastPresentation(toast) {
	if (toast.conversationId) return {
		categoryLabel: "New Inbox Message",
		actionLabel: "Open Inbox",
		tone: "teal",
		targetRoute: "/app",
		targetQuery: `tab=inbox&conv=${encodeURIComponent(toast.conversationId)}`
	};
	const jobSuffix = toast.jobId ? `&jobId=${encodeURIComponent(toast.jobId)}` : "";
	if (toast.kind === "worker_accepted_task") return {
		categoryLabel: "Job Accepted",
		actionLabel: "View Job",
		tone: "emerald",
		targetRoute: "/app",
		targetQuery: `tab=customer${jobSuffix}`
	};
	if (toast.kind === "worker_started_task") return {
		categoryLabel: "Work Started",
		actionLabel: "Track Job",
		tone: "teal",
		targetRoute: "/app",
		targetQuery: `tab=customer${jobSuffix}`
	};
	if (toast.kind === "worker_offer_received") return {
		categoryLabel: toast.isCounterBid ? "Counter-Bid Received" : "Worker Offer",
		actionLabel: toast.isCounterBid ? "Review Counter-Bid" : "Review Offer",
		tone: toast.isCounterBid ? "amber" : "teal",
		targetRoute: "/app",
		targetQuery: `tab=customer${jobSuffix}`
	};
	if (toast.kind === "bid_accepted") return {
		categoryLabel: "Offer Accepted",
		actionLabel: "View Assigned Job",
		tone: "emerald",
		targetRoute: "/app",
		targetQuery: `tab=worker${jobSuffix}`
	};
	if (toast.kind === "direct_job_request") return {
		categoryLabel: "Direct Job Request",
		actionLabel: "Open Worker Portal",
		tone: "amber",
		targetRoute: "/app",
		targetQuery: `tab=worker${jobSuffix}`
	};
	return {
		categoryLabel: "Nearby Job Match",
		actionLabel: "Open Worker Portal",
		tone: "teal",
		targetRoute: "/app",
		targetQuery: `tab=worker${jobSuffix}`
	};
}
function computeKaamRewardsProgress(completedJobs) {
	const completed = completedJobs.filter((j) => j.status === "completed");
	const count = completed.length;
	const builderFloorCount = completed.filter((j) => (j.customServiceName || "").toLowerCase().includes("builder") || (j.title || "").toLowerCase().includes("builder") || (j.description || "").toLowerCase().includes("builder")).length;
	const badges = [
		{
			id: "bronze",
			title: "Bronze Starter",
			description: "Completed your first successful service task.",
			requiredCompletedJobs: 1,
			iconName: "Award",
			isUnlocked: count >= 1
		},
		{
			id: "silver",
			title: "Silver Pro",
			description: "Completed 5 successful home maintenance tasks.",
			requiredCompletedJobs: 5,
			iconName: "ShieldCheck",
			isUnlocked: count >= 5
		},
		{
			id: "gold",
			title: "Gold Master",
			description: "Completed 15 trusted community service tasks.",
			requiredCompletedJobs: 15,
			iconName: "Crown",
			isUnlocked: count >= 15
		},
		{
			id: "platinum",
			title: "Platinum Elite",
			description: "Completed 30 elite neighborhood and builder floor tasks.",
			requiredCompletedJobs: 30,
			iconName: "Trophy",
			isUnlocked: count >= 30
		},
		{
			id: "builder_pioneer",
			title: "Builder Floor Pioneer",
			description: "Completed a specialized multi-floor builder project.",
			requiredCompletedJobs: 1,
			iconName: "Building2",
			isUnlocked: builderFloorCount >= 1 || count >= 10
		}
	];
	const locked = badges.filter((b) => !b.isUnlocked);
	const nextMilestone = locked.length > 0 ? locked[0] : null;
	const maxRequired = nextMilestone ? nextMilestone.requiredCompletedJobs : 30;
	return {
		completedJobCount: count,
		builderFloorJobCount: builderFloorCount,
		badges,
		nextMilestone,
		progressPercent: Math.min(100, Math.round(count / maxRequired * 100))
	};
}
var SAFETY_CHECKLIST_SECTIONS = [
	{
		id: "worker",
		label: "Worker Conduct & Courtesy",
		subtitle: "Professional behavior, honest tools, and respectful service on every visit",
		items: [
			{
				id: "w-courtesy",
				role: "worker",
				title: "Greet politely and speak with kind, respectful language",
				guidance: "Introduce yourself clearly at the gate, address family members courteously, and keep a calm, helpful tone throughout the job."
			},
			{
				id: "w-pin",
				role: "worker",
				title: "Match the shared 4-digit Arrival PIN before starting work",
				guidance: "Confirm the 4-digit code shown on both your Worker card and the Client card so everyone knows the right technician arrived."
			},
			{
				id: "w-scope",
				role: "worker",
				title: "Agree on any extra spare-part cost before replacing items",
				guidance: "Do not surprise clients with unapproved charges; explain replacement part prices clearly in chat first."
			},
			{
				id: "w-cleanup",
				role: "worker",
				title: "Clean up dust, wire clippings, or water spills before leaving",
				guidance: "Upload a clear After photo once tested and leave the household area tidy."
			}
		]
	},
	{
		id: "client",
		label: "Client Kindness & Fair Dealings",
		subtitle: "Safe access readiness, respectful hospitality, and timely payment",
		items: [
			{
				id: "c-kindness",
				role: "client",
				title: "Treat skilled workers with dignity and clear instructions",
				guidance: "Speak politely, offer drinking water during long repairs, and give clear feedback about what needs fixing."
			},
			{
				id: "c-access",
				role: "client",
				title: "Keep the work spot, water valve, or breaker panel accessible",
				guidance: "Clear fragile items from the repair area and confirm someone responsible is home during the chosen window."
			},
			{
				id: "c-pay",
				role: "client",
				title: "Pay the full agreed Rupee amount promptly after testing the work",
				guidance: "Test taps, switches, or cooling before marking completed and honor the agreed Rupee offer without unfair deductions."
			},
			{
				id: "c-review",
				role: "client",
				title: "Rate both work quality and worker behavior fairly",
				guidance: "Leave honest stars and comments so courteous, reliable neighborhood workers build trust."
			}
		]
	},
	{
		id: "security",
		label: "Security & Trust Safeguards",
		subtitle: "Protect privacy, confirm identities, and document before/after work",
		items: [
			{
				id: "s-privacy",
				role: "security",
				title: "Only neighborhood area shows publicly before acceptance",
				guidance: "Exact house number and phone number stay private until an offer is accepted and a worker is assigned."
			},
			{
				id: "s-cnic",
				role: "security",
				title: "Check CNIC Verified badge & matching 4-digit Arrival PIN",
				guidance: "Always confirm the worker matches their Kaam profile and 4-digit Arrival PIN before granting home entry."
			},
			{
				id: "s-photos",
				role: "security",
				title: "Capture Before & After photos for transparent completion proof",
				guidance: "Before photos show the starting fault and After photos let both sides run Kaam AI verification."
			},
			{
				id: "s-shield",
				role: "security",
				title: "Use Safety Shield & Dispute Support whenever needed",
				guidance: "Share visit details with a trusted contact via Safety Shield or report misconduct from any hired job card."
			}
		]
	}
];
function normalizePhotoVerificationResult(verdict, summary) {
	const validVerdict = verdict === "looks_completed" || verdict === "doesnt_match" || verdict === "unclear" ? verdict : "unclear";
	return {
		verdict: validVerdict,
		summary: sanitizeText(typeof summary === "string" ? summary : "", 300) || (validVerdict === "looks_completed" ? "After photos appear consistent with completed repair work." : validVerdict === "doesnt_match" ? "After photos do not appear to show the same issue fixed cleanly." : "Photos are unclear; please upload a well-lit close-up of the completed work.")
	};
}
function formatNeighborhoodLabel(job) {
	const area = (job.area || "").trim();
	const city = (job.city || "").trim();
	if (area && city) {
		const areaLower = area.toLowerCase();
		const cityLower = city.toLowerCase();
		if (areaLower.includes(cityLower)) return area;
		return `${area}, ${city}`;
	}
	return (job.locationName || area || city || "Neighborhood area pending").trim();
}
function partitionHiredJobs(customerJobs, assignedWorkerJobs) {
	const openCustomerJobs = customerJobs.filter((j) => j.status === "open");
	const hiredCustomerJobs = customerJobs.filter((j) => j.status !== "open");
	const hiredWorkerJobs = assignedWorkerJobs.filter((j) => j.status !== "open");
	return {
		openCustomerJobs,
		hiredCustomerJobs,
		hiredWorkerJobs,
		activeHiredCount: hiredCustomerJobs.filter((j) => j.status === "accepted" || j.status === "in_progress").length + hiredWorkerJobs.filter((j) => j.status === "accepted" || j.status === "in_progress").length,
		completedHiredCount: hiredCustomerJobs.filter((j) => j.status === "completed").length + hiredWorkerJobs.filter((j) => j.status === "completed").length
	};
}
var VALID_TRADE_ID_SET = /* @__PURE__ */ new Set([
	"plumber",
	"carpenter",
	"cleaner",
	"ironer",
	"electrician",
	"painter",
	"ac_repair",
	"handyman",
	"other"
]);
var SAFE_FIRESTORE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
function prepareWorkerOfferWritePlan(params) {
	if (params.job.status !== "open") return {
		ok: false,
		error: "This task is no longer open for new offers."
	};
	if (!SAFE_FIRESTORE_ID_REGEX.test(params.job.id || "") || !SAFE_FIRESTORE_ID_REGEX.test(params.job.customerId || "") || !SAFE_FIRESTORE_ID_REGEX.test(params.worker.uid || "")) return {
		ok: false,
		error: "Invalid task or worker profile identifier."
	};
	let mode = "create";
	if (params.hasExistingOffer) {
		if (params.existingOfferStatus === "accepted") return {
			ok: false,
			error: "Your offer has already been accepted for this task."
		};
		if (params.existingOfferStatus === "declined") return {
			ok: false,
			error: "Your earlier offer was declined by the customer."
		};
		mode = "update";
	}
	const fallbackPrice = typeof params.job.offeredPrice === "number" && Number.isFinite(params.job.offeredPrice) ? params.job.offeredPrice : 500;
	const rawPrice = Number.isFinite(params.proposedPrice) ? params.proposedPrice : fallbackPrice;
	const price = Math.min(1e6, Math.max(100, Math.round(rawPrice)));
	const rawEta = Number.isFinite(params.etaMinutes) ? params.etaMinutes : 30;
	const eta = Math.min(1440, Math.max(5, Math.round(rawEta)));
	const note = sanitizeText(params.note || "", 250);
	const safeExpiry = typeof params.expiresAtMs === "number" && Number.isFinite(params.expiresAtMs) && params.expiresAtMs > 0 ? Math.min(9999999999999, Math.round(params.expiresAtMs)) : void 0;
	const workerName = sanitizeText(params.worker.displayName || "", 80) || "Skilled Worker";
	const workerTrade = VALID_TRADE_ID_SET.has(params.worker.primaryTrade) ? params.worker.primaryTrade : "other";
	const updateFields = {
		proposedPrice: price,
		etaMinutes: eta,
		note,
		status: "pending",
		...safeExpiry !== void 0 ? { expiresAtMs: safeExpiry } : {}
	};
	const createFields = {
		workerId: params.worker.uid,
		workerName,
		workerTrade,
		jobId: params.job.id,
		customerId: params.job.customerId,
		...updateFields
	};
	return {
		ok: true,
		mode,
		updateFields,
		createFields
	};
}
export { computeWorkerStats as $, DEFAULT_OG_IMAGE_ALT as $n, isVerifiedStaffMember as $t, buildStructuredJobTitle as A, upsertSavedPlace as An, getCancellationReasonLabel as At, computeAdminQueueMetrics as B, validateReferralClaimInput as Bn, getRatedJobsByCustomerForWorker as Bt, buildConversationId as C, saveMarketplaceSearchHistory as Cn, formatWorkerAverageRating as Ct, buildLiveVisitShareSummary as D, toggleAccordionItemId as Dn, generateSimulatedGpsWaypoints as Dt, buildJobReceiptHtml as E, sortJobOffers as En, generateSampleVoiceNoteDataUrl as Et, canAcceptOffer as F, validateCnicModerationDecision as Fn, getJobCompletionTimestampMs as Ft, computeOfferExpiryTimestamp as G, validateWorkerBadgeModeration as Gn, getWorkerRecentReviews as Gt, computeFairPriceHint as H, validateReviewInput as Hn, getStarFillRatios as Ht, canChatOnAcceptedJob as I, validateContactMessageInput as In, getJobReadinessInfo as It, computeRatingDistribution as J, OTHER_PRESET_SERVICES as Jn, isTaskActive as Jt, computeOfferRemainingSeconds as K, validateWorkerCredentialUpload as Kn, getWorkerVerificationBadgeInfo as Kt, canRateCompletedJob as L, validateDisputeSubmission as Ln, getJobServiceDisplayName as Lt, buildWorkerQuickBidPresets as M, validateArrivalPinEntry as Mn, getConversationJobPartnersForWorker as Mt, calculateDistanceKm as N, validateArrivalUpdateInput as Nn, getEffectiveVerificationStatus as Nt, buildMonthlyEarningsReport as O, toggleFavoriteWorkerId as On, getAreasForCity as Ot, canAcceptInboxCustomOffer as P, validateCancellationReason as Pn, getFaqCategoryCounts as Pt, computeWorkerEarningsSummary as Q, NEIGHBORHOOD_ANCHORS as Qn, isValidVoiceDataUrl as Qt, canViewPrivateWorkerEarnings as R, validateJobDraft as Rn, getMatchingJobsForConversation as Rt, areAllFaqItemsExpanded as S, saveCachedOccasionTheme as Sn, formatReviewDateLabel as St, buildHeroJobNotificationItems as T, serializeJobDraftForStorage as Tn, generateReferralCode as Tt, computeKaamRewardsProgress as U, validateSavedPlaceInput as Un, getStatusStepIndex as Ut, computeCustomerHistorySummary as V, validateRepairPhotoMessageInput as Vn, getSamplePreviewRequests as Vt, computeNearbyMapPins as W, validateTrustedContactInput as Wn, getUnratedCompletedJobsForWorker as Wt, computeWeeklyWorkerEarnings as X, SERVICE_BY_ID as Xn, isValidOccasionThemeId as Xt, computeWeeklyPerformanceSeries as Y, POPULAR_CITIES as Yn, isValidCnicImageDataUrl as Yt, computeWorkerCompletionSummary as Z, SERVICE_CATALOG as Zn, isValidTaskPhotoDataUrl as Zt, WORKER_CREDENTIAL_TYPE_LABELS as _, resolveMarketplaceQuickQuery as _n, formatCurrencyRs as _t, CUSTOMER_CANCELLATION_REASONS as a, normalizePhotoVerificationResult as an, extractNeighborhoodLabelFromGeocode as at, adjustOfferPrice as b, sanitizeText as bn, formatNeighborhoodLabel as bt, JOB_RECURRENCE_LABELS as c, partitionHiredJobs as cn, filterContactMessagesForAdmin as ct, OCCASION_THEME_LIST as d, pruneExpiredLiveToasts as dn, filterOpenJobsForWorker as dt, isWorkerVerifiedBadge as en, DEFAULT_OG_IMAGE_PATH as er, detectNewCustomerPushEvents as et, PAYMENT_METHOD_LABELS as f, removeMarketplaceSearchHistoryItem as fn, filterRegistrationsForAdmin as ft, WORKER_CANCELLATION_REASONS as g, resolveLocationCoordinates as gn, formatCountdownMmSs as gt, SAFETY_CHECKLIST_SECTIONS as h, resolveLiveToastPresentation as hn, formatCompactRupeeTick as ht, CONTACT_CATEGORY_LABELS as i, normalizeOccasionThemeId as in, getPageSeo as ir, enqueueLiveToastItems as it, buildTaskSubmissionConfirmation as j, upsertTrustedContact as jn, getCityOptionsWithSummary as jt, buildPeriodEarningsReport as k, upsertMarketplaceSearchHistory as kn, getAvailableEarningsMonths as kt, JOB_TIME_WINDOW_LABELS as l, partitionUserTasks as ln, filterDisputesForAdmin as lt, REPAIR_PHOTO_TAG_LABELS as m, removeTrustedContact as mn, formatChatTimestamp as mt, BOOST_PRICE_INCREMENTS as n, loadMarketplaceSearchHistory as nn, buildOrganizationJsonLd as nr, dismissLiveToastItem as nt, DISPUTE_CATEGORY_LABELS as o, normalizeReferralCode as on, fallbackResolveAreaQuery as ot, QUICK_ARRIVAL_PRESETS as p, removeSavedPlace as pn, filterTasksByKeyword as pt, computePendingBidNotifications as q, CORE_SERVICES as qn, interpolateTrackedWorkerPosition as qt, BOOTSTRAPPED_ADMIN_EMAIL as r, mergeCustomLocationAnchor as rn, getBreadcrumbsForRoute as rr, encodePcmFloat32ToWavDataUrl as rt, EMERGENCY_HELPLINES as s, parseJobDraftFromStorage as sn, filterAndRankWorkers as st, ARRIVAL_STATUS_LABELS as t, loadCachedOccasionTheme as tn, buildBreadcrumbListJsonLd as tr, detectNewWorkerPushEvents as tt, OCCASION_THEMES as u, prepareWorkerOfferWritePlan as un, filterMarketplaceWorkers as ut, WORKER_OFFER_VALIDITY_MINUTES as v, resolveNotificationJobDetails as vn, formatJobScheduleSummary as vt, buildFaqPageJsonLd as w, searchAndFilterFaqItems as wn, generateArrivalPin as wt, applyRouteSeo as x, sanitizeThemeCustomNote as xn, formatPeriodEarningsCsv as xt, WORKER_QUICK_ETA_OPTIONS as y, resolveSimulatedWorkerOrigin as yn, formatMonthlyEarningsCsv as yt, compareOfferToTarget as z, validateMandatoryAccountFields as zn, getQuickReplyChatChips as zt };
