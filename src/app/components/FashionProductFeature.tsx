import Image from "next/image";
import Link from "next/link";
import { Globe, Tablet, Monitor, Hand } from "lucide-react";
import { fashionAssets } from "../data/lotusFashionAI";

const highlights = [
  { icon: Globe, title: "E-Commerce Integration", text: "Enable virtual try-on directly on your online store." },
  { icon: Tablet, title: "Tablet-Based Solution", text: "Portable and convenient AI-powered shopping assistance." },
  { icon: Monitor, title: "Non-Touch AI Standee", text: "Large-screen virtual fashion experiences for showrooms." },
  { icon: Hand, title: "Touchscreen AI Standee", text: "Interactive self-service virtual trial experiences." },
];

export function FashionProductFeature({ compact = false, ecommerce = false, touchscreen = false }: { compact?: boolean; ecommerce?: boolean; touchscreen?: boolean }) {
  return (
    <section className="bg-[#f4f9f7] py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <Image src={touchscreen ? fashionAssets.touchscreenShowcase : fashionAssets.illustration} alt={touchscreen ? "Illustrative touchscreen saree virtual try-on standee" : "Illustrative concept of virtual try-on devices"} width={touchscreen ? 1448 : 1000} height={touchscreen ? 1086 : 760} unoptimized className="w-full rounded-3xl" />
          <p className="mt-2 text-xs text-slate-500">Illustrative concept, not a product photograph.</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Our AI Products</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#0B3C5D] md:text-4xl">{ecommerce ? "Virtual Try-On for Your Online Store" : compact ? "Explore Lotus Fashion AI" : "Introducing Lotus Fashion AI"}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">{ecommerce ? "Explore Lotus Fashion AI integration for online clothing stores, giving shoppers a way to visualise selected outfits before purchasing." : "Bring the convenience of virtual fashion trials to your showroom, boutique or e-commerce platform with intelligent AI-powered outfit visualisation."}</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl bg-white p-4 shadow-sm"><Icon className="mb-3 text-teal-700" size={23} /><h3 className="font-semibold text-[#0B3C5D]">{title}</h3><p className="mt-1 text-sm text-slate-600">{text}</p></div>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-3"><Link href={ecommerce ? "/lotus-fashion-ai#ecommerce" : "/lotus-fashion-ai"} className="rounded-full bg-[#0B3C5D] px-6 py-3 font-semibold text-white">Explore Product</Link><Link href="/lotus-fashion-ai#enquiry" className="rounded-full border border-[#0B3C5D] px-6 py-3 font-semibold text-[#0B3C5D]">Book a Demo</Link></div>
        </div>
      </div>
    </section>
  );
}
