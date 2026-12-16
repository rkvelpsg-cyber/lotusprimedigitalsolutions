"use client";

import Link from "next/link";
import { enquiryLink } from "../data/lotusFashionAI";

export function EnquiryLink({ solution, purpose, className, children }: { solution?: string; purpose?: string; className?: string; children: React.ReactNode }) {
  return <Link href={enquiryLink(solution, purpose)} className={className} onClick={() => {
    window.dispatchEvent(new CustomEvent("fashion-enquiry", { detail: { solution, purpose } }));
  }}>{children}</Link>;
}
