"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const isFashionPage = usePathname() === "/lotus-fashion-ai";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed ${isFashionPage ? "bottom-40 right-4 sm:bottom-40 sm:right-6" : "bottom-6 right-6"} z-50 p-3 rounded-full bg-[#1ABC9C] text-white shadow-lg transition-all duration-300 hover:bg-[#0B3C5D] focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] focus:ring-offset-2 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
