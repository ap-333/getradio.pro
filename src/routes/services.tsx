import { createFileRoute } from "@tanstack/react-router";
import { Check, Phone } from "lucide-react";
import controls from "@/assets/radio-pro-controls.jpg";
import speakers from "@/assets/radio-pro-speakers.jpg";
import dashboard from "@/assets/radio-pro-dashboard.jpg";
import listening from "@/assets/radio-pro-listening.jpg";
import { PageHero, PHONE_DISPLAY, PHONE_HREF } from "@/components/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({ head: () => ({ meta: [
  { title: "Car Audio & Satellite Radio Services | Get Radio Pro" }, { name: "description", content: "Get Radio Pro services: satellite radio setup, speaker and acoustic improvements, infotainment help, troubleshooting and custom in-car entertainment." },
  { property: "og:title", content: "Get Radio Pro Services" }, { property: "og:description", content: "Practical audio solutions for your vehicle and listening needs." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
] }), component: ServicesPage });

const services = [
  { title: "Satellite Radio Setup & Activation Support", image: dashboard, what: "Help understanding setup, activation, controls, and everyday satellite radio use.", useful: "Useful for drivers getting started, changing vehicles, or working through a confusing setup.", expect: "Clear guidance based on your vehicle and current audio system." },
  { title: "Speaker & Acoustic Improvements", image: speakers, what: "Help identifying issues with clarity, balance, bass, or uneven sound inside the cabin.", useful: "For music and radio listeners who know their system could sound better.", expect: "Straightforward assistance focused on the listening result you want." },
  { title: "Infotainment & Dashboard Assistance", image: controls, what: "Support with in-dash audio features, radio controls, and entertainment options.", useful: "For drivers navigating a new interface or trying to make an existing system easier to use.", expect: "Simple explanations and practical next steps without unnecessary jargon." },
  { title: "Audio System Troubleshooting", image: dashboard, what: "Help narrowing down audio, connection, control, or playback concerns.", useful: "For drivers experiencing inconsistent sound or a system that is not behaving as expected.", expect: "A focused review of the symptoms and sensible options for moving forward." },
  { title: "Custom In-Car Entertainment Solutions", image: listening, what: "Audio guidance shaped around your vehicle, your preferred content, and your priorities.", useful: "For anyone who wants a considered solution rather than a one-size-fits-all answer.", expect: "Recommendations aligned with the experience you want behind the wheel." },
];
function ServicesPage() { return <main><PageHero eyebrow="What we help with" title="Audio solutions for the way you drive." body="From satellite radio setup to system improvements, get practical assistance centered on your vehicle and your listening experience." image={controls} imageAlt="Premium in-car audio controls" />
  <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">{services.map((s, i) => <article key={s.title} className="grid gap-8 border-t border-border py-14 lg:grid-cols-2 lg:items-center lg:gap-16"><div className={i % 2 ? "lg:order-2" : ""}><span className="label">Service 0{i+1}</span><h2 className="mt-4 font-display text-4xl font-black uppercase sm:text-5xl">{s.title}</h2><p className="section-copy">{s.what}</p><div className="mt-7 grid gap-4"><p className="flex gap-3 text-sm text-muted-foreground"><Check className="size-4 shrink-0 text-primary" /><span><strong className="text-foreground">Who it helps:</strong> {s.useful}</span></p><p className="flex gap-3 text-sm text-muted-foreground"><Check className="size-4 shrink-0 text-primary" /><span><strong className="text-foreground">What to expect:</strong> {s.expect}</span></p></div></div><div className={`image-frame ${i % 2 ? "lg:order-1" : ""}`}><img src={s.image} alt={s.title} loading="lazy" width={1600} height={1200} /></div></article>)}</section>
  <section className="theme-dark border-y border-border bg-card text-foreground"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between lg:px-8"><div><p className="label">Let’s talk about your vehicle</p><h2 className="mt-3 font-display text-4xl font-black uppercase">Find the right next step.</h2></div><Button asChild size="lg"><a href={PHONE_HREF}><Phone className="size-5" /> Call Now — {PHONE_DISPLAY}</a></Button></div></section>
  </main>; }