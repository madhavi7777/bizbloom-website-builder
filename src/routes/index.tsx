import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { CallToAction } from "@/components/landing/CallToAction";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BizBloom — Your Business Deserves to Bloom Online" },
      { name: "description", content: "BizBloom is an AI-powered website builder that helps small local businesses launch beautiful websites in minutes." },
      { property: "og:title", content: "BizBloom — Your Business Deserves to Bloom Online" },
      { property: "og:description", content: "AI-powered websites for small local businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <CallToAction />
      </main>
    </div>
  );
}
