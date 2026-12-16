import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Check, CheckCircle2, Hand, Layers, MessageCircle, Monitor, Search, Shirt, ShoppingBag, Sparkles, Tablet, Globe, Users, Store, Palette } from "lucide-react";
import { fashionAssets, fashionCategories, fashionCategoryImages, fashionFaq, solutions } from "../data/lotusFashionAI";
import { EnquiryLink } from "./EnquiryLink";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "text-3xl font-semibold text-[#0B3C5D] md:text-4xl";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B3C5D] px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-800";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-full border border-[#0B3C5D] px-6 py-3 font-semibold text-[#0B3C5D] transition-colors hover:bg-teal-50";

const solutionImages: Partial<Record<(typeof solutions)[number]["id"], { src: string; alt: string; width: number; height: number }>> = {
  ecommerce: { src: fashionAssets.ecommerceShowcase, alt: "Illustrative e-commerce virtual try-on showcase featuring an emerald saree", width: 1448, height: 1086 },
  tablet: { src: fashionAssets.tabletShowcase, alt: "Illustrative tablet virtual try-on showcase featuring a saree", width: 1448, height: 1086 },
  "non-touch": { src: fashionAssets.nonTouchShowcase, alt: "Illustrative non-touch saree virtual try-on kiosk with keyboard and mouse", width: 1448, height: 1086 },
  touchscreen: { src: fashionAssets.touchscreenShowcase, alt: "Illustrative touchscreen saree virtual try-on standee", width: 1448, height: 1086 },
};

export function FashionHero() {
  return <section className="bg-[#eef7f4] py-16 md:py-24"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
    <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">AI-powered virtual try-on technology</p><h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B3C5D] sm:text-5xl lg:text-6xl">Lotus Fashion AI</h1><p className="mt-4 text-2xl text-teal-800">Try Virtually. Shop Confidently.</p><p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">Transform the way your customers experience fashion. Lotus Prime Digital Solutions brings AI-powered virtual outfit visualisation to textile showrooms, boutiques, fashion brands and e-commerce businesses.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link className={primary} href="/lotus-fashion-ai#enquiry">Book a Live Demo <ArrowRight size={18} /></Link><Link className={secondary} href="/lotus-fashion-ai#solutions">Explore Solutions</Link><Link className={secondary} href="/lotus-fashion-ai#partnership">Become a Business Partner</Link></div>
      <div className="mt-8 flex flex-wrap gap-2">{["E-Commerce", "Tablet", "Non-Touch", "Touchscreen"].map((item) => <span key={item} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-teal-800">{item}</span>)}</div>
    </div><div><Image src={fashionAssets.heroShowcase} alt="Lotus Fashion AI virtual try-on showcase featuring tablet, digital standees and e-commerce integration" width={1122} height={1402} priority unoptimized className="h-auto w-full rounded-3xl shadow-xl" /><p className="mt-2 text-xs text-slate-600">Illustrative showcase. Actual devices and experiences may differ.</p></div>
  </div></section>;
}

export function FashionSolutions() {
  const icons = [Globe, Tablet, Monitor, Hand];
  return <section id="solutions" className="scroll-mt-32 py-20"><div className={wrap}>
    <div className="mx-auto mb-14 max-w-3xl text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Designed for your business</p><h2 className={`${heading} mt-3`}>One AI Platform. Four Flexible Solutions.</h2><p className="mt-4 text-slate-600">Choose the right virtual try-on experience for your business, showroom size and customer requirements.</p></div>
    <div className="space-y-8">{solutions.map((solution, index) => {
      const Icon = icons[index];
      const image = solutionImages[solution.id];
      return <article id={solution.id} key={solution.id} className="scroll-mt-32 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col justify-center bg-[#e8f4ef] p-6 sm:p-10"><div className="mb-5 flex items-center gap-3 text-teal-800"><Icon size={28} /><span className="text-sm font-semibold uppercase tracking-wider">{solution.name}</span></div><Image src={image?.src ?? fashionAssets.illustration} alt={image?.alt ?? `Illustrative concept for ${solution.name}`} width={image?.width ?? 1000} height={image?.height ?? 760} unoptimized className="h-auto w-full rounded-2xl" /><p className="mt-2 text-xs text-slate-600">{image ? "Illustrative example; actual results may differ." : "Illustrative concept; actual product may differ."}</p></div>
        <div className="p-6 sm:p-10"><h3 className="text-2xl font-semibold text-[#0B3C5D]">{solution.title}</h3><p className="mt-2 font-medium text-teal-800">{solution.tagline}</p><p className="mt-4 leading-relaxed text-slate-600">{solution.description}</p><ul className="mt-6 grid gap-2 sm:grid-cols-2">{solution.features.map((feature) => <li key={feature} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 shrink-0 text-teal-700" size={17} />{feature}</li>)}</ul><p className="mt-6 text-sm text-slate-600"><strong className="text-[#0B3C5D]">Ideal for:</strong> {solution.ideal}.</p><EnquiryLink className={`${primary} mt-6`} solution={solution.name} purpose="Book a Live Demo">{solution.cta} <ArrowRight size={18} /></EnquiryLink></div>
      </article>;
    })}</div>
  </div></section>;
}

export function FashionHowItWorks() {
  const steps = [
    { icon: Shirt, title: "Select Your Favourite Outfit", text: "Browse the available digital fashion catalogue." },
    { icon: Camera, title: "Capture or Upload a Photo", text: "Take a photograph using the camera or upload an existing photograph." },
    { icon: Sparkles, title: "AI-Powered Processing", text: "Our AI solution generates a personalised virtual outfit preview." },
    { icon: Search, title: "View and Explore", text: "Visualise different styles, colours and designs." },
    { icon: ShoppingBag, title: "Choose and Purchase", text: "Shortlist preferred outfits and continue shopping." },
  ];
  return <section className="bg-[#f4f9f7] py-20"><div className={wrap}><h2 className={`${heading} text-center`}>Experience Virtual Fashion in Five Simple Steps</h2><ol className="mt-12 grid gap-5 md:grid-cols-5">{steps.map(({ icon: Icon, title, text }, index) => <li key={title} className="rounded-2xl bg-white p-5"><div className="flex items-center justify-between"><Icon className="text-teal-700" /><span className="text-sm font-bold text-slate-400">0{index + 1}</span></div><h3 className="mt-5 font-semibold text-[#0B3C5D]">{title}</h3><p className="mt-2 text-sm text-slate-600">{text}</p></li>)}</ol><p className="mt-8 text-center text-sm text-slate-600">AI-generated previews are for visual reference. Actual garment fit, colour, texture and appearance may vary.</p></div></section>;
}

export function FashionCategories() {
  return <section className="py-20"><div className={wrap}><h2 className={`${heading} text-center`}>Designed for Diverse Fashion Collections</h2><p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">Explore possibilities for your collection. Contact us to discuss compatibility for each category.</p><div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{fashionCategories.map((category, index) => <div key={category} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-transform hover:-translate-y-1 motion-reduce:transform-none"><div className={`relative mb-4 flex h-24 items-center justify-center overflow-hidden rounded-xl ${index % 2 ? "bg-[#f5e9e3]" : "bg-[#dfefea]"}`}>{fashionCategoryImages[category] ? <Image src={fashionCategoryImages[category]} alt="" fill unoptimized sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover" /> : <Shirt aria-hidden="true" size={42} className="text-teal-800" />}</div><h3 className="font-semibold text-[#0B3C5D]">{category}</h3><p className="mt-1 text-xs text-slate-600">Contact us to discuss compatibility.</p></div>)}</div></div></section>;
}

const benefits = [
  ["Enhanced Customer Engagement", "Make shopping more interactive and personalised."],
  ["Reduced Trial Room Dependency", "Help customers shortlist garments before physical trials."],
  ["Better Product Discovery", "Showcase more designs and collections digitally."],
  ["Improved Purchase Confidence", "Help customers visualise their preferred styles."],
  ["Modern Showroom Experience", "Differentiate your retail business through AI technology."],
  ["Enhanced Online Shopping", "Bring virtual try-on experiences to online shoppers."],
  ["Flexible Deployment", "Choose between website integration, tablets and digital standees."],
  ["Customised Business Branding", "Create a shopping experience aligned with your business identity."],
];
export function FashionBenefits() {
  const icons = [Users, Store, Search, Sparkles, Monitor, ShoppingBag, Layers, Palette];
  return <section className="bg-[#0B3C5D] py-20 text-white"><div className={wrap}><h2 className="text-center text-3xl font-semibold md:text-4xl">Why Businesses Choose Lotus Fashion AI</h2><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(([title, text], index) => { const Icon = icons[index]; return <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6"><Icon className="text-teal-300" /><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm text-white/80">{text}</p></div>; })}</div></div></section>;
}

const comparison = [
  ["AI Virtual Try-On", "Yes", "Yes", "Yes", "Yes"], ["Digital Catalogue", "Yes", "Yes", "Yes", "Yes"],
  ["Website Integration", "Yes", "Not applicable", "Not applicable", "Not applicable"],
  ["Camera-Based Capture", "Configuration-dependent", "Yes", "Yes", "Yes"],
  ["Photo Upload", "Yes", "Configuration-dependent", "Configuration-dependent", "Configuration-dependent"],
  ["Touch Interaction", "Device-dependent", "Yes", "Not included", "Yes"],
  ["Mouse and Keyboard Operation", "Device-dependent", "Optional", "Yes", "Optional"],
  ["Portability", "Device-dependent", "Yes", "Not portable", "Not portable"],
  ["Large Display", "Device-dependent", "Not included", "Yes", "Yes"],
  ["Self-Service Capability", "Yes", "Assisted", "Configuration-dependent", "Yes"],
  ["Business Branding", "Available", "Available", "Available", "Available"],
  ["Suitable Business Type", "Online stores", "Boutiques", "Showrooms", "Retail chains"],
];
export function FashionComparison() {
  return <section className="py-20"><div className={wrap}><h2 className={`${heading} text-center`}>Find the Right Solution for Your Business</h2><p className="mt-4 text-center text-slate-600">Features and integrations depend on your requirements and configuration.</p><div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200" role="region" aria-label="Solution comparison" tabIndex={0}><table className="w-full min-w-[800px] border-collapse text-left text-sm"><thead className="bg-[#0B3C5D] text-white"><tr>{["Features", "E-Commerce", "Tablet", "Non-Touch Standee", "Touchscreen Standee"].map((item) => <th key={item} scope="col" className="p-4">{item}</th>)}</tr></thead><tbody>{comparison.map(([label, ...values]) => <tr key={label} className="border-t border-slate-200"><th scope="row" className="p-4 font-medium text-[#0B3C5D]">{label}</th>{values.map((value, i) => <td key={i} className="p-4 text-slate-700">{value === "Yes" ? <span className="inline-flex items-center gap-1"><Check size={16} className="text-teal-700" /> Yes</span> : value}</td>)}</tr>)}<tr className="border-t border-slate-200"><th scope="row" className="p-4">Enquiry</th>{solutions.map((solution) => <td key={solution.id} className="p-4"><EnquiryLink className="font-semibold text-teal-800 underline" solution={solution.name} purpose="Product Purchase">Enquire Now</EnquiryLink></td>)}</tr></tbody></table></div><p className="mt-2 text-xs text-slate-600">Scroll horizontally to compare all solutions.</p></div></section>;
}

export function FashionPartnership() {
  const cards = ["Reseller Opportunities", "Distributor Partnerships", "Regional Business Partnerships", "Bulk and Corporate Orders", "Multi-Showroom Deployments", "E-Commerce Technology Partnerships", "Hardware Integration Partnerships", "Retail Technology Collaborations"];
  return <section id="partnership" className="scroll-mt-32 bg-[#f4f9f7] py-20"><div className={wrap}><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Become a Lotus Fashion AI Business Partner</p><h2 className={`${heading} mt-3`}>Let&apos;s Grow Together</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-600">Lotus Prime Digital Solutions welcomes businesses, technology providers, distributors and entrepreneurs interested in bringing AI-powered virtual try-on solutions to new markets. Explore opportunities to deliver innovative fashion retail experiences across different regions.</p><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards.map((card) => <div key={card} className="rounded-2xl bg-white p-5 font-semibold text-[#0B3C5D] shadow-sm"><Users size={22} className="mb-4 text-teal-700" />{card}</div>)}</div><div className="mt-8 flex flex-wrap gap-3"><EnquiryLink className={primary} purpose="Reseller Partnership">Become a Partner</EnquiryLink><EnquiryLink className={secondary} purpose="B2B Business Enquiry">Discuss B2B Opportunities</EnquiryLink><EnquiryLink className={secondary} purpose="Bulk Order">Request Bulk Order Information</EnquiryLink></div><p className="mt-5 text-sm text-slate-600">Partnership opportunities are subject to business evaluation and mutually agreed terms.</p></div></section>;
}

export function FashionFAQ() {
  return <section className="py-20"><div className={`${wrap} max-w-4xl`}><h2 className={`${heading} text-center`}>Frequently Asked Questions</h2><div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200">{fashionFaq.map(([question, answer]) => <details key={question} className="group p-5"><summary className="cursor-pointer font-semibold text-[#0B3C5D]">{question}</summary><p className="mt-3 leading-relaxed text-slate-600">{answer}</p></details>)}</div></div></section>;
}

const whatsappMessage = "Hello Lotus Prime Digital Solutions, I am interested in Lotus Fashion AI virtual try-on solutions. Please share more details and arrange a demonstration.";
const whatsapp = `https://wa.me/919363070456?text=${encodeURIComponent(whatsappMessage)}`;
export function FashionFloatingActions() {
  return <><a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Enquire about Lotus Fashion AI on WhatsApp" className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#087e62] text-white shadow-lg sm:bottom-24 sm:right-6"><MessageCircle size={23} /></a><div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg sm:hidden"><Link href="/lotus-fashion-ai#enquiry" className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#0B3C5D] px-3 text-sm font-semibold text-white">Book a Demo</Link><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-teal-700 px-3 text-sm font-semibold text-teal-800">WhatsApp Enquiry</a></div></>;
}
