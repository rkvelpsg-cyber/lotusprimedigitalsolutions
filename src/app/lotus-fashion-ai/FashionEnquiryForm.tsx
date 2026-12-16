"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { businessTypes, enquiryPurposes, regions, solutionOptions } from "../data/lotusFashionAI";
import { buildEnquiryMessage, localDate, whatsappUrl, type FashionEnquiry } from "./whatsappEnquiry";

const fieldClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600";
const labelClass = "block text-sm font-medium text-[#0B3C5D] mb-2";

export function FashionEnquiryForm() {
  const params = useSearchParams();
  const solutionParam = params.get("solution");
  const purposeParam = params.get("purpose");
  const [selected, setSelected] = useState<string[]>([]);
  const [purpose, setPurpose] = useState("");
  const [solutionError, setSolutionError] = useState(false);
  const [readyMessage, setReadyMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(localDate());
  }, []);

  useEffect(() => {
    if (solutionParam && solutionOptions.includes(solutionParam)) setSelected([solutionParam]);
    if (purposeParam && enquiryPurposes.includes(purposeParam)) setPurpose(purposeParam);
    setReadyMessage("");
  }, [solutionParam, purposeParam]);

  useEffect(() => {
    const preselect = (event: Event) => {
      const { solution, purpose: selectedPurpose } = (event as CustomEvent<{ solution?: string; purpose?: string }>).detail;
      if (solution && solutionOptions.includes(solution)) setSelected([solution]);
      if (selectedPurpose && enquiryPurposes.includes(selectedPurpose)) setPurpose(selectedPurpose);
      setSolutionError(false);
      setReadyMessage("");
    };
    window.addEventListener("fashion-enquiry", preselect);
    return () => window.removeEventListener("fashion-enquiry", preselect);
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (!selected.length) {
      setSolutionError(true);
      document.getElementById("fashion-solutions")?.focus();
      return;
    }
    const form = event.currentTarget;
    const values = new FormData(form);
    const get = (name: string) => String(values.get(name) || "").trim();
    const dateInput = form.elements.namedItem("demoDate") as HTMLInputElement;
    if (get("demoDate") && get("demoDate") < localDate()) {
      dateInput.setCustomValidity("Please select today or a future date.");
      dateInput.reportValidity();
      return;
    }
    const phone = get("mobile");
    const phoneInput = form.elements.namedItem("mobile") as HTMLInputElement;
    if (!/^\+[1-9][0-9 ()-]*$/.test(phone) || phone.replace(/\D/g, "").length < 8 || phone.replace(/\D/g, "").length > 15) {
      phoneInput.setCustomValidity("Enter an international number with country code and 8 to 15 digits.");
      phoneInput.reportValidity();
      return;
    }
    const enquiry: FashionEnquiry = {
      fullName: get("fullName"), businessName: get("businessName"), mobile: phone,
      email: get("email"), city: get("city"), region: get("region"), businessType: get("businessType"),
      solutions: selected, purpose: get("purpose"), quantity: get("quantity"), demoDate: get("demoDate"),
      website: get("website"), requirements: get("requirements"),
    };
    const message = buildEnquiryMessage(enquiry);
    setReadyMessage(message);
    setStatus("Your enquiry is ready. Please press Send in WhatsApp to complete your enquiry.");
    setBusy(true);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    window.setTimeout(() => setBusy(false), 2000);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(readyMessage);
      setStatus("Enquiry details copied. Please paste them into WhatsApp and press Send.");
    } catch {
      setStatus("Could not copy automatically. Use Open WhatsApp or select and copy the enquiry details below.");
    }
  }

  return (
    <section id="enquiry" className="scroll-mt-32 bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700">Start a conversation</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#0B3C5D] md:text-4xl">Interested in Lotus Fashion AI?</h2>
          <p className="mt-4 text-slate-600">Tell us about your business requirements. Our team will connect with you to arrange a demonstration or discuss a customised solution.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <aside className="h-fit rounded-3xl bg-[#0B3C5D] p-8 text-white">
            <h3 className="text-2xl font-semibold">Let&apos;s find your fit.</h3>
            <p className="mt-4 text-white/85">From a boutique tablet to a multi-showroom deployment, tell us what you have in mind.</p>
            <a className="mt-8 flex items-center gap-3 break-all" href="tel:+919363070456"><Phone size={20} /> +91 93630 70456</a>
            <a className="mt-4 flex items-center gap-3 break-all" href="mailto:info@lotusprimedigitalsolutions.com"><Mail size={20} /> info@lotusprimedigitalsolutions.com</a>
            <p className="mt-6 text-sm text-white/75">Whitefield, Bangalore, Karnataka, India</p>
          </aside>
          <form onSubmit={submit} onChange={() => setReadyMessage("")} className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className={labelClass}>Full Name *<input className={`${fieldClass} mt-2`} name="fullName" required pattern=".*\S.*" title="Enter your name." maxLength={120} autoComplete="name" /></label>
              <label className={labelClass}>Business or Company Name *<input className={`${fieldClass} mt-2`} name="businessName" required pattern=".*\S.*" title="Enter your business name." maxLength={150} autoComplete="organization" /></label>
              <label className={labelClass}>Mobile / WhatsApp Number *<input className={`${fieldClass} mt-2`} name="mobile" type="tel" defaultValue="+91" required autoComplete="tel" onChange={(e) => e.currentTarget.setCustomValidity("")} /></label>
              <label className={labelClass}>Email Address <span className="font-normal">(optional)</span><input className={`${fieldClass} mt-2`} name="email" type="email" autoComplete="email" /></label>
              <label className={labelClass}>City *<input className={`${fieldClass} mt-2`} name="city" required pattern=".*\S.*" title="Enter your city." maxLength={100} autoComplete="address-level2" /></label>
              <label className={labelClass}>State / Region *<select className={`${fieldClass} mt-2`} name="region" required defaultValue=""><option value="">Select a state or region</option>{regions.map((region) => <option key={region}>{region}</option>)}</select></label>
              <label className={labelClass}>Business Type *<select className={`${fieldClass} mt-2`} name="businessType" required defaultValue=""><option value="">Select business type</option>{businessTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
              <label className={labelClass}>Enquiry Purpose *<select className={`${fieldClass} mt-2`} name="purpose" required value={purpose} onChange={(e) => setPurpose(e.target.value)}><option value="">Select a purpose</option>{enquiryPurposes.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <fieldset id="fashion-solutions" tabIndex={-1} aria-describedby={solutionError ? "fashion-solution-error" : undefined} className="mt-5">
              <legend className={labelClass}>Interested Solutions *</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {solutionOptions.map((item) => <label key={item} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700"><input type="checkbox" checked={selected.includes(item)} onChange={(e) => { setSelected((previous) => e.target.checked ? [...previous, item] : previous.filter((value) => value !== item)); setSolutionError(false); }} className="h-4 w-4 accent-teal-700" />{item}</label>)}
              </div>
              {solutionError && <p id="fashion-solution-error" role="alert" className="mt-2 text-sm text-red-700">Select at least one solution.</p>}
            </fieldset>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label className={labelClass}>Required Quantity <span className="font-normal">(optional)</span><input className={`${fieldClass} mt-2`} name="quantity" type="number" min="1" step="1" /></label>
              <label className={labelClass}>Preferred Demo Date <span className="font-normal">(optional)</span><input className={`${fieldClass} mt-2`} name="demoDate" type="date" min={today || undefined} onChange={(e) => e.currentTarget.setCustomValidity("")} /></label>
              <label className={`${labelClass} md:col-span-2`}>Business Website <span className="font-normal">(optional)</span><input className={`${fieldClass} mt-2`} name="website" type="url" placeholder="https://example.com" /></label>
              <label className={`${labelClass} md:col-span-2`}>Additional Requirements <span className="font-normal">(optional, max 1000 characters)</span><textarea className={`${fieldClass} mt-2`} name="requirements" rows={4} maxLength={1000} /></label>
            </div>
            <label className="mt-4 flex items-start gap-3 text-sm text-slate-700"><input type="checkbox" required className="mt-1 h-4 w-4 accent-teal-700" />I agree to be contacted by Lotus Prime Digital Solutions regarding my product enquiry through phone, WhatsApp or email. *</label>
            <button type="submit" disabled={busy} className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B3C5D] px-7 py-3 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"><MessageCircle size={20} /> Submit Enquiry via WhatsApp</button>
            <p className="mt-3 text-sm text-slate-600">WhatsApp will open with your enquiry details. Please press Send to complete your enquiry.</p>
            {readyMessage && <div className="mt-5 rounded-xl bg-teal-50 p-4 text-sm text-slate-800">
              <p role="status">{status}</p>
              <div className="mt-3 flex flex-wrap gap-3"><a className="font-semibold text-teal-800 underline" href={whatsappUrl(readyMessage)} target="_blank" rel="noopener noreferrer">Open WhatsApp</a><button type="button" className="font-semibold text-teal-800 underline" onClick={copyMessage}>Copy Enquiry Details</button></div>
              <details className="mt-3"><summary className="cursor-pointer">View enquiry details</summary><pre className="mt-2 whitespace-pre-wrap break-words font-sans">{readyMessage}</pre></details>
            </div>}
          </form>
        </div>
      </div>
    </section>
  );
}
