import type { Metadata } from "next";
import { Suspense } from "react";
import { existsSync } from "node:fs";
import path from "node:path";
import { fashionAssets, fashionExamples, fashionFaq } from "../data/lotusFashionAI";
import { FashionEnquiryForm } from "./FashionEnquiryForm";
import { FashionBeforeAfter, FashionDemoVideo } from "./FashionMedia";
import { FashionBenefits, FashionCategories, FashionComparison, FashionFAQ, FashionFloatingActions, FashionHero, FashionHowItWorks, FashionPartnership, FashionSolutions } from "./FashionSections";

const canonical = "https://lotusprimedigitalsolutions.com/lotus-fashion-ai";
const title = "Lotus Fashion AI | AI Virtual Try-On & Digital Standee";
const description = "Explore AI virtual try-on solutions for textile showrooms, boutiques and e-commerce stores. Choose tablet, non-touch or touchscreen AI standees. Book a demo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["AI Digital Standee India", "AI Virtual Trial Room", "AI Standee for Textile Shops", "Saree Virtual Try-On", "AI Fashion Mirror", "Virtual Dressing Room", "AI Clothing Try-On Kiosk", "AI Standee Bangalore", "AI Standee Chennai", "AI Standee Tamil Nadu", "AI Standee Karnataka", "Virtual Try-On for E-Commerce", "AI Virtual Try-On for Boutiques", "Interactive Fashion Display", "AI Shopping Experience"],
  alternates: { canonical },
  openGraph: { type: "website", title, description, url: canonical, images: [{ url: `https://lotusprimedigitalsolutions.com${fashionAssets.socialImage}`, alt: "Lotus Prime Digital Solutions" }] },
  twitter: { card: "summary_large_image", title, description, images: [`https://lotusprimedigitalsolutions.com${fashionAssets.socialImage}`] },
};

const structuredData = [
  { "@context": "https://schema.org", "@type": "Service", name: "Lotus Fashion AI", serviceType: "AI virtual try-on", description, provider: { "@type": "Organization", name: "Lotus Prime Digital Solutions", url: "https://lotusprimedigitalsolutions.com" }, areaServed: "India", url: canonical },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://lotusprimedigitalsolutions.com/" }, { "@type": "ListItem", position: 2, name: "Lotus Fashion AI", item: canonical }] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: fashionFaq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
];

export default function LotusFashionAIPage() {
  const assetExists = (asset: string) => existsSync(path.join(process.cwd(), "public", asset.replace(/^\//, "")));
  const examples = fashionExamples.filter((example) => [example.original, example.garment, example.result].every(assetExists));
  const hasVideo = assetExists(fashionAssets.video) && assetExists(fashionAssets.videoPoster);
  return <div className="pt-28 pb-20 sm:pb-0">
    {structuredData.map((data) => <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />)}
    <FashionHero />
    <FashionSolutions />
    <FashionHowItWorks />
    {examples.length > 0 && <FashionBeforeAfter examples={examples} />}
    <FashionCategories />
    <FashionBenefits />
    <FashionComparison />
    {hasVideo && <FashionDemoVideo />}
    <FashionPartnership />
    <FashionFAQ />
    <Suspense fallback={<div id="enquiry" className="min-h-32 scroll-mt-32" />}><FashionEnquiryForm /></Suspense>
    <FashionFloatingActions />
  </div>;
}
