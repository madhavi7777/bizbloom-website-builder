import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function CallToAction() {
  return (
    <>
      <section className="px-5 py-24">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-emerald-deep px-8 py-16 text-center text-primary-foreground shadow-soft">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Ready to plant your corner of the web?</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-80">Join local businesses launching beautiful websites with BizBloom.</p>
          <Link to="/create" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 font-semibold text-emerald-deep transition-transform hover:-translate-y-0.5">
            Create My Website <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <Logo />
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} BizBloom. Made for local businesses.</p>
        </div>
      </footer>
    </>
  );
}
