// Book a session: pick a time on Cal.com (confirmed straight away), then pay now on
// Crosspoint or pay at the studio. No backend: Cal.com keeps the bookings, Crosspoint the
// payments. Each payment carries the Cal.com booking id as `reference_id` (and the
// booker's name and email), so a Crosspoint order shows which booking it paid for.

/** The Cal.com event: cal.com/<CAL_LINK>. "Requires confirmation" must be off. */
export const CAL_LINK = "crosspoint-finance/secret";
export const CAL_NAMESPACE = "balance-session";

/**
 * The Crosspoint checkout link for the session product
 * (Crosspoint dashboard → Products → the product → Checkout links).
 * Its success URL is SITE_URL + "/booking/thanks".
 */
export const CHECKOUT_LINK_URL =
  "https://pay.crosspoint.finance/cxp_cl_AuOEaICsFUFxHEW0HfVgwrdNxEmQ0yzrqeZvz05Pzh9";

export const SITE_URL = "https://balanceee.com.ng";
// ₦1,000 while testing; ₦20,000 when live (and the product's price on Crosspoint)
export const SESSION_PRICE = "₦1,000";

/** Where the picked slot is kept between Cal.com and the thank-you page. */
export const PENDING_SLOT_KEY = "balance.session.pending";

/** The thank-you page for "pay at the studio" (paying online lands there from Crosspoint). */
export const PAY_AT_LOCATION_PATH = "/booking/thanks?pay=location";

export type Booker = { name?: string; email?: string };

/**
 * The booker's name and email from Cal.com's (older) `bookingSuccessful` event: its
 * `booking` carries the form answers and attendees. Read defensively, it's untyped.
 */
export const bookerFrom = (booking: unknown): Booker => {
  const b = (booking ?? {}) as {
    responses?: { name?: unknown; email?: unknown };
    attendees?: { name?: unknown; email?: unknown }[];
  };
  const attendee = b.attendees?.[0];
  const name = b.responses?.name ?? attendee?.name;
  const email = b.responses?.email ?? attendee?.email;
  return {
    name: typeof name === "string" ? name : undefined,
    email: typeof email === "string" ? email : undefined,
  };
};

export const checkoutUrl = (bookingUid: string, booker: Booker = {}): string | null => {
  if (!CHECKOUT_LINK_URL) return null;
  const url = new URL(CHECKOUT_LINK_URL);
  url.searchParams.set("reference_id", bookingUid);
  if (booker.email) url.searchParams.set("customer_email", booker.email);
  if (booker.name) url.searchParams.set("customer_name", booker.name);
  url.searchParams.set("utm_source", "balanceee-booking");
  return url.toString();
};

export const formatSlot = (iso: string | undefined): string | null => {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  }).format(date);
};
