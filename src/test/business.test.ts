import { describe, expect, it } from "vitest";
import { buildSiteHtml, validateBusiness } from "@/lib/business";

const ok = { name: "Rosa Bakes", category: "Bakery", description: "Small family bakery making sourdough daily.", address: "12 MG Road, Pune", phone: "+91 98765 43210", services: "Sourdough, Cakes" };

describe("business form", () => {
  it("requires every field", () => {
    const r = validateBusiness({ name: "", category: "", description: "", address: "", phone: "", services: "" });
    expect(r.data).toBeNull();
    expect(Object.keys(r.errors).sort()).toEqual(["address", "category", "description", "name", "phone", "services"]);
  });
  it("rejects an invalid phone", () => {
    expect(validateBusiness({ ...ok, phone: "abc" }).errors.phone).toBeDefined();
  });
  it("accepts valid details and escapes them in the site", () => {
    const r = validateBusiness({ ...ok, name: "<b>Rosa</b>" });
    expect(r.data).not.toBeNull();
    const html = buildSiteHtml(r.data!);
    expect(html).toContain("&lt;b&gt;Rosa&lt;/b&gt;");
    expect(html).toContain("<li>Cakes</li>");
  });
});

describe("site customization", () => {
  const b = validateBusiness(ok).data!;
  it("uses the chosen theme colors", () => {
    expect(buildSiteHtml(b, { theme: { name: "X", a: "#123456", b: "#abcdef" } })).toContain("#123456");
  });
  it("shows uploaded logo and photos, and drops non-image data", () => {
    const px = "data:image/png;base64,iVBORw0KGgo=";
    const html = buildSiteHtml(b, { logo: px, photos: [px, "javascript:alert(1)"] });
    expect(html).toContain("Gallery");
    expect(html).not.toContain("javascript:");
  });
});
