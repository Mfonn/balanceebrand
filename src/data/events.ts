import bookClubImg from "@/assets/event-book-club.jpg";
import soireeImg from "@/assets/event-fitness-soiree.jpg";
import justMoveImg from "@/assets/event-just-move.jpg";
import tentsAsset from "@/assets/tents-real.png";
import oviacareAsset from "@/assets/oviacare-logo.svg";
const tentsImg = tentsAsset;

export type BalanceEvent = {
  id: string;
  slug?: string;            // optional deep-link route under /event/:slug
  month: number;            // 1-12
  day: number;              // day of the month (start day for multi-day)
  endDay?: number;          // optional end-day for multi-day events
  endMonth?: number;        // optional end-month
  slot: "AM" | "PM" | "ALLDAY";
  title: string;
  subtitle?: string;
  tagline: string;
  date: string;
  time: string;
  location: string;
  image: string;
  vibe: string;
  included: string[];
  addOns?: string[];
  tickets: { label: string; price: string; note?: string }[];
  bring?: string[];
  selarUrl: string;         // primary ticket URL (Selar, Rekap, etc.)
  collab?: string;
  accent: "terracotta" | "sage" | "peach";
  featured?: boolean;
  status?: "upcoming" | "past";
  recapNote?: string;
  /** Kept in data for its own page, but not listed on the events page. */
  hiddenFromLists?: boolean;
};

export const EVENTS: BalanceEvent[] = [
  {
    id: "book-club",
    month: 6,
    day: 13,
    slot: "PM",
    title: "Book Club + Tea Brewing",
    tagline: "Good books · Good company · Gentle yoga",
    date: "Saturday, June 13, 2026",
    time: "Evening · 4:00 PM",
    location: "Abuja",
    image: bookClubImg,
    vibe: "Cozy, conversational, restorative",
    included: [
      "Book swap & open discussion",
      "Healthy herbal tea",
      "Gentle restorative yoga",
      "Light bites",
    ],
    tickets: [{ label: "Access fee", price: "₦14,000" }],
    bring: ["Your favourite book", "An open heart", "Loose comfy outfit"],
    selarUrl: "https://selar.com/9647447724",
    collab: "@balance_ee × @707_treat",
    accent: "peach",
    status: "past",
    recapNote: "This gathering happened on June 13. Recap coming soon — DM us for the next one.",
  },
  {
    id: "fitness-soiree",
    month: 6,
    day: 20,
    slot: "PM",
    title: "Fitness Soirée",
    tagline: "An evening of movement & community",
    date: "Saturday, June 20, 2026",
    time: "Doors at 4:00 PM",
    location: "Abuja · waterfront venue",
    image: soireeImg,
    vibe: "Shop + chill · wellness-first hospitality",
    included: [
      "Yoga + Pilates sessions",
      "Mimosas · Grill · Juice stand",
      "Talk: Stress & Inflammation",
      "Souvenirs · Mysterious raffle box",
    ],
    addOns: ["Kayaking", "Fishing", "Painting"],
    tickets: [
      { label: "Early Bird", price: "₦15,000", note: "until June 13" },
      { label: "Late", price: "₦25,000", note: "June 13 – 20" },
    ],
    bring: ["Easy-to-move outfit", "Your own mat", "A friend"],
    selarUrl: "https://selar.com/g335o95n61",
    collab: "@balance_ee × @essence_rebirth",
    accent: "terracotta",
    status: "past",
    recapNote: "The Soirée has wrapped. Recap reels coming to Instagram — DM us for the next one.",
  },
  {
    id: "just-move",
    month: 9,
    day: 17,
    slot: "PM",
    title: "Just Move",
    subtitle: "A virtual session on fitness as a system",
    tagline: "Virtual webinar · Thursday, 17 September 2026",
    date: "Thursday, 17 September 2026",
    time: "Virtual · time to be announced",
    location: "Online",
    image: justMoveImg,
    vibe: "Clear, myth-busting, whole-body — for real bodies, not app avatars",
    included: [
      "Fitness as a system: rhythm and mobility, strength, functional capacity — not just \"workouts\"",
      "Myth 1: rest means doing nothing",
      "Myth 2: pain means stop forever",
      "Myth 3: cardio is the only thing that matters for the heart",
      "The whole-body view: cardiovascular, lymphatic, neurological, muscular, skeletal, endocrine",
      "Why generic fitness apps fail people with real bodies",
    ],
    tickets: [{ label: "Virtual seat", price: "Details soon", note: "message us to be notified" }],
    bring: ["A notebook", "Your questions", "A quiet 60 minutes"],
    selarUrl: "",
    accent: "sage",
    featured: false,
    status: "past",
    recapNote: "Part 01 of the Just Move Series. Watch the recording on the series page.",
  },
  {
    id: "tents-and-tonic",
    slug: "tents-and-tonic",
    month: 7,
    day: 31,
    endMonth: 8,
    endDay: 2,
    slot: "ALLDAY",
    title: "TenTS&Tonic",
    subtitle: "The Art of Being a Neighbor",
    tagline: "A wellness camping retreat · 31 July → 2 August 2026",
    date: "31 July – 2 August 2026",
    time: "Fri evening → Sun afternoon",
    location: "Abuja",
    image: tentsImg,
    vibe: "Rainy-season Abuja · medium difficulty · element: water",
    included: [
      "Waterproof bell tents & sleeping pads",
      "Friday evening movement session",
      "Saturday movement + bazaar",
      "Mindfulness: building a linear path to your heart's desire, from your highest self",
      "Skincare talk with Dr. Selma (Bioderma)",
      "Free on-site dermatology assessments",
      "Scenic views & third-space community",
    ],
    tickets: [
      { label: "Day Pass", price: "₦40,000", note: "Saturday only" },
      { label: "Full Weekend", price: "₦85,000", note: "Fri → Sun · tent & meals" },
    ],
    bring: ["Easy-to-move outfit", "Rain layer", "Reusable bottle", "An open mind"],
    selarUrl: "https://www.rekap.africa/e/tentstonic-l8d55",
    accent: "terracotta",
    featured: false,
    status: "past",
    hiddenFromLists: true,
  },
];

// Back-compat named exports
export const JUNE_EVENTS = EVENTS;
export const getEventsForDay = (day: number, month = 7) =>
  EVENTS.filter((e) => e.month === month && e.day === day);
export const EVENT_DAYS = Array.from(new Set(EVENTS.map((e) => e.day)));
export const FEATURED_EVENT = EVENTS.find((e) => e.featured && !e.hiddenFromLists);
export const UPCOMING_EVENTS = EVENTS.filter((e) => e.status !== "past" && !e.hiddenFromLists);
export const PAST_EVENTS = EVENTS.filter((e) => e.status === "past" && !e.hiddenFromLists);
export const getEventBySlug = (slug: string) =>
  EVENTS.find((e) => e.slug === slug || e.id === slug);

export const SOCIAL = {
  instagram: "https://www.instagram.com/balance_ee",
  handle: "@balance_ee",
  whatsapp: "2349112984781",
  whatsappUrl: "https://wa.me/2349112984781",
  phone: "+234 911 298 4781",
  phoneTel: "tel:+2349112984781",
  phoneAlt: "+234 704 053 8528",
  phoneAltTel: "tel:+2347040538528",
  email: "balance.in.motion.lab@gmail.com",
  emailHref: "mailto:balance.in.motion.lab@gmail.com",
  newsletter: "https://balanceinmotionlab.substack.com/",
  communityGroup: "https://chat.whatsapp.com/DVv33K8ORrMFNkK3y631ho?s=cl&p=a&mlu=4&ilr=4",
};

/** Google Form for the specialized programme intake / waitlist. */
export const PROGRAMME_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScoTVrlDpdPuspBv7JiR5qHI0g_vb_zSrPOvG8FHB_JWhSJCA/viewform?usp=header";

const wa = (text: string) => `${SOCIAL.whatsappUrl}?text=${encodeURIComponent(text)}`;

/** Custom-scheduled class request — collects date, location, goals, limitations, difficulty. */
export const WA_CUSTOM_CLASS = wa(
  `Hi balance_ee — I'd like to schedule a custom class.

Preferred date & time:
Location:
Goals:
Health conditions / physical limitations:
Preferred difficulty level (easy / medium / hard):`
);

/** Join the daily classes. */
export const WA_DAILY_CLASS = wa(
  "Hi balance_ee — I'd like to join the daily classes. Please send me the schedule and how to start."
);


export type Sponsor = { name: string; blurb: string; url: string; logo?: string };

export const SPONSORS: Sponsor[] = [
  {
    name: "Bioderma",
    blurb: "Biology at the service of dermatology — a dermatology-recommended skincare brand.",
    url: "https://www.instagram.com/biodermaafrica/",
  },
  {
    name: "Sheer Luxury Apartments & Suites",
    blurb: "Redefining the art of luxury — an ideal home-lodging business within reach.",
    url: "https://www.sheerluxuryabuja.com/",
  },
  {
    name: "OviaCare",
    blurb: "Specialist hair & scalp clinic — expert diagnosis, treatment and personalized care for all hair conditions.",
    url: "https://oviacare.org/",
    logo: oviacareAsset,
  },
];

/** Register interest in the Just Move webinar. */
export const WA_JUST_MOVE = wa(
  "Hi balance_ee — I'd like updates about the next Just Move webinar."
);

export const JUST_MOVE_PART1_VIDEO_URL = "https://youtu.be/-q5X2UNPJW0?si=GsVYNaeaYkp71S4S";
export const JUST_MOVE_PART1_EMBED_URL = "https://www.youtube-nocookie.com/embed/-q5X2UNPJW0";
export const JUST_MOVE_VIDEO_URL = "https://youtu.be/-1qighMNXUY?si=a37tZDfB-iO45bno";
export const JUST_MOVE_EMBED_URL = "https://www.youtube-nocookie.com/embed/-1qighMNXUY";
export const JUST_MOVE_PART3_VIDEO_URL = "https://youtu.be/igALRfCjSaE?si=FUPGPExvl7xhw4vG";
export const JUST_MOVE_PART3_EMBED_URL = "https://www.youtube-nocookie.com/embed/igALRfCjSaE";

export const JUST_MOVE_PARTS = [
  { number: "01", month: "September 2026", status: "Watch now", completed: true, videoUrl: JUST_MOVE_PART1_VIDEO_URL, title: "Hormones, habits and moving through life" },
  { number: "02", month: "October 2026", status: "Watch now", completed: true, videoUrl: JUST_MOVE_VIDEO_URL, title: "Bone Density, the Gym and Your Relationship with Weights" },
  { number: "03", month: "November 2026", status: "Watch now", completed: true, videoUrl: JUST_MOVE_PART3_VIDEO_URL, title: "Winter Arc: Harmattan Flavor — Building Momentum" },
] as const;

/** Reformer and tower Pilates scheduling enquiry. */
export const WA_PILATES = wa(
  `Hi balance_ee — I'd like to schedule a Pilates class.

Preferred date and time:
Reformer or Tower Pilates:
Location:
My goals:
Health conditions or physical limitations:
Experience level:`
);

/** Private sessions and event booking enquiry. */
export const WA_PRIVATE_BOOKING = wa(
  "Hi balance_ee — I’m interested in booking a private session or event. Please share availability and details."
);

/** What you get inside the WhatsApp community. */
export const COMMUNITY_BENEFITS = [
  "A community that actually shows up",
  "Daily movement & wellness tips",
  "First to hear about classes, webinars and events",
];
