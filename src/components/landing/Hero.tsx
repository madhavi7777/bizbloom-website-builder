import { ArrowRight, Sparkles, Star } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> AI website builder for local businesses
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-emerald-deep sm:text-5xl lg:text-6xl">
            Your Business Deserves to <em className="text-primary">Bloom</em> Online
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Tell BizBloom about your bakery, salon or shop, and get a beautiful, ready-to-share website in minutes. No code, no designers, no stress.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a id="get-started" href="#features" className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-emerald-deep">
              Create My Website <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <div className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
              <div className="flex text-gold">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              Loved by local owners
            </div>
          </div>
        </div>
        <Mockup />
      </div>
    </section>
  );
}

function Mockup() {
  return (
    <div className="relative animate-rise [animation-delay:200ms]" aria-hidden>
      <div className="absolute -inset-6 rounded-[2.5rem] bg-accent/60 blur-2xl" />
      <div className="relative animate-float rounded-3xl border border-border bg-card p-3 shadow-soft">
        <div className="flex gap-1.5 px-2 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
        </div>
        <div className="rounded-2xl bg-cream p-6">
          <div className="h-3 w-24 rounded-full bg-primary/70" />
          <div className="mt-6 h-6 w-3/4 rounded-lg bg-emerald-deep/80" />
          <div className="mt-2 h-6 w-1/2 rounded-lg bg-emerald-deep/80" />
          <div className="mt-4 h-2.5 w-full rounded-full bg-muted-foreground/20" />
          <div className="mt-2 h-2.5 w-5/6 rounded-full bg-muted-foreground/20" />
          <div className="mt-5 h-9 w-32 rounded-full bg-primary" />
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-16 rounded-xl bg-card" />)}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft">
        <p className="text-xs text-muted-foreground">Website ready in</p>
        <p className="font-display text-xl font-semibold text-primary">3 minutes</p>
      </div>
    </div>
  );
}
