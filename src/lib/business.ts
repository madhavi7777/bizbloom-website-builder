import { z } from "zod";

export const categories = ["Cafe", "Restaurant", "Bakery", "Salon", "Shop"] as const;

export const businessSchema = z.object({
  name: z.string().trim().min(1, "Please enter your business name.").max(80, "Keep the name under 80 characters."),
  category: z.enum(categories, { message: "Please choose a category." }),
  description: z.string().trim().min(20, "Tell visitors a little more — at least 20 characters.").max(600, "Keep the description under 600 characters."),
  address: z.string().trim().min(5, "Please enter your full address.").max(200, "Keep the address under 200 characters."),
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/, "Please enter a valid phone number, e.g. +91 98765 43210."),
  services: z.string().trim().min(2, "Add at least one service or product.").max(800, "Keep this list under 800 characters."),
});

export type Business = z.infer<typeof businessSchema>;
export type BusinessDraft = { [K in keyof Business]: string };
export const emptyDraft: BusinessDraft = { name: "", category: "", description: "", address: "", phone: "", services: "" };

export function validateBusiness(draft: BusinessDraft) {
  const r = businessSchema.safeParse(draft);
  if (r.success) return { data: r.data, errors: {} as Partial<Record<keyof Business, string>> };
  const errors: Partial<Record<keyof Business, string>> = {};
  for (const issue of r.error.issues) {
    const key = issue.path[0] as keyof Business;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { data: null, errors };
}

export function splitServices(s: string) {
  return s.split(/[\n,]/).map((x) => x.trim()).filter(Boolean);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

export type Theme = { name: string; a: string; b: string };
export type SiteExtras = { theme?: Theme; logo?: string; photos?: string[] };

export const themes: Record<Business["category"], Theme[]> = {
  Cafe: [{ name: "Espresso", a: "#6b4226", b: "#f6efe6" }, { name: "Matcha", a: "#4f6b3a", b: "#f1f5ea" }, { name: "Mocha Night", a: "#3b2f2f", b: "#efe9e4" }],
  Restaurant: [{ name: "Terracotta", a: "#9a2f1f", b: "#fbf3ec" }, { name: "Olive Grove", a: "#5a5f2a", b: "#f6f5ea" }, { name: "Midnight", a: "#1f2a44", b: "#eef1f7" }],
  Bakery: [{ name: "Golden Crust", a: "#b5652b", b: "#fdf5e8" }, { name: "Strawberry", a: "#b23a5a", b: "#fdf0f3" }, { name: "Vanilla Sky", a: "#4a6c8c", b: "#f2f6fa" }],
  Salon: [{ name: "Plum", a: "#7a3e6c", b: "#fbf1f6" }, { name: "Rose Gold", a: "#a8605a", b: "#fbf2ef" }, { name: "Charcoal", a: "#2e2e33", b: "#f2f2f4" }],
  Shop: [{ name: "Emerald", a: "#0f6b4f", b: "#f2f8f4" }, { name: "Ocean", a: "#1d5f8a", b: "#eef5fa" }, { name: "Amber", a: "#a0621a", b: "#fcf5ea" }],
};
export const defaultTheme = (c: Business["category"]) => themes[c][0]!;
const hex = (s: string) => (/^#[0-9a-fA-F]{6}$/.test(s) ? s : "#333333");
const img = (s: string) => (/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "");

const palettes: Record<Business["category"], { a: string; b: string; tag: string }> = {
  Cafe: { a: "#6b4226", b: "#f6efe6", tag: "Freshly brewed, every day" },
  Restaurant: { a: "#9a2f1f", b: "#fbf3ec", tag: "Good food, warm welcome" },
  Bakery: { a: "#b5652b", b: "#fdf5e8", tag: "Baked fresh with care" },
  Salon: { a: "#7a3e6c", b: "#fbf1f6", tag: "Look good, feel great" },
  Shop: { a: "#0f6b4f", b: "#f2f8f4", tag: "Quality you can count on" },
};

export function buildSiteHtml(b: Business, x: SiteExtras = {}) {
  const t = x.theme ?? defaultTheme(b.category);
  const p = { a: hex(t.a), b: hex(t.b), tag: palettes[b.category].tag };
  const logo = x.logo ? img(x.logo) : "";
  const photos = (x.photos ?? []).map(img).filter(Boolean);
  const gallery = photos.length ? `<section><div class="w"><h2>Gallery</h2><div class="g">${photos.map((u, i) => `<img src="${u}" alt="${esc(b.name)} photo ${i + 1}">`).join("")}</div></div></section>` : "";
  const services = splitServices(b.services).map((s) => `<li>${esc(s)}</li>`).join("");
  const tel = b.phone.replace(/[^\d+]/g, "");
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(b.name)} — ${b.category}</title><meta name="description" content="${esc(b.description.slice(0, 155))}">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{font-family:Inter,system-ui,sans-serif;color:#222;background:#fff;line-height:1.6}
h1,h2{font-family:Fraunces,Georgia,serif;line-height:1.15}.w{max-width:1000px;margin:auto;padding:0 22px}
nav{position:sticky;top:0;background:#fffe;backdrop-filter:blur(8px);border-bottom:1px solid #eee}nav .w{display:flex;justify-content:space-between;align-items:center;height:62px;gap:12px}
nav b{font-family:Fraunces,serif;font-size:20px;color:${p.a};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}nav a.btn{padding:8px 18px;font-size:14px}
.btn{display:inline-block;background:${p.a};color:#fff;text-decoration:none;border-radius:999px;padding:13px 28px;font-weight:600}
header{background:${p.b};padding:90px 0 80px;text-align:center}header small{color:${p.a};font-weight:600;letter-spacing:.12em;text-transform:uppercase}
header h1{font-size:clamp(34px,6vw,58px);margin:14px 0}header p{max-width:620px;margin:0 auto 30px;color:#555;font-size:18px}
section{padding:70px 0}h2{font-size:32px;margin-bottom:24px;text-align:center}ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
li{background:${p.b};border-radius:16px;padding:20px;font-weight:600;border-left:4px solid ${p.a}}.c{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.card{border:1px solid #eee;border-radius:18px;padding:24px}.card span{font-size:13px;color:#777;text-transform:uppercase;letter-spacing:.08em}.card a,.card p{display:block;margin-top:6px;color:#222;font-weight:600;text-decoration:none;font-size:17px}
nav .l{display:flex;align-items:center;gap:10px;min-width:0}nav img{height:38px;width:38px;object-fit:cover;border-radius:10px}header img.logo{height:96px;width:96px;object-fit:cover;border-radius:24px;margin-bottom:18px}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.g img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;display:block}
footer{background:#1d1d1d;color:#bbb;text-align:center;padding:26px;font-size:14px}</style></head><body>
<nav><div class="w"><div class="l">${logo ? `<img src="${logo}" alt="">` : ""}<b>${esc(b.name)}</b></div><a class="btn" href="tel:${tel}">Call us</a></div></nav>
<header><div class="w">${logo ? `<img class="logo" src="${logo}" alt="${esc(b.name)} logo"><br>` : ""}<small>${b.category} · ${p.tag}</small><h1>${esc(b.name)}</h1><p>${esc(b.description)}</p><a class="btn" href="#contact">Visit or call us</a></div></header>
<section><div class="w"><h2>${b.category === "Salon" ? "Our services" : "What we offer"}</h2><ul>${services}</ul></div></section>${gallery}
<section id="contact" style="background:${p.b}"><div class="w"><h2>Find us</h2><div class="c">
<div class="card"><span>Phone</span><a href="tel:${tel}">${esc(b.phone)}</a></div>
<div class="card"><span>Address</span><a href="${map}" target="_blank" rel="noopener">${esc(b.address)}</a></div></div></div></section>
<footer>© ${new Date().getFullYear()} ${esc(b.name)}</footer></body></html>`;
}
