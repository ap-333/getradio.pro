import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import dashboard from "@/assets/premium-car-dashboard-infotainment.webp";
import { FinalCta, PageHero, PHONE_DISPLAY, PHONE_HREF } from "@/components/site";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/troubleshoot")({
  head: () => ({
    ...seo("/troubleshoot/", "Troubleshoot"),
    meta: [
      { title: "Troubleshoot Satellite Radio & Car Audio | Get Radio Pro" },
      { name: "description", content: "General guidance for satellite radio reception, activation, missing channels, audio interruptions, resets and vehicle compatibility questions." },
      { property: "og:title", content: "Get Radio Pro Troubleshooting Guide" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TroubleshootPage,
});

const issues = [
  {
    title: "Radio Signal Problems",
    symptoms: "The radio shows a weak-signal state, pauses between segments or cannot hold a satellite channel.",
    steps: ["Check that the antenna has a clear, unobstructed view of the sky.", "Inspect the antenna cable for loose connections or visible damage.", "Confirm the receiver is powered and has not entered a diagnostic or off-air mode.", "Try a familiar channel before changing multiple settings."],
    next: "Call for help if the problem continues after these checks, especially if only one location or one channel is affected.",
  },
  {
    title: "Activation Difficulties",
    symptoms: "A compatible tuner is installed but channels remain locked or the receiver requests activation.",
    steps: ["Locate the unit's Radio ID or VIN and keep the exact identifier ready.", "Review the vehicle and receiver details before beginning account activation.", "Make sure the display is powered while the provider processes activation.", "Keep the antenna in a clear outdoor position during activation attempts."],
    next: "Get Radio Pro can explain the setup process, while account status and subscription changes are handled by the satellite radio provider.",
  },
  {
    title: "Missing Channels",
    symptoms: "One or more channels do not appear, while nearby channels remain available.",
    steps: ["Refresh the channel or category list from the receiver menu.", "Check whether the missing channel is included in the active subscription.", "Note whether the channel is missing in every location or only near buildings or trees.", "Update the receiver only if the vehicle or tuner instructions permit it."],
    next: "Missing channels may involve programming, account entitlements or temporary coverage, so identify the exact channel name before calling.",
  },
  {
    title: "Audio Interruptions",
    symptoms: "Sound cuts in and out, has static, or stops while the radio display continues to respond.",
    steps: ["Check the source level and vehicle stereo volume controls.", "Verify that the tuner output is selected on the connected head unit.", "Inspect accessible cable connections for looseness without disturbing permanently wired components.", "Test a local radio or phone source to see whether the interruption is isolated to the tuner."],
    next: "Stop and seek help if a cable, fuse or amplifier is hot, burned or visibly damaged.",
  },
  {
    title: "Radio Reset Guidance",
    symptoms: "The receiver freezes, reopens to the wrong screen or fails to respond to normal controls.",
    steps: ["Use only the reset method documented for the exact receiver model.", "Record whether the issue occurs before or after the vehicle is started.", "Avoid repeated resets or internal repairs when the display does not provide a reset option.", "Keep the owner's manual or model name available for follow-up."],
    next: "Improper reset or disassembly can affect settings or vehicle controls. Call if the receiver does not provide a safe documented reset.",
  },
  {
    title: "Connection Issues",
    symptoms: "The head unit does not recognize the tuner, Bluetooth source or external audio input.",
    steps: ["Confirm the correct physical input or source button is selected.", "Check that added adapters and cables are fully seated.", "Review whether the product or adapter requires a vehicle-specific setting.", "Avoid forcing plugs or modifying wiring without the correct harness."],
    next: "A qualified installer is the right choice when connection faults involve dash wiring, vehicle harnesses or integrated controls.",
  },
  {
    title: "Vehicle Compatibility Questions",
    symptoms: "A product is selected but fit, power, antenna location or head-unit integration is uncertain.",
    steps: ["Write down the vehicle make, model, year and trim.", "Photograph the existing dash and stereo only if that is safe and convenient.", "Note the tuner, head unit or speaker model already in the vehicle.", "Confirm dash space, wiring and speaker locations before purchasing."],
    next: "Compatibility should be checked before installation. Vehicle details and a product model are enough for a useful guidance call.",
  },
];

function TroubleshootPage() {
  return (
    <main>
      <PageHero eyebrow="Troubleshooting guide" title="Start with the right checks." body="Use these general steps to identify common satellite radio and in-car audio problems. They are designed for safe, non-invasive checks; stop if equipment or wiring appears damaged." image={dashboard} imageAlt="Modern vehicle infotainment and radio controls" />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-8">
          {issues.map((issue, index) => (
            <article key={issue.title} className="grid gap-8 border-t border-border py-10 lg:grid-cols-[.35fr_.65fr]">
              <div>
                <p className="label">Issue 0{index + 1}</p>
                <h2 className="mt-4 font-display text-4xl font-black uppercase">{issue.title}</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{issue.symptoms}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border border-border bg-card p-6">
                  <h3 className="font-display text-xl font-bold uppercase text-primary">What to check</h3>
                  <ol className="mt-5 grid gap-3">
                    {issue.steps.map((step, stepIndex) => <li key={step} className="flex gap-3 text-sm leading-6 text-foreground/80"><span className="text-xs font-bold text-primary">{stepIndex + 1}</span>{step}</li>)}
                  </ol>
                </div>
                <div className="bg-surface p-6">
                  <h3 className="font-display text-xl font-bold uppercase">When to get help</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{issue.next}</p>
                  <Button asChild className="mt-6 w-full"><a href={PHONE_HREF}><Phone className="size-4" /> Call {PHONE_DISPLAY}</a></Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between lg:px-8">
          <div><p className="label">Still unsure?</p><h2 className="mt-3 font-display text-4xl font-black uppercase">Describe what you are seeing.</h2></div>
          <div className="flex flex-wrap gap-3"><Button asChild size="lg"><a href={PHONE_HREF}><Phone className="size-5" /> Call {PHONE_DISPLAY}</a></Button><Button asChild size="lg" variant="outline"><Link to="/contact">Send an enquiry</Link></Button></div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
