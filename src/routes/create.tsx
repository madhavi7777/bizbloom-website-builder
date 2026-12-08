import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { BusinessForm } from "@/components/builder/BusinessForm";
import { SitePreview } from "@/components/builder/SitePreview";
import { defaultTheme, emptyDraft, type Theme, validateBusiness, type Business, type BusinessDraft } from "@/lib/business";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create your website — BizBloom" },
      { name: "description", content: "Enter your business details and BizBloom generates a professional website you can preview and download." },
      { property: "og:title", content: "Create your website — BizBloom" },
      { property: "og:description", content: "Generate a professional website for your local business in minutes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreatePage,
});

function CreatePage() {
  const [draft, setDraft] = useState<BusinessDraft>(emptyDraft);
  const [errors, setErrors] = useState<Partial<Record<keyof Business, string>>>({});
  const [site, setSite] = useState<Business | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);
  const [themeFor, setThemeFor] = useState("");
  const [logo, setLogo] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const submit = () => {
    const r = validateBusiness(draft);
    setErrors(r.errors);
    if (r.data) { const c = r.data.category; if (!theme || themeFor !== c) { setTheme(defaultTheme(c)); setThemeFor(c); } setSite(r.data); top(); }
    else document.getElementById(Object.keys(r.errors)[0] ?? "")?.focus();
  };
  return (
    <div className="min-h-screen bg-hero">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
            {site ? <>Your website is <em className="text-primary">ready</em></> : <>Tell us about your <em className="text-primary">business</em></>}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            {site ? "Preview it below, go back to make changes, or download it to put online." : "Fill in the details below and we'll build your website from them."}
          </p>
        </div>
        {site ? (
          <SitePreview business={site} theme={theme ?? defaultTheme(site.category)} onTheme={setTheme} logo={logo} photos={photos} onBack={() => { setSite(null); top(); }} />
        ) : (
          <BusinessForm draft={draft} logo={logo} photos={photos} onLogo={setLogo} onPhotos={setPhotos} errors={errors} onSubmit={submit} onChange={(k, v) => { setDraft((d) => ({ ...d, [k]: v })); if (errors[k]) setErrors((e) => { const n = { ...e }; delete n[k]; return n; }); }} />
        )}
      </main>
    </div>
  );
}
