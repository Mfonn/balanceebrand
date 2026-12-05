import React, { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCheck, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/balance/Reveal";
import { WA_CUSTOM_CLASS } from "@/data/events";
import { PENDING_SLOT_KEY, SESSION_PRICE, formatSlot } from "@/data/booking";

// After booking: Crosspoint's checkout sends buyers here once they've paid (with its
// `customer_session_token` or `checkout_id`); "pay at the studio" comes with `pay=location`.
type How = "paid" | "location" | "booked";

const COPY: Record<How, { title: string; tail: string; body: (slot: string | null) => string }> = {
  paid: {
    title: "Payment received.",
    tail: "See you soon.",
    body: (slot) =>
      `${slot ? `Your session on ${slot}` : "Your session"} is booked and paid, so your seat is secured. The booking details are in your email.`,
  },
  location: {
    title: "You're booked.",
    tail: "See you soon.",
    body: (slot) =>
      `${slot ? `Your session on ${slot}` : "Your session"} is confirmed. Please pay ${SESSION_PRICE} when you arrive. Paying ahead is the only way to secure your seat if the class fills up.`,
  },
  booked: {
    title: "You're booked.",
    tail: "See you soon.",
    body: (slot) =>
      `${slot ? `Your session on ${slot}` : "Your session"} is confirmed. The booking details are in your email.`,
  },
};

const BookingThanks: React.FC = () => {
  const [params] = useSearchParams();
  const how: How =
    params.get("pay") === "location"
      ? "location"
      : params.has("customer_session_token") || params.has("checkout_id")
        ? "paid"
        : "booked";
  const copy = COPY[how];

  const slot = useMemo(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(PENDING_SLOT_KEY) ?? "null");
      return formatSlot(saved?.startTime);
    } catch {
      return null;
    }
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Helmet>
        <title>You're booked — balance_ee Abuja</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navbar />
      <section className="pt-28 md:pt-36 pb-20 px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream">
              {how === "location" ? <MapPin className="w-8 h-8" /> : <CheckCheck className="w-8 h-8" />}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-5xl sm:text-6xl mt-6 leading-[1.05]">
              {copy.title} <span className="italic">{copy.tail}</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-ink/75 text-lg">{copy.body(slot)}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={WA_CUSTOM_CLASS}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-cream font-medium px-6 py-3 hover:bg-terracotta transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Questions? WhatsApp us
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink text-ink font-medium px-6 py-3 hover:bg-ink hover:text-cream transition-colors"
              >
                Back home <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default BookingThanks;
