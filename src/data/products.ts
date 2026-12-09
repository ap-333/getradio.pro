import tuner from "@/assets/satellite-radio-tuner-kit.webp";
import headUnit from "@/assets/touchscreen-car-head-unit.webp";
import speakers from "@/assets/component-car-speaker-system.webp";
import subwoofer from "@/assets/compact-powered-car-subwoofer.webp";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  short: string;
  highlight: string;
  image: string;
  imageAlt: string;
  intro: string;
  description: string;
  features: string[];
  benefits: string[];
  uses: string[];
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "satellite-radio-tuner",
    name: "Satellite Radio Tuner Kit",
    tagline: "Satellite radio for long drives and daily commutes",
    short: "A tuner and antenna kit that adds satellite radio to a compatible vehicle or stereo. Subscription required.",
    highlight: "Wider listening choice wherever the road goes",
    image: tuner,
    imageAlt: "Satellite radio tuner kit with antenna",
    intro: "Our flagship product: a ready-to-use satellite radio tuner kit for drivers who want more variety and steadier coverage than local radio on long drives.",
    description: "The tuner kit pairs a vehicle-ready receiver with an external antenna so you can enjoy music, talk, news and sports across long drives and city commutes alike. We help you confirm compatibility with your vehicle and stereo before you buy, so setup is simple and the result is what you expect.",
    features: ["Receiver and antenna included in the kit", "Works with compatible factory and aftermarket stereos", "Channel and program info shown on your display", "Subscription required for satellite content", "Setup and activation guidance from our team"],
    benefits: ["Steadier listening across regions", "More variety than local radio", "Straightforward setup with expert support"],
    uses: ["Long-distance commuting and road trips", "Fleet and delivery vehicles", "Older vehicles without factory satellite radio"],
    highlights: ["Compatibility check before purchase", "Activation help included", "Direct phone support"],
  },
  {
    id: "smart-head-unit",
    name: "Smart Touchscreen Head Unit",
    tagline: "A modern dashboard for any drive",
    short: "A touchscreen in-dash receiver for calls, music, maps, and radio, with fit checked for your vehicle.",
    highlight: "Upgrade an older dash with current in-car tech",
    image: headUnit,
    imageAlt: "Smart touchscreen head unit",
    intro: "A modern in-dash multimedia receiver that replaces a dated stereo with a clean, responsive touchscreen experience.",
    description: "Designed for drivers who want maps, calls, music and radio in one easy interface. We recommend a unit that suits your vehicle's dash opening and wiring, and talk you through the features that matter for how you drive.",
    features: ["Touchscreen control with smartphone integration", "Bluetooth hands-free calling and audio streaming", "Satellite radio-ready input", "Support for backup camera and steering wheel controls (vehicle dependent)", "Fit selected for your make and model"],
    benefits: ["Simpler, safer access to navigation and calls", "A cleaner, more modern cabin", "Room to add other audio upgrades later"],
    uses: ["Daily drivers with outdated stereos", "Families wanting easy hands-free calling", "Drivers who rely on phone navigation"],
    highlights: ["Matched to your dash", "Works with your phone", "Expandable audio foundation"],
  },
  {
    id: "component-speakers",
    name: "Premium Component Speaker System",
    tagline: "Clearer vocals, balanced detail",
    short: "Separate tweeters and woofers for clearer vocals and better-balanced sound than most factory speakers.",
    highlight: "Sharper vocals and cleaner detail",
    image: speakers,
    imageAlt: "Premium component speaker system with tweeters and crossovers",
    intro: "A component speaker set that replaces factory speakers with separate drivers for improved clarity and imaging.",
    description: "By separating the tweeter from the woofer, component systems place high frequencies where they can be heard clearly while the woofer handles mids and lows. It is one of the most effective upgrades for drivers who want their music to sound more detailed without rebuilding the whole system.",
    features: ["Separate tweeters and woofers", "Inline crossovers for balanced output", "Sized to fit your vehicle's speaker locations", "Works with factory or aftermarket head units", "Guidance on power and setup"],
    benefits: ["Clearer vocals and instrument separation", "Better balance across the sound range", "A noticeable step up from factory speakers"],
    uses: ["Music lovers unhappy with stock sound", "Podcast and talk radio listeners", "Pairing with a new head unit"],
    highlights: ["Fit confirmed for your vehicle", "Big sound upgrade, simple scope", "Pairs with any product here"],
  },
  {
    id: "powered-subwoofer",
    name: "Compact Powered Subwoofer",
    tagline: "Bass you feel, without losing space",
    short: "A built-in-amp subwoofer that adds low-end depth without taking over your trunk.",
    highlight: "Rich bass in a compact footprint",
    image: subwoofer,
    imageAlt: "Compact powered subwoofer",
    intro: "A compact, amplifier-built subwoofer that fills in the low end that small factory speakers cannot reproduce.",
    description: "Ideal if you want fuller, more satisfying bass without giving up trunk space or rebuilding your audio system. We help choose a size and placement that suits your vehicle and the music you listen to.",
    features: ["Built-in amplifier", "Compact enclosure for under-seat or trunk placement", "Adjustable level and crossover controls", "Simple wiring with factory or aftermarket stereos", "Sized to your vehicle and listening style"],
    benefits: ["Fuller, warmer music", "Takes load off your main speakers", "Minimal impact on cargo space"],
    uses: ["Hip-hop, EDM and bass-heavy genres", "Cinematic podcasts and audio", "Compact cars and SUVs with limited space"],
    highlights: ["Space-saving design", "Easy to add to any system", "Tuned to your taste"],
  },
];
