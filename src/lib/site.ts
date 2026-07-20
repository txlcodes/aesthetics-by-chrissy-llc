export const site = {
  name: "Aesthetics By Chrissy LLC",
  shortName: "Aesthetics By Chrissy",
  phone: "(716) 239-0586",
  phoneHref: "tel:+17162390586",
  email: "info@aestheticsbychrissy.com", // placeholder — confirm with client
  address: "Syracuse, NY — by appointment",
  mapsHref: "https://maps.google.com/?q=Syracuse,+NY",
  hours: "By appointment — call or text to book",
  tagline: "Custom facials & seasonal specials in Syracuse, NY.",
  serving: "Facials & esthetics for Syracuse & Central New York",
  city: "Syracuse",
  region: "Central New York", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Custom Facials · Syracuse, NY", // only shown in wordmark mode
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Syracuse's custom facial studio — 60-minute serenity facials & seasonal specials",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Aesthetics By Chrissy LLC offers custom facials, seasonal specials and one-on-one skincare consultations in Syracuse, NY — every treatment tailored to your skin, from our signature 60-minute serenity facial to targeted care for acne, aging and sensitivity.",
  footerVisitLine: "By appointment · text or call to book",
  footerAreaSuffix: "and surrounding Central New York communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for glowing skin?",
  ctaHeadingAccent: "Let's book your facial.",
  ctaSub:
    "Call or text to find a time that works — we'll talk through your skin and pick the treatment that fits, from a 60-minute serenity facial to a seasonal special.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "droplets" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hi there! 👋 Welcome to Aesthetics By Chrissy. What can we help you with?",
    quick: [
      { key: "stock", label: "💆 Book a facial" },
      { key: "account", label: "🧴 Ask about a treatment" },
      { key: "order", label: "🌿 Seasonal specials" },
      { key: "visit", label: "📍 Location & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      stock: "Book a facial",
      account: "Ask about a treatment",
      order: "Seasonal specials",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's going on with your skin, or which treatment are you interested in?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Aesthetics By Chrissy LLC | Facials Syracuse NY",
      description:
        "Aesthetics By Chrissy LLC is a Syracuse, NY esthetician offering custom facials, seasonal specials and skincare consultations. Signature 60-minute serenity facial. Call (716) 239-0586.",
      keywords: [
        "facials Syracuse NY",
        "esthetician Syracuse",
        "custom facial Syracuse NY",
        "seasonal facial specials Syracuse",
        "skincare consultation Syracuse",
        "60 minute facial Syracuse",
        "esthetics Central New York",
        "facial treatments near me Syracuse",
      ],
    },
    services: {
      title: "Services | Aesthetics By Chrissy LLC — Facials in Syracuse, NY",
      description:
        "60-minute serenity facials, custom facial treatments, seasonal specials and skincare consultations — Aesthetics By Chrissy LLC, Syracuse, NY. Call (716) 239-0586.",
    },
    contact: {
      title: "Contact | Aesthetics By Chrissy LLC — Syracuse, NY",
      description:
        "Call or text (716) 239-0586 to book a facial with Aesthetics By Chrissy LLC in Syracuse, NY. By-appointment esthetics for Central New York.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Syracuse,+NY", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "60-Minute Serenity Facial",
  "Custom Facial Treatment",
  "Seasonal Special",
  "Skincare Consultation",
  "Gift Certificate",
  "Something Else",
];
export const contactFormButtonLabel = "Request a Booking";

// Red icon strip directly under the hero
export const serviceStrip = [
  { label: "60-Minute Serenity Facials", icon: "showerhead" },
  { label: "Hydrating Treatments", icon: "droplets" },
  { label: "Skincare Consultations", icon: "gauge" },
  { label: "Personalized Care", icon: "handshake" },
];

// "Tired of…" pain points
export const painPoints = [
  "Generic facials that feel the same for every skin type",
  "Estheticians who rush through the appointment",
  "Products that don't match your actual skin concerns",
  "No follow-up on what to do between visits",
  "Booking somewhere and never seeing the same person twice",
  "Feeling like just another slot on the schedule",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "droplets",
    title: "Custom Facials, Tailored To You",
    desc: "Every treatment is built around your skin that day — not a one-size-fits-all routine pulled off a menu.",
  },
  {
    icon: "handshake",
    title: "Personal, One-on-One Care",
    desc: "You work with Chrissy directly, appointment after appointment — real continuity, not a rotating cast of estheticians.",
  },
  {
    icon: "store",
    title: "Locally Owned In Syracuse",
    desc: "A local esthetics studio, not a franchise chain — straightforward care and honest recommendations, every visit.",
  },
  {
    icon: "snowflake",
    title: "Seasonal Specials All Year",
    desc: "Rotating seasonal facials and treatment add-ons throughout the year, so there's always something new to try.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A skin check-in before every facial",
  "Treatments customized to your skin that day",
  "Professional-grade products, no upselling pressure",
  "Take-home tips for your skincare routine",
  "A relaxing, unhurried appointment, every time",
];

// Honest trust strip
export const trustBadges = [
  "Licensed Esthetician",
  "Custom Treatments",
  "Personalized Care",
  "Seasonal Specials",
  "Locally Owned",
  "By Appointment",
];

// What We Do (image cards) — the 4 core services
export const services = [
  {
    title: "60-Minute Serenity Facial",
    desc: "Our signature facial — a deep cleanse, gentle exfoliation, custom mask and relaxing facial massage designed to leave your skin refreshed and glowing.",
    img: "/images/facial-treatment.jpg",
  },
  {
    title: "Custom Facial Treatments",
    desc: "Facials built around your specific skin concerns — acne, aging, sensitivity or dehydration — using professional-grade products matched to you.",
    img: "/images/spa-candles-1.jpg",
  },
  {
    title: "Seasonal Specials",
    desc: "Rotating seasonal facials and treatment add-ons throughout the year, featuring seasonal ingredients and limited-time enhancements.",
    img: "/images/spa-candles-2.jpg",
  },
  {
    title: "Skincare Consultations",
    desc: "A one-on-one skin assessment with honest, no-pressure recommendations for building (or fixing) your at-home skincare routine.",
    img: "/images/salon-interior.jpg",
  },
];

export const reasons = [
  {
    title: "Skin-First, Not Menu-First",
    desc: "Every facial starts with a real look at your skin that day, not a fixed treatment pulled straight off a price list.",
  },
  {
    title: "Same Esthetician, Every Visit",
    desc: "You'll always work directly with Chrissy — she gets to know your skin over time instead of starting from scratch each visit.",
  },
  {
    title: "Honest Product Recommendations",
    desc: "No pressure to buy a cart full of products. Just straight advice on what will actually help your skin.",
  },
  {
    title: "A Relaxing, Unhurried Hour",
    desc: "Appointments are never rushed — the full 60 minutes is yours to unwind while your skin gets the attention it needs.",
  },
];

export const steps = [
  {
    title: "Book Your Appointment",
    desc: "Call or text to find a time that works — tell us a bit about your skin so we can plan the right treatment.",
  },
  {
    title: "Skin Check-In",
    desc: "We start every visit with a quick look at your skin that day, so the facial is built around what it actually needs.",
  },
  {
    title: "Your Custom Facial",
    desc: "Cleanse, exfoliation, a custom mask and relaxing massage — tailored to your skin type and concerns.",
  },
  {
    title: "Take-Home Guidance",
    desc: "You'll leave with simple, honest tips for your at-home routine — no pressure, just what will actually help.",
  },
  {
    title: "Glowing, Refreshed Skin",
    desc: "Walk out relaxed with skin that looks and feels noticeably better — and a plan for your next visit.",
  },
];

export const testimonials = [
  {
    name: "Amanda K.",
    area: "Liverpool, NY",
    text: "The 60-minute serenity facial is worth every minute. Chrissy actually looks at your skin before she does anything — it's never the same generic routine twice.",
  },
  {
    name: "Denise M.",
    area: "Camillus, NY",
    text: "I've struggled with sensitive skin for years and finally found someone who listens. My custom facial treatments have made a real difference, and I never feel upsold on products I don't need.",
  },
  {
    name: "Rachel T.",
    area: "Fayetteville, NY",
    text: "I booked a seasonal special on a whim and now I'm a regular. It's the most relaxing hour of my month, and my skin has never looked better.",
  },
];

export const areas = [
  "Syracuse",
  "Liverpool",
  "Cicero",
  "DeWitt",
  "Fayetteville",
  "Camillus",
  "Baldwinsville",
  "North Syracuse",
  "Manlius",
  "Salina",
  "East Syracuse",
  "Solvay",
  "Jamesville",
  "Clay",
];

export const faqs = [
  {
    q: "What happens during a 60-minute serenity facial?",
    a: "It starts with a skin check-in, then a deep cleanse, gentle exfoliation, a custom mask matched to your skin, and a relaxing facial and shoulder massage — finished with SPF to protect your glow.",
  },
  {
    q: "How do I know which treatment is right for me?",
    a: "Book a skincare consultation, or just ask when you call — we'll talk through your skin concerns and recommend the facial that fits, whether that's the serenity facial or a custom treatment.",
  },
  {
    q: "How often should I get a facial?",
    a: "Most clients see the best results with a facial every 4-6 weeks, though it depends on your skin type and goals — we'll help you figure out a schedule that works during your consultation.",
  },
  {
    q: "Do you customize facials for acne or sensitive skin?",
    a: "Yes. Custom facial treatments are built around your specific concerns — acne, aging, sensitivity or dehydration — using professional-grade products matched to your skin.",
  },
  {
    q: "What are the seasonal specials?",
    a: "Rotating seasonal facials and treatment add-ons featuring seasonal ingredients, offered throughout the year. Call or text to ask what's currently featured.",
  },
  {
    q: "Do I need to do anything before my appointment?",
    a: "Come with a clean face if possible, and let us know about any allergies, sensitivities or recent skin treatments so we can plan accordingly.",
  },
  {
    q: "Do you offer gift certificates?",
    a: "Yes — gift certificates are available for any treatment, including the 60-minute serenity facial. Call or text to arrange one.",
  },
  {
    q: "Where are you located?",
    a: "Aesthetics By Chrissy LLC serves Syracuse and the surrounding Central New York area by appointment. Call or text (716) 239-0586 to book and get exact details.",
  },
];

export const gallery = [
  { img: "/images/facial-treatment.jpg", title: "60-Minute Serenity Facial" },
  { img: "/images/spa-candles-1.jpg", title: "Calming Treatment Room" },
  { img: "/images/salon-interior.jpg", title: "Our Syracuse Studio" },
  { img: "/images/spa-candles-2.jpg", title: "Relax & Unwind" },
  { img: "/images/spa-candles-3.jpg", title: "Seasonal Spa Setting" },
  { img: "/images/daisy-flower.jpg", title: "Fresh, Natural Skincare" },
  { img: "/images/spa-candles-4.jpg", title: "A Moment of Serenity" },
  { img: "/images/facial-treatment.jpg", title: "Glowing Results" },
];
