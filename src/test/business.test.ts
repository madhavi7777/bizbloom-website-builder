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
