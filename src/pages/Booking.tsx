import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Instagram, MessageCircle, CheckCheck, ArrowRight, ExternalLink, Sparkles, CalendarDays, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/balance/Reveal";
import { UPCOMING_EVENTS, SOCIAL, WA_CUSTOM_CLASS, WA_DAILY_CLASS, PROGRAMME_FORM_URL } from "@/data/events";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import reformerPhoto from "@/assets/classes/class-reformer.jpg";
import towerPhoto from "@/assets/classes/class-tower.jpg";
import studioPhoto from "@/assets/classes/class-pilates-space.jpg";
import classLoopVideo from "@/assets/classes/class-booking-loop.mp4";

const STEPS = [
  { icon: CalendarDays, title: "Pick what fits", body: "Daily class, specialized programme, or a special event." },
  { icon: MessageCircle, title: "Send one message", body: "Classes confirm on WhatsApp. The programme starts with the intake form." },
  { icon: CheckCheck, title: "Get your details", body: "You'll get venue, what to bring and any last-minute notes." },
  { icon: Sparkles, title: "Show up", body: "Easy clothes, open mind. We'll take it from there." },
];

const PILATES_FAQ = [
  { q: "How is Pilates different from a typical gym routine?", a: "Pilates places attention on deeper muscle groups before connecting their work to larger movements. That inside-out approach can help you notice how your body moves and build more control." },
  { q: "What does ‘working from the inside out’ mean?", a: "It means bringing smaller, deeper muscle groups into the movement first, then carrying that awareness into the larger actions you use every day." },
  { q: "Why pay attention to movement habits?", a: "Many daily actions favour one side of the body. Repeated patterns can become so familiar that we stop noticing them. Pilates gives you a chance to observe those habits and practise moving with more balance." },
  { q: "Can Pilates connect to everyday movement?", a: "Yes. The method is designed to build control for ordinary tasks as well as more demanding ones—from walking up stairs to lifting an awkward load—while avoiding unnecessary strain." },
  { q: "What can I expect from a Pilates practice?", a: "The method aims for fluid, aware movement, focus and control. Routines can start simply and build toward greater physical challenges at a pace suited to the person." },
];

const Booking: React.FC = () => (
  <div className="min-h-screen bg-cream text-ink">
    <Helmet>
      <title>How to Book — balance_ee Abuja</title>
      <meta name="description" content="Book a class on WhatsApp, join the specialized programme waitlist, or grab a spot for a balance_ee event in Abuja." />
      <link rel="canonical" href="/booking" />
    </Helmet>
    <Navbar />

    <section className="relative pt-28 md:pt-36 pb-16 px-4 md:px-8 overflow-hidden">
      <div className="absolute -top-20 right-[10%] w-72 h-72 rounded-full bg-peach/20 blur-3xl pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-terracotta">how to book</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl mt-3 leading-[1.0] text-balance">
            Booking is a soft <span className="italic">yes.</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 text-ink/75 text-lg max-w-2xl mx-auto">
            Three paths — classes, the specialized programme, and events. All take about a minute.
          </p>
        </Reveal>
      </div>
    </section>

    {/* Paths */}
    <section className="px-4 md:px-8 pb-10">
      <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-4">
        <Reveal>
          <div className="rounded-3xl bg-ink text-cream p-7 sm:p-9 relative overflow-hidden h-full">
            <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-terracotta/40 blur-3xl" />
            <CalendarDays className="relative w-8 h-8 text-peach" />
            <p className="relative text-[11px] uppercase tracking-[0.25em] text-peach mt-3">always on</p>
            <p className="relative font-display text-4xl mt-1">Daily classes</p>
            <p className="relative mt-3 text-cream/85">Join a group class or ask about a custom session. Share your preferred date, location, goals, health conditions or physical limitations, and difficulty level.</p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              <a href={WA_DAILY_CLASS} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full bg-cream text-ink font-medium px-5 py-2.5 hover:bg-terracotta hover:text-cream transition-colors">
                Join <ArrowRight className="w-4 h-4" />
              </a>
              <a href={WA_CUSTOM_CLASS} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-cream/40 text-cream font-medium px-5 py-2.5 hover:bg-cream/10 transition-colors">
                <MessageCircle className="w-4 h-4" /> Custom
              </a>
              <button type="button" disabled aria-describedby="online-booking-note" className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-cream/60 opacity-80">
                Book a class · Coming soon
              </button>
            </div>
            <p id="online-booking-note" className="relative mt-2 text-xs text-cream/60">Online booking will open when the booking link is ready.</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="rounded-3xl gradient-sage text-cream p-7 sm:p-9 relative overflow-hidden h-full">
            <Sparkles className="w-8 h-8" />
            <p className="text-[11px] uppercase tracking-[0.25em] mt-3 opacity-90">currently intaking</p>
            <p className="font-display text-4xl mt-1">Specialized programme</p>
            <p className="mt-3 text-cream/90">Fill the intake form to join the waitlist — we'll reach out with your plan and the next slot.</p>
            <a href={PROGRAMME_FORM_URL} target="_blank" rel="noreferrer noopener" className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream text-forest font-medium px-5 py-3 hover:bg-ink hover:text-cream transition-colors">
              Fill the form <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="rounded-3xl gradient-warm text-cream p-7 sm:p-9 relative overflow-hidden h-full">
            <Sparkles className="w-8 h-8" />
            <p className="text-[11px] uppercase tracking-[0.25em] mt-3 opacity-90">the special ones</p>
            <p className="font-display text-4xl mt-1">Events</p>
            <p className="mt-3 text-cream/90">Retreats and gatherings. Secure your spot online in one tap.</p>
            <Link to="/events" className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream text-terracotta font-medium px-5 py-3 hover:bg-ink hover:text-cream transition-colors">
              See events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>

    <section aria-labelledby="pilates-gallery-title" className="px-4 pb-14 md:px-8 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-terracotta">In practice</p>
          <h2 id="pilates-gallery-title" className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">Reformer and tower Pilates.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/65">A look at the practice and equipment. Classes are scheduled directly; ask on WhatsApp about a time and setting that suit you.</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <figure>
            <img src={reformerPhoto} alt="Pilates practice on a reformer" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/55">Reformer practice</figcaption>
          </figure>
          <figure>
            <img src={towerPhoto} alt="A Pilates tower movement in progress" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/55">Tower movement</figcaption>
          </figure>
          <figure>
            <video autoPlay muted loop playsInline controls preload="none" poster={studioPhoto} aria-label="Silent looping clip from a Pilates class" className="aspect-[4/5] w-full bg-ink object-cover">
              <source src={classLoopVideo} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
            <figcaption className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/55">A moment in practice</figcaption>
          </figure>
          <figure>
            <img src={studioPhoto} alt="Pilates space prepared for a movement session" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/55">The practice space</figcaption>
          </figure>
        </div>
      </div>
    </section>

    {/* Steps */}
    <section className="px-4 md:px-8 pb-12">
      <div className="mx-auto max-w-5xl grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const tones = ["bg-terracotta text-cream", "bg-sage text-cream", "bg-peach text-ink", "bg-forest text-cream"];
          return (
            <Reveal key={i} delay={i * 80}>
              <div className={`${tones[i]} rounded-3xl p-6 shadow-soft relative overflow-hidden h-full`}>
                <div className="text-6xl font-display opacity-25 absolute top-3 right-5">{i + 1}</div>
                <Icon className="w-7 h-7" />
                <p className="font-display text-2xl mt-6">{s.title}</p>
                <p className="text-sm opacity-90 mt-2 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>

    <section aria-labelledby="pilates-faq-title" className="border-y border-ink/20 bg-card px-4 py-16 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-terracotta">A little about Pilates</p>
          <h2 id="pilates-faq-title" className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Five useful questions.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink/65">A grounded introduction to the method, its focus on awareness, and how practice can carry into everyday movement.</p>
        </Reveal>
        <Reveal delay={80}>
          <Accordion type="single" collapsible className="space-y-3">
            {PILATES_FAQ.map((item, index) => (
              <AccordionItem key={item.q} value={`pilates-${index}`} className="rounded-xl border border-ink/15 bg-cream px-5 data-[state=open]:border-terracotta/50">
                <AccordionTrigger className="py-5 text-left font-display text-xl text-ink hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-ink/75">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>

    {/* Event quick-links */}
    <section className="px-4 md:px-8 pb-16 md:pb-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-ink mb-6">Upcoming events</h2>
        </Reveal>
        <div className="space-y-3">
          {UPCOMING_EVENTS.map((e, i) => (
            <Reveal key={e.id} delay={i * 60}>
              <a
                href={e.selarUrl}
                target="_blank" rel="noreferrer noopener"
                className="group flex items-center gap-4 rounded-2xl bg-card border-2 border-forest/15 p-4 hover:border-terracotta hover:shadow-soft transition-all"
              >
                <img src={e.image} alt="" className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono uppercase tracking-wider text-terracotta">{e.date}</p>
                  <p className="font-display text-xl text-ink truncate">{e.title}</p>
                  <p className="text-sm text-ink/70 truncate">
                    {e.tickets[0].price}{e.tickets.length > 1 ? ` – ${e.tickets[e.tickets.length - 1].price}` : ""}
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 text-terracotta font-medium group-hover:translate-x-1 transition-transform">
                  Get tickets <ExternalLink className="w-4 h-4" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 rounded-3xl bg-ink text-cream p-8 sm:p-10 text-center ring-1 ring-gilt/30">
            <p className="font-display text-2xl sm:text-3xl">Questions first?</p>
            <p className="mt-2 text-cream/80">Chat on WhatsApp to schedule a custom class or join our daily classes.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={WA_CUSTOM_CLASS}
                target="_blank" rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-cream text-ink font-medium px-6 py-3 hover:bg-terracotta hover:text-cream transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <a
                href={SOCIAL.phoneAltTel}
                className="inline-flex items-center gap-2 rounded-full border-2 border-cream text-cream font-medium px-6 py-3 hover:bg-cream hover:text-ink transition-colors"
              >
                <Phone className="w-4 h-4" /> {SOCIAL.phoneAlt}
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank" rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border-2 border-cream text-cream font-medium px-6 py-3 hover:bg-cream hover:text-ink transition-colors"
              >
                <Instagram className="w-4 h-4" /> DM {SOCIAL.handle}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Booking;
