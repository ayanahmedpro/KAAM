import type { OtherPresetService, ServiceDefinition, ServiceTradeId } from '../types/kaam';

export const CORE_SERVICES: ServiceDefinition[] = [
  {
    id: 'plumber',
    nameEn: 'Plumber',
    nameUr: 'پلمبر',
    tagline: 'Fix leaking taps, blocked sinks, water motors, pipes & bathroom fittings',
    taglineUr: 'لیک نلکے، بند سنک، واٹر موٹر، پائپ اور باتھ روم فٹنگ کی مرمت',
    typicalRangeLabel: 'Rs. 800 – 3,500',
    suggestedStartPrice: 1200,
    imageUrl: '/src/assets/images/service_plumbing_craft_1795509895343.webp',
    quickTasks: [
      'Leaking tap or mixer repair',
      'Sink / floor drain unblocking',
      'Water motor or tank valve check',
      'Toilet flush / cistern repair',
      'New pipe joint or fitting install',
    ],
  },
  {
    id: 'carpenter',
    nameEn: 'Carpenter',
    nameUr: 'بڑھئی',
    tagline: 'Repair door locks, cabinet hinges, wardrobes, shelves & wooden furniture',
    taglineUr: 'دروازے کے تالے، الماری کے قبضے، شیلف اور لکڑی کے فرنیچر کا کام',
    typicalRangeLabel: 'Rs. 1,000 – 4,500',
    suggestedStartPrice: 1500,
    imageUrl: '/src/assets/images/service_carpentry_craft_1795509896355.webp',
    quickTasks: [
      'Door lock or handle replacement',
      'Cabinet hinge & drawer alignment',
      'Bed frame / chair joint tightening',
      'Wall shelf or curtain rod mounting',
      'Custom wood trim or door planing',
    ],
  },
  {
    id: 'cleaner',
    nameEn: 'House Cleaning',
    nameUr: 'گھر کی صفائی',
    tagline: 'Deep-clean bedrooms, kitchens, washrooms, windows, carpets & sofas',
    taglineUr: 'کمروں، کچن، باتھ روم، کھڑکیوں، صوفوں اور قالین کی مکمل صفائی',
    typicalRangeLabel: 'Rs. 1,200 – 5,000',
    suggestedStartPrice: 1800,
    imageUrl: '/src/assets/images/service_home_cleaning_1795509896433.webp',
    quickTasks: [
      'Full living & bedroom sweeping + mopping',
      'Kitchen counter, stove & tile degreasing',
      'Bathroom & washroom deep scrub',
      'Window glass & grill dusting',
      'Sofa / carpet vacuuming',
    ],
  },
  {
    id: 'ironer',
    nameEn: 'Ironman & Pressing',
    nameUr: 'استری والا',
    tagline: 'Get shirts, suits, shalwar kameez & curtains neatly steam-pressed at home',
    taglineUr: 'گھر بیٹھے قمیض شلوار، سوٹ اور پردوں کی معیاری استری اور تہہ بندی',
    typicalRangeLabel: 'Rs. 500 – 2,000',
    suggestedStartPrice: 700,
    quickTasks: [
      'Up to 15 everyday shirts & trousers',
      'Shalwar kameez & delicate cotton press',
      'Formal suits / abaya steam press',
      'Bedsheets, pillowcases & curtains',
      'Same-day urgent bundle press',
    ],
  },
  {
    id: 'electrician',
    nameEn: 'Electrician',
    nameUr: 'الیکٹریشن',
    tagline: 'Install fans, repair switchboards, fix breaker trips & inspect UPS wiring',
    taglineUr: 'پنکھے، سوئچ بورڈ، بریکر ٹرپنگ، یو پی ایس وائرنگ اور لائٹس کی تنصیب',
    typicalRangeLabel: 'Rs. 800 – 3,500',
    suggestedStartPrice: 1200,
    quickTasks: [
      'Ceiling fan or exhaust installation',
      'Switchboard / socket replacement',
      'Breaker tripping & short-circuit check',
      'UPS / inverter wiring inspection',
      'LED lights & chandelier mounting',
    ],
  },
  {
    id: 'ac_repair',
    nameEn: 'AC & Appliance',
    nameUr: 'اے سی مرمت',
    tagline: 'Service split ACs, refill cooling gas, fix leaks, fridges & washing machines',
    taglineUr: 'اسپلٹ اے سی سروس، گیس چیک، پانی کی لیکج، فریج اور واشنگ مشین کی مرمت',
    typicalRangeLabel: 'Rs. 1,500 – 5,500',
    suggestedStartPrice: 2000,
    quickTasks: [
      'Split AC indoor + outdoor pressure wash',
      'AC cooling & gas pressure check',
      'AC water leakage drain clearing',
      'Washing machine spin / drain check',
      'Refrigerator thermostat / cooling check',
    ],
  },
];

export const OTHER_SERVICE_DEF: ServiceDefinition = {
  id: 'other',
  nameEn: 'Other Service',
  nameUr: 'دیگر خدمات',
  tagline: 'Painter, mason, welder, gardener, movers, pest control or your custom service',
  taglineUr: 'پینٹر، مستری، ویلڈر، مالی، شفٹنگ، پیسٹ کنٹرول یا کوئی بھی کسٹم سروس',
  typicalRangeLabel: 'Rs. 800 – 6,000',
  suggestedStartPrice: 1200,
  quickTasks: [
    'On-site inspection & repair work',
    'Material / fixture installation',
    'Full maintenance & cleanup',
    'Urgent single-visit fix',
  ],
};

export const OTHER_PRESET_SERVICES: OtherPresetService[] = [
  {
    name: 'Painter',
    nameUr: 'پینٹر',
    suggestedStartPrice: 2500,
    quickTasks: [
      'Single wall or damp patch touch-up',
      'Full bedroom or lounge repaint',
      'Wooden door or gate enamel coat',
      'Wall putty & crack filling',
    ],
  },
  {
    name: 'Mason & Tile Fixer',
    nameUr: 'مستری / ٹائل',
    suggestedStartPrice: 2000,
    quickTasks: [
      'Loose floor or wall tile replacement',
      'Cement plaster / wall crack repair',
      'Washroom grouting & waterproofing',
      'Marble or skirting repair',
    ],
  },
  {
    name: 'Welder & Ironwork',
    nameUr: 'ویلڈر',
    suggestedStartPrice: 1500,
    quickTasks: [
      'Main gate hinge or latch welding',
      'Window safety grill repair',
      'Stair railing / frame reinforcement',
      'Metal door lock welding',
    ],
  },
  {
    name: 'Gardener & Lawn Care',
    nameUr: 'مالی',
    suggestedStartPrice: 1200,
    quickTasks: [
      'Lawn mowing & edging',
      'Hedge trimming & pruning',
      'Seasonal planting & soil work',
      'Garden cleanup & leaf clearing',
    ],
  },
  {
    name: 'Movers & Shifting',
    nameUr: 'سامان منتقلی',
    suggestedStartPrice: 3000,
    quickTasks: [
      'Heavy furniture room-to-room shift',
      'Appliance loading & unloading',
      'Box packing & wrapping help',
      'Single-pickup house shifting',
    ],
  },
  {
    name: 'Solar & UPS Technician',
    nameUr: 'سولر ٹیکنیشن',
    suggestedStartPrice: 1800,
    quickTasks: [
      'Solar panel cleaning & wiring check',
      'Inverter / battery terminal service',
      'Backup load troubleshooting',
      'Breaker & earthing check',
    ],
  },
  {
    name: 'Pest Control',
    nameUr: 'جراثیم کشی',
    suggestedStartPrice: 2200,
    quickTasks: [
      'Kitchen cockroach gel & spray treatment',
      'Termite inspection & barrier spray',
      'Full home mosquito & insect fogging',
      'Bedbug room treatment',
    ],
  },
  {
    name: 'General Handyman & Drilling',
    nameUr: 'عام مرمت',
    suggestedStartPrice: 1000,
    quickTasks: [
      'TV wall bracket or mirror mounting',
      'Doorbell, hook & curtain drilling',
      'Flat-pack furniture assembly',
      'Multiple small household fixes',
    ],
  },
];

// Legacy trade definitions preserved for existing Firestore worker/job/review compatibility
const LEGACY_EXTRA_SERVICES: ServiceDefinition[] = [
  {
    id: 'painter',
    nameEn: 'Painter',
    nameUr: 'پینٹر',
    tagline: 'Wall touch-ups, dampness priming, doors & full room coats',
    typicalRangeLabel: 'Rs. 1,500 – 8,000',
    suggestedStartPrice: 2500,
    quickTasks: [
      'Single wall / damp patch touch-up',
      'Full bedroom or lounge repaint',
      'Wooden door or gate enamel coat',
      'Wall putty & crack filling',
      'Ceiling whitewash / weather shield',
    ],
  },
  {
    id: 'handyman',
    nameEn: 'General Handyman',
    nameUr: 'عام مرمت',
    tagline: 'Drilling, TV mounting, minor fixes & multi-task home jobs',
    typicalRangeLabel: 'Rs. 700 – 2,500',
    suggestedStartPrice: 1000,
    quickTasks: [
      'TV wall bracket or mirror mounting',
      'Doorbell, hook & hardware drilling',
      'Flat-pack furniture assembly',
      'Window mesh / weatherstrip repair',
      'Multiple small household fixes',
    ],
  },
];

// Primary selectable options: 6 core services + Other
export const SERVICE_CATALOG: ServiceDefinition[] = [...CORE_SERVICES, OTHER_SERVICE_DEF];

export const ALL_KNOWN_SERVICES: ServiceDefinition[] = [
  ...CORE_SERVICES,
  ...LEGACY_EXTRA_SERVICES,
  OTHER_SERVICE_DEF,
];

export const SERVICE_BY_ID: Record<ServiceTradeId, ServiceDefinition> = ALL_KNOWN_SERVICES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ServiceTradeId, ServiceDefinition>
);

export const POPULAR_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
];
