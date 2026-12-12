import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { ArrowRight, Check, Phone } from "lucide-react";

import dashboardHero from "@/assets/premium-car-dashboard-infotainment.webp";
import listening from "@/assets/driver-enjoying-in-car-audio.webp";
import speakers from "@/assets/premium-car-speaker-detail.webp";
import controls from "@/assets/car-audio-controls-touchscreen-display.webp";
import { FinalCta, PHONE_DISPLAY, PHONE_HREF } from "@/components/site";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({ ...seo("/", "Home"), meta: [
    { title: "Get Radio Pro | Satellite Radio & In-Car Audio Guidance" },
    { name: "description", content: "Get Radio Pro helps drivers with satellite radio tuner kits, head units, speakers and subwoofers, plus setup, reception and compatibility guidance." },
    { property: "og:title", content: "Get Radio Pro | Radio Guidance and Vehicle Audio Support" },
    { property: "og:description", content: "Satellite radio equipment and car audio upgrades, with setup and compatibility guidance for your vehicle." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const services = [
    ["01", "Signal & Reception", "Guidance for weak coverage, interrupted service, antenna placement and radio display concerns."],
    ["02", "Setup & Activation", "Help with compatible tuner setup, Radio ID location, account activation steps and first-time tuning."],
    ["03", "Technical Troubleshooting", "Clear next steps for missing channels, dropouts, audio interruptions, resets and connection issues."],
    ["04", "Vehicle Audio Guidance", "Product and compatibility support for car, truck, SUV and compatible aftermarket audio systems."],
  ];
  const faqs = [
    ["Which vehicle audio products can I enquire about?", "Get Radio Pro showcases four featured categories: satellite radio tuner kits, touchscreen head units, component speakers and compact powered subwoofers. Call to discuss compatibility and availability."],
    ["Can you help me set up satellite radio?", "We can explain compatible tuner and antenna setup, where to find a Radio ID, activation steps and basic tuning. The satellite service subscription is managed by the radio provider."],
    ["Why has my radio lost a channel or signal?", "Reception can change because of antenna position, obstructions, account status or equipment settings. Start with the basic checks on our Troubleshoot page, then call for help if the problem continues."],
    ["How do I know whether a product fits my vehicle?", "Vehicle fit depends on the dash, wiring, stereo, speaker locations and model year. Share the make, model, year and current system with our team before ordering or arranging installation."],
    ["Is a satellite radio subscription included?", "No. Satellite content normally requires a separate subscription with the applicable satellite radio provider. Product guidance and provider activation steps are distinct services."],
    ["Can I get installation guidance?", "We can explain general setup and compatibility considerations. Physical installation requirements vary, and we recommend a qualified installer where vehicle wiring or dash modifications are involved."],
  ];
  return (
    <main>
      <section className="theme-dark hero-stage relative flex min-h-[92vh] items-end overflow-hidden pt-40">
        <img src={dashboardHero} fetchPriority="high" alt="Premium car dashboard with integrated infotainment display" width={1920} height={1280} className="hero-image absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8 lg:pb-20">
          <div className="max-w-3xl">
            <p className="label reveal">Radio guidance, audio upgrades, vehicle fit</p>
            <h1 className="mt-5 font-display text-6xl font-black uppercase leading-[0.88] text-foreground sm:text-8xl lg:text-8xl">Keep every mile<br /><span className="text-primary">within reach.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-foreground/80 sm:text-lg">Get practical help with satellite radio setup, signal concerns and compatible in-car equipment—explained around the vehicle you drive.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href={PHONE_HREF}><Phone className="size-5" /> Call {PHONE_DISPLAY}</a></Button>
              <Button asChild size="lg" variant="outline"><Link to="/troubleshoot">Explore Troubleshooting <ArrowRight className="size-5" /></Link></Button>
            </div>
          </div>
          <div className="mt-12 flex max-w-xl items-center gap-5 border-t border-foreground/20 pt-5 text-xs font-semibold uppercase text-foreground/70"><span className="text-primary">Clearer sound</span><span>Better control</span><span>More enjoyable miles</span></div>
        </div>
      </section>

      <section className="section-shell grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div className="image-frame"><img src={listening} alt="Driver enjoying premium in-car audio" loading="lazy" width={1600} height={1200} /></div>
        <div><p className="label">Upgrade your drive</p><h2 className="section-title">Hear more from every journey.</h2><p className="section-copy">Better in-car audio is not just about volume. It is clear vocals, balanced sound, steady radio reception, and equipment that is compatible with your vehicle and stereo.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">{["Clearer, more balanced listening", "Convenient in-car entertainment", "Satellite radio and modern head unit options", "Practical help with setup and compatibility"].map((x) => <li key={x} className="flex gap-3 text-sm text-foreground/80"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}</ul>
        </div>
      </section>

      <section className="border-y border-border bg-card py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-8 lg:grid-cols-[.65fr_1.35fr]"><div><p className="label">Support services</p><h2 className="section-title">Audio help,<br />tuned to you.</h2><Button asChild variant="outline" className="mt-8"><Link to="/troubleshoot">Open Troubleshooting <ArrowRight className="size-4" /></Link></Button></div>
          <div className="divide-y divide-border border-y border-border">{services.map(([n, title, body]) => <div key={n} className="group grid gap-3 py-6 sm:grid-cols-[3rem_12rem_1fr] sm:items-center"><span className="text-xs font-bold text-primary">{n}</span><h3 className="font-display text-2xl font-bold uppercase group-hover:text-primary">{title}</h3><p className="text-sm leading-6 text-muted-foreground">{body}</p></div>)}</div></div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div><p className="label">Product showcase</p><h2 className="section-title">Our best four.</h2><p className="section-copy">A focused selection of satellite radio and car audio equipment. Call us for details, compatibility guidance, and to purchase.</p></div>
            <Button asChild variant="outline" size="lg"><Link to="/products">Explore Our Products <ArrowRight className="size-4" /></Link></Button></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">{products.map((p) => <article key={p.id} className="group flex flex-col border border-border bg-background">
            <div className="aspect-[16/9] overflow-hidden"><img src={p.image} alt={p.imageAlt} loading="lazy" width={1600} height={900} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
            <div className="flex flex-1 flex-col p-6 sm:p-8"><p className="label">{p.highlight}</p><h3 className="mt-3 font-display text-3xl font-black uppercase">{p.name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{p.short}</p>
              <Button asChild className="mt-6 w-fit"><a href={PHONE_HREF}><Phone className="size-4" /> Call Now</a></Button></div>
          </article>)}</div>
        </div>
      </section>

      <section className="theme-dark border-y border-border bg-card py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_.72fr] lg:items-center lg:px-8">
          <div>
            <p className="label">About Get Radio Pro</p>
            <h2 className="section-title">Vehicle-first guidance for a clearer listening experience.</h2>
            <p className="section-copy">Get Radio Pro brings satellite radio guidance and a curated product selection together in one place. We help drivers understand compatible equipment, reception issues and setup questions before they commit to a purchase.</p>
            <p className="section-copy">Our role is to explain the options clearly, ask about the vehicle and existing stereo, and point customers toward a sensible next step.</p>
            <Button asChild variant="outline" size="lg" className="mt-8"><Link to="/about">Read About Get Radio Pro <ArrowRight className="size-4" /></Link></Button>
          </div>
          <div className="border-l border-primary/40 pl-7">
            <p className="font-display text-3xl font-black uppercase">A useful conversation starts with three details:</p>
            <ul className="mt-7 grid gap-4 text-sm leading-6 text-foreground/75">
              <li>Vehicle make, model and year</li>
              <li>Current radio or infotainment system</li>
              <li>The station, sound or connectivity problem you want to address</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div><p className="label">Built around your drive</p><h2 className="section-title">Start with the vehicle. Then shape the sound.</h2><p className="section-copy">Every vehicle, stereo, and listener is different. We help you explore the range, check compatibility, and enquire with confidence.</p>
          <ol className="mt-8 border-l border-primary/50">{["Explore the product range", "Check compatibility with your vehicle", "Get setup and equipment guidance", "Call to enquire or purchase"].map((x, i) => <li key={x} className="flex gap-5 border-b border-border py-4 pl-5"><span className="text-xs font-bold text-primary">0{i+1}</span><span className="text-sm font-semibold">{x}</span></li>)}</ol>
        </div><div className="image-frame tall"><img src={controls} alt="In-car audio controls and display" loading="lazy" width={1920} height={1280} /></div>
      </section>

      <section className="bg-surface py-24"><div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8"><div className="image-frame"><img src={speakers} alt="Premium car speaker detail" loading="lazy" width={1600} height={1200} /></div><div><p className="label">The car audio experience</p><h2 className="section-title">Clarity you notice. Balance you feel.</h2><p className="section-copy">Well-matched equipment can bring vocals forward, keep instruments balanced, add satisfying bass, and make your favorite stations and playlists easier to enjoy.</p><div className="mt-10 grid grid-cols-2 gap-px bg-border">{["Clearer vocals", "Balanced sound", "Stronger bass", "Better listening"].map(x => <div key={x} className="bg-surface p-5 font-display text-xl font-bold uppercase">{x}</div>)}</div></div></div></section>

      <section className="section-shell"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="label">Why choose us</p><h2 className="section-title">Straight answers. Better listening.</h2></div><div className="grid gap-px bg-border sm:grid-cols-2">{["Clear communication", "Compatibility-first guidance", "Phone assistance", "Audio solutions that fit", "Customer-focused service", "Honest, upfront advice"].map((x, i) => <div key={x} className="bg-background p-7"><span className="text-xs text-primary">0{i+1}</span><h3 className="mt-5 font-display text-2xl font-bold uppercase">{x}</h3></div>)}</div></div></section>
      <section className="border-t border-border bg-surface py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.55fr_1.45fr] lg:px-8">
          <div><p className="label">Common questions</p><h2 className="section-title">Helpful answers before you call.</h2></div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="cursor-pointer list-none pr-8 font-display text-xl font-bold uppercase [&::-webkit-details-marker]:hidden">{question}</summary>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
