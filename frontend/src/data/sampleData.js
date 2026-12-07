export const DEMO_BUSINESS_PROFILE = {
  business_name: "Chai & Crumb Café",
  business_type: "Café & Bakery",
  location: "Indiranagar, Bengaluru",
  products_summary: "Masala Chai, Artisanal Croissants, Filter Coffee, Berry Muffins",
  target_audience: "College students, remote workers, weekend neighborhood families",
  monthly_budget: "₹3,000 - ₹8,000",
  brand_tone: "Friendly",
  completed: true,
};

export const DEMO_PRODUCTS = [
  {
    id: "prod-1",
    name: "Cardamom Masala Chai & Bun Maska",
    price: 149,
    category: "Best Seller",
    description: "Freshly brewed Assam tea infused with crushed cardamom, served warm with whipped butter bun.",
  },
  {
    id: "prod-2",
    name: "Belgian Chocolate Croissant",
    price: 185,
    category: "Bakery",
    description: "Flaky 24-layer French butter pastry baked every morning at 7 AM with rich dark chocolate.",
  },
  {
    id: "prod-3",
    name: "Iced Hazelnut Filter Brew",
    price: 199,
    category: "Cold Drinks",
    description: "South Indian estate roast chilled over ice with roasted hazelnut syrup and oat or dairy milk.",
  },
  {
    id: "prod-4",
    name: "Weekend Family Pastry Box (6 pcs)",
    price: 799,
    category: "Combos",
    description: "Assorted muffins, brownies, and butter croissants packed in a gift-ready box.",
  },
];

export const ANALYTICS_DATA_BY_RANGE = {
  "7d": {
    kpis: {
      reach: 8420,
      engagement: 4.3,
      clicks: 312,
      conversions: 28,
      roi: 3.4,
      adSpend: 1800,
      revenue: 7920,
    },
    trend: [
      { day: "Mon", reach: 920, engagement: 38, clicks: 31 },
      { day: "Tue", reach: 1050, engagement: 44, clicks: 38 },
      { day: "Wed", reach: 980, engagement: 41, clicks: 34 },
      { day: "Thu", reach: 1180, engagement: 52, clicks: 45 },
      { day: "Fri", reach: 1420, engagement: 64, clicks: 56 },
      { day: "Sat", reach: 1610, engagement: 74, clicks: 62 },
      { day: "Sun", reach: 1260, engagement: 55, clicks: 46 },
    ],
    channels: [
      { channel: "Instagram", clicks: 158, conversions: 14 },
      { channel: "WhatsApp", clicks: 94, conversions: 10 },
      { channel: "Facebook", clicks: 42, conversions: 3 },
      { channel: "Google Maps", clicks: 18, conversions: 1 },
    ],
    trafficSplit: [
      { name: "Instagram Reels", value: 46, color: "#14b8a6" },
      { name: "WhatsApp Status/VIP", value: 31, color: "#10b981" },
      { name: "Facebook Local", value: 14, color: "#8b5cf6" },
      { name: "Google Search", value: 9, color: "#38bdf8" },
    ],
  },
  "30d": {
    kpis: {
      reach: 32600,
      engagement: 3.9,
      clicks: 1180,
      conversions: 96,
      roi: 3.1,
      adSpend: 6500,
      revenue: 26650,
    },
    trend: [
      { day: "Week 1", reach: 6400, engagement: 245, clicks: 220 },
      { day: "Week 2", reach: 7850, engagement: 305, clicks: 275 },
      { day: "Week 3", reach: 8700, engagement: 340, clicks: 320 },
      { day: "Week 4", reach: 9650, engagement: 385, clicks: 365 },
    ],
    channels: [
      { channel: "Instagram", clicks: 590, conversions: 47 },
      { channel: "WhatsApp", clicks: 340, conversions: 33 },
      { channel: "Facebook", clicks: 165, conversions: 11 },
      { channel: "Google Maps", clicks: 85, conversions: 5 },
    ],
    trafficSplit: [
      { name: "Instagram Reels", value: 48, color: "#14b8a6" },
      { name: "WhatsApp Status/VIP", value: 29, color: "#10b981" },
      { name: "Facebook Local", value: 15, color: "#8b5cf6" },
      { name: "Google Search", value: 8, color: "#38bdf8" },
    ],
  },
  "90d": {
    kpis: {
      reach: 94800,
      engagement: 4.1,
      clicks: 3420,
      conversions: 284,
      roi: 3.6,
      adSpend: 18000,
      revenue: 82800,
    },
    trend: [
      { day: "Month 1", reach: 26500, engagement: 980, clicks: 890 },
      { day: "Month 2", reach: 31900, engagement: 1240, clicks: 1150 },
      { day: "Month 3", reach: 36400, engagement: 1510, clicks: 1380 },
    ],
    channels: [
      { channel: "Instagram", clicks: 1710, conversions: 138 },
      { channel: "WhatsApp", clicks: 1020, conversions: 98 },
      { channel: "Facebook", clicks: 450, conversions: 31 },
      { channel: "Google Maps", clicks: 240, conversions: 17 },
    ],
    trafficSplit: [
      { name: "Instagram Reels", value: 50, color: "#14b8a6" },
      { name: "WhatsApp Status/VIP", value: 30, color: "#10b981" },
      { name: "Facebook Local", value: 12, color: "#8b5cf6" },
      { name: "Google Search", value: 8, color: "#38bdf8" },
    ],
  },
};

export const LANDING_FEATURES = [
  {
    title: "Guided Business Setup",
    desc: "Answer 4 simple questions about your shop and audience. Zero marketing jargon required.",
    badge: "Step 1",
  },
  {
    title: "1-Click AI Post Writer",
    desc: "Instant captions, hashtags, and WhatsApp promos tailored to Instagram, Facebook & WhatsApp.",
    badge: "Content",
  },
  {
    title: "Smart Campaign Calendar",
    desc: "Get a ready-to-run 14-day local campaign plan with budgets, channels, and daily checklists.",
    badge: "Planner",
  },
  {
    title: "Customer Group Finder",
    desc: "Discover who actually buys from you (students, families, office workers) and when to reach them.",
    badge: "Segments",
  },
  {
    title: "Profit-Safe Offer Ideas",
    desc: "BOGO, combos, festival packs, and loyalty ideas that lift sales without killing your margins.",
    badge: "Offers",
  },
  {
    title: "Plain-English Analytics",
    desc: "See reach, clicks, orders, and ROI in crystal-clear charts anyone can understand in 10 seconds.",
    badge: "Insights",
  },
  {
    title: "AI Marketing Doctor",
    desc: "Signature health checkup (0–100 score) that diagnoses what's slowing sales and gives exact fixes.",
    badge: "Signature",
  },
];

export const PRICING_PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "Perfect for trying out AI captions and setting up your shop profile.",
    features: [
      "Business profile & 5 products",
      "10 AI captions/month",
      "Basic analytics view",
      "1 Marketing Doctor checkup",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Starter",
    price: "₹299",
    period: "/month",
    desc: "Built for neighborhood cafés, boutiques, salons, and home businesses.",
    features: [
      "Unlimited products & saved posts",
      "100 AI captions + WhatsApp promos",
      "14-day Campaign Planner",
      "Customer Segmentation & Offers",
      "Weekly AI Marketing Doctor",
    ],
    cta: "Choose Starter",
    popular: true,
  },
  {
    name: "Pro",
    price: "₹699",
    period: "/month",
    desc: "For growing restaurants, multi-product stores, and ambitious brands.",
    features: [
      "Unlimited AI content & campaigns",
      "Festival & seasonal campaign packs",
      "Unlimited AI Marketing Doctor audits",
      "Priority Gemini AI speed",
      "Team & multi-branch ready",
    ],
    cta: "Go Pro",
    popular: false,
  },
];

export const COMPETITOR_ROWS = [
  {
    feature: "Monthly Cost",
    marketmate: "₹0 – ₹699/mo",
    agencies: "₹15,000 – ₹45,000/mo",
    canva: "₹500/mo (Design only)",
    buffer: "₹1,200+/mo (Scheduling only)",
  },
  {
    feature: "Built for Non-Technical Owners",
    marketmate: true,
    agencies: false,
    canva: "Partial",
    buffer: false,
  },
  {
    feature: "Writes Local Captions & WhatsApp Promos",
    marketmate: true,
    agencies: true,
    canva: "Basic",
    buffer: "Basic",
  },
  {
    feature: "Recommends Combos, BOGO & Festival Offers",
    marketmate: true,
    agencies: true,
    canva: false,
    buffer: false,
  },
  {
    feature: "AI Marketing Doctor (Score + Fixes)",
    marketmate: true,
    agencies: "Manual reports",
    canva: false,
    buffer: false,
  },
  {
    feature: "Time to Launch a Campaign",
    marketmate: "Under 3 minutes",
    agencies: "1–2 weeks",
    canva: "1–2 hours",
    buffer: "45 minutes",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Do I need any marketing or technical experience to use MarketMate AI?",
    a: "Not at all! MarketMate AI is built specifically for shopkeepers, café owners, boutique founders, and home chefs. Every button uses plain everyday language with helpful tips along the way.",
  },
  {
    q: "How does the 'Try demo account' work?",
    a: "Click 'Try demo account' on the login screen to jump straight into a pre-loaded café ('Chai & Crumb Café') with real products, charts, campaigns, and AI tools—no sign-up needed.",
  },
  {
    q: "What makes the AI Marketing Doctor special?",
    a: "Instead of throwing confusing graphs at you, the AI Marketing Doctor reads your reach, clicks, and ad spend, gives you a simple 0–100 Health Score, and lists 3 exact steps to boost sales this week.",
  },
  {
    q: "Can I use it for WhatsApp marketing too?",
    a: "Yes! Our AI Content Generator creates ready-to-forward WhatsApp broadcast messages alongside Instagram and Facebook captions.",
  },
  {
    q: "What happens if the AI service is busy or offline?",
    a: "MarketMate AI includes smart business-aware fallback intelligence so your workflow never breaks during busy hours or live demos.",
  },
];
