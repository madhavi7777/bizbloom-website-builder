import { Palette, RotateCcw } from "lucide-react";
import { defaultTheme, themes, type Business, type Theme } from "@/lib/business";

export function ThemePicker({ category, theme, onChange }: { category: Business["category"]; theme: Theme; onChange: (t: Theme) => void }) {
  const isDefault = JSON.stringify(theme) === JSON.stringify(defaultTheme(category));
  const color = (label: string, k: "a" | "b") => (
    <label className="flex items-center gap-2 text-sm text-emerald-deep">
      <input type="color" aria-label={label} value={theme[k]} onChange={(e) => onChange({ ...theme, name: "Custom", [k]: e.target.value })} className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-border bg-transparent" />{label}
    </label>
  );
  return (
    <div className="mb-5 rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-semibold text-emerald-deep"><Palette className="h-4 w-4 text-primary" /> Website theme <span className="font-normal text-muted-foreground">· {theme.name}</span></p>
        <button type="button" onClick={() => onChange(defaultTheme(category))} disabled={isDefault} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-emerald-deep transition hover:border-primary disabled:opacity-50"><RotateCcw className="h-4 w-4" /> Reset Theme</button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {themes[category].map((t) => {
          const on = t.a === theme.a && t.b === theme.b;
          return (
            <button key={t.name} type="button" aria-pressed={on} onClick={() => onChange(t)} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition ${on ? "border-primary bg-accent text-primary" : "border-border text-emerald-deep hover:border-primary"}`}>
              <span className="flex shrink-0"><span className="h-5 w-5 rounded-full border border-black/10" style={{ background: t.a }} /><span className="-ml-2 h-5 w-5 rounded-full border border-black/10" style={{ background: t.b }} /></span>{t.name}
            </button>
          );
        })}
        <div className="flex flex-wrap gap-4 sm:ml-auto">{color("Main color", "a")}{color("Background", "b")}</div>
      </div>
    </div>
  );
}
