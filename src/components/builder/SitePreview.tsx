import { ArrowLeft, Download, Monitor, Smartphone } from "lucide-react";
import { useMemo, useState } from "react";
import { buildSiteHtml, type Business, type SiteExtras, type Theme } from "@/lib/business";
import { ThemePicker } from "./ThemePicker";

export function SitePreview({ business, theme, onTheme, logo, photos, onBack }: { business: Business; theme: Theme; onTheme: (t: Theme) => void; logo: string; photos: string[]; onBack: () => void }) {
  const html = useMemo(() => { const x: SiteExtras = { theme, photos }; if (logo) x.logo = logo; return buildSiteHtml(business, x); }, [business, theme, logo, photos]);
  const [mobile, setMobile] = useState(false);
  const download = () => {
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${business.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "website"}.html`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5";
  return (
    <div className="animate-rise">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button onClick={onBack} className={`${btn} border border-border bg-card text-emerald-deep`}><ArrowLeft className="h-4 w-4" /> Back to Edit</button>
        <div className="flex gap-3">
          <div className="hidden rounded-full border border-border bg-card p-1 md:flex">
            <button aria-label="Desktop view" aria-pressed={!mobile} onClick={() => setMobile(false)} className={`rounded-full p-2 ${!mobile ? "bg-accent text-primary" : "text-muted-foreground"}`}><Monitor className="h-4 w-4" /></button>
            <button aria-label="Phone view" aria-pressed={mobile} onClick={() => setMobile(true)} className={`rounded-full p-2 ${mobile ? "bg-accent text-primary" : "text-muted-foreground"}`}><Smartphone className="h-4 w-4" /></button>
          </div>
          <button onClick={download} className={`${btn} flex-1 bg-primary text-primary-foreground shadow-soft hover:bg-emerald-deep`}><Download className="h-4 w-4" /> Download Website</button>
        </div>
      </div>
      <ThemePicker category={business.category} theme={theme} onChange={onTheme} />
      <div className={`mx-auto overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-soft transition-all ${mobile ? "max-w-[400px]" : "max-w-full"}`}>
        <iframe title={`${business.name} website preview`} srcDoc={html} sandbox="allow-popups" className="h-[70vh] w-full rounded-2xl bg-white" />
      </div>
    </div>
  );
}
