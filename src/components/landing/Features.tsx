import { Eye, Smartphone, Wand2 } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

const features = [
  { icon: Wand2, title: "Easy Website Creation", description: "Answer a few simple questions and our AI writes, designs and arranges your pages for you." },
  { icon: Eye, title: "Live Preview", description: "Watch your website come to life as you go, and tweak words, colors and photos instantly." },
  { icon: Smartphone, title: "Mobile Friendly Design", description: "Every site looks polished on phones, tablets and desktops, right where your customers are." },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 bg-cream py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Features</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
            Everything you need to grow, nothing you don't
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => <FeatureCard key={f.title} {...f} delay={i * 120} />)}
        </div>
      </div>
    </section>
  );
}
