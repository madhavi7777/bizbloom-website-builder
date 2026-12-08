import { Sparkles } from "lucide-react";
import { ImageUploads } from "./ImageUploads";
import { categories, type Business, type BusinessDraft } from "@/lib/business";

type Props = {
  draft: BusinessDraft;
  errors: Partial<Record<keyof Business, string>>;
  onChange: (key: keyof BusinessDraft, value: string) => void;
  onSubmit: () => void;
  logo: string;
  photos: string[];
  onLogo: (v: string) => void;
  onPhotos: (v: string[]) => void;
};

const input = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/20";

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-emerald-deep">{label} <span className="text-primary">*</span></label>
      {children}
      {error ? <p id={`${id}-err`} className="mt-1.5 text-sm text-destructive">{error}</p> : hint ? <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function BusinessForm({ draft, errors, onChange, onSubmit, logo, photos, onLogo, onPhotos }: Props) {
  const a = (k: keyof Business) => ({ id: k, value: draft[k], "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(k, e.target.value) });
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="animate-rise rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Business name" error={errors.name}><input {...a("name")} className={input} placeholder="Your business name" /></Field>
        <Field id="category" label="Business category" error={errors.category}>
          <select {...a("category")} className={input}>
            <option value="">Choose a category</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="description" label="Business description" hint="What makes your business special? (20–600 characters)" error={errors.description}>
            <textarea {...a("description")} rows={4} className={input} />
          </Field>
        </div>
        <Field id="address" label="Address" error={errors.address}><input {...a("address")} className={input} autoComplete="street-address" /></Field>
        <Field id="phone" label="Phone number" error={errors.phone}><input {...a("phone")} type="tel" className={input} autoComplete="tel" /></Field>
        <div className="sm:col-span-2">
          <Field id="services" label="Services or products" hint="One per line, or separated by commas." error={errors.services}>
            <textarea {...a("services")} rows={4} className={input} />
          </Field>
        </div>
        <ImageUploads logo={logo} photos={photos} onLogo={onLogo} onPhotos={onPhotos} />
      </div>
      <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-emerald-deep sm:w-auto">
        <Sparkles className="h-5 w-5" /> Generate Website
      </button>
    </form>
  );
}
