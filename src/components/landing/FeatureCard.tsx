import type { LucideIcon } from "lucide-react";

type Props = { icon: LucideIcon; title: string; description: string; delay: number };

export function FeatureCard({ icon: Icon, title, description, delay }: Props) {
  return (
    <article
      className="group animate-rise rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold text-emerald-deep">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
