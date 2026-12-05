import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CalendarDays, CreditCard, CheckCheck, Loader2, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/balance/Reveal";
import {
  CAL_LINK,
  CAL_NAMESPACE,
  PAY_AT_LOCATION_PATH,
  PENDING_SLOT_KEY,
  SESSION_PRICE,
  type Booker,
  bookerFrom,
  checkoutUrl,
  formatSlot,
} from "@/data/booking";

const STEPS = [
  { icon: CalendarDays, title: "Pick a time", body: "Choose any free day and time below." },
  { icon: CheckCheck, title: "You're booked", body: "Your session is confirmed and emailed to you." },
  { icon: CreditCard, title: "Pay your way", body: `Pay ${SESSION_PRICE} now to secure your seat, or at the studio.` },
];

type Booked = { uid?: string; startTime?: string };

/** Book a session on Cal.com, then choose: pay now on Crosspoint, or pay at the studio. */
export const SessionBooking: React.FC = () => {
  const [booked, setBooked] = useState<Booked | null>(null);
  const [paying, setPaying] = useState(false);
  // the calendar loads in a frame from Cal.com: show a loader until it says it's ready
  const [calReady, setCalReady] = useState(false);
  // Cal.com sends the booker's name and email on its older event, the booking id on the newer
  const booker = useRef<Booker>({});

  useEffect(() => {
    let active = true;
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (!active) return;
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
      cal("on", { action: "linkReady", callback: () => setCalReady(true) });
      cal("on", { action: "linkFailed", callback: () => setCalReady(true) });
      cal("on", {
        action: "bookingSuccessful",
        callback: (event: { detail: { data: { booking?: unknown } } }) => {
          booker.current = bookerFrom(event.detail.data.booking);
        },
      });
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: (event: { detail: { data: Booked } }) => {
          const { uid, startTime } = event.detail.data;
          if (!uid) return;
          try {
            sessionStorage.setItem(PENDING_SLOT_KEY, JSON.stringify({ uid, startTime }));
          } catch {
            // private browsing: the thank-you page just won't repeat the time
          }
          setBooked({ uid, startTime });
        },
      });
    })();
    // never leave the loader up for good if Cal.com's "ready" message doesn't come
    const fallback = window.setTimeout(() => setCalReady(true), 15_000);
    return () => {
      active = false;
      window.clearTimeout(fallback);
    };
  }, []);

  const payNow = () => {
    if (!booked?.uid) return;
    const url = checkoutUrl(booked.uid, booker.current);
    if (!url) return;
    setPaying(true);
    window.location.assign(url);
  };

  const slot = formatSlot(booked?.startTime) ?? "your session";
  const canPayOnline = booked?.uid ? checkoutUrl(booked.uid) !== null : false;

  return (
    <section id="book-session" className="px-4 md:px-8 pb-12 scroll-mt-24">
      <div className="mx-auto max-w-6xl rounded-3xl bg-card border-2 border-forest/15 p-5 sm:p-8 md:p-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-terracotta">book online</p>
              <h2 className="font-display text-4xl md:text-5xl mt-2 text-ink">Book a session</h2>
              <p className="mt-3 text-ink/75 max-w-xl">
                Pick a time that works for you. Pay {SESSION_PRICE} online to secure your seat, or pay at the studio.
              </p>
            </div>
            <p className="font-display text-4xl md:text-5xl text-forest">{SESSION_PRICE}</p>
          </div>
        </Reveal>

        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex items-start gap-3 rounded-2xl bg-cream p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-cream text-sm font-medium">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-ink flex items-center gap-2">
                    <Icon className="w-4 h-4 text-terracotta" /> {step.title}
                  </p>
                  <p className="text-sm text-ink/70 mt-0.5">{step.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        {booked ? (
          <div className="mt-6 rounded-2xl bg-forest text-cream p-6 sm:p-10 text-center">
            <CheckCheck className="w-8 h-8 mx-auto" />
            <p className="font-display text-3xl sm:text-4xl mt-3">You're booked</p>
            <p className="mt-2 text-cream/85">
              {slot} is confirmed. We've emailed you the details. How would you like to pay?
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
              {canPayOnline && (
                <button
                  type="button"
                  onClick={payNow}
                  disabled={paying}
                  className="rounded-2xl bg-cream text-ink p-5 hover:bg-peach transition-colors disabled:opacity-80"
                >
                  <span className="flex items-center gap-2 font-medium text-lg">
                    {paying ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5 text-forest" />}
                    {paying ? "Taking you to payment…" : `Pay ${SESSION_PRICE} now`}
                  </span>
                  <span className="block mt-1 text-sm text-ink/70">Secures your seat. Card or bank transfer.</span>
                </button>
              )}
              <Link
                to={PAY_AT_LOCATION_PATH}
                className="rounded-2xl border-2 border-cream/40 p-5 hover:bg-cream/10 transition-colors"
              >
                <span className="flex items-center gap-2 font-medium text-lg">
                  <MapPin className="w-5 h-5" /> Pay at the studio
                </span>
                <span className="block mt-1 text-sm text-cream/75">Pay {SESSION_PRICE} when you arrive.</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="relative mt-6 min-h-[640px] overflow-hidden rounded-2xl border border-forest/10 bg-white">
            {!calReady && (
              <div
                role="status"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white text-ink"
              >
                <Loader2 className="w-7 h-7 animate-spin text-terracotta" aria-hidden />
                <p className="font-display text-2xl">Loading calendar…</p>
                <p className="text-sm text-ink/60">Finding the free days for you</p>
              </div>
            )}
            <Cal
              namespace={CAL_NAMESPACE}
              calLink={CAL_LINK}
              style={{ width: "100%", height: "100%", minHeight: 640, overflow: "auto" }}
              config={{ layout: "month_view" }}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default SessionBooking;
