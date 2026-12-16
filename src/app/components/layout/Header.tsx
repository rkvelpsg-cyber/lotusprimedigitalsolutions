"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { fashionNav } from "../../data/lotusFashionAI";
const LOGO_SRC = "/LP%20Logo%20Vector.svg";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsProductsOpen(false);
  }, [pathname]);

  const services = [
    { name: "Website Development", path: "/services/website-development" },
    { name: "AI Solutions", path: "/services/ai-solutions" },
    {
      name: "Mobile App Development",
      path: "/services/mobile-app-development",
    },
    { name: "Office Automation", path: "/services/office-automation" },
    { name: "Digital Marketing", path: "/services/digital-marketing" },
    {
      name: "Social Media Management",
      path: "/services/social-media-management",
    },
    { name: "Cloud Solutions", path: "/services/cloud-solutions" },
    { name: "CRM Solutions", path: "/services/crm-solutions" },
    { name: "E-Commerce Development", path: "/services/ecommerce-development" },
    {
      name: "Digital Transformation",
      path: "/services/digital-transformation",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          <Link href="/" className="flex items-center flex-shrink-0">
            <img
              src={LOGO_SRC}
              alt="Lotus Prime Digital Solutions"
              className="h-[50px] sm:h-[60px] md:h-[70px] lg:h-[85px] w-auto object-contain"
            />
          </Link>

          <nav className="hidden xl:flex items-center space-x-1" aria-label="Main navigation">
            <Link
              href="/"
              className="text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 px-4 py-2 rounded-full transition-all duration-300 font-medium"
            >
              Home
            </Link>

            <div className="relative group">
              <button className="flex items-center text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 px-4 py-2 rounded-full transition-all duration-300 font-medium">
                Services
                <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <div className="py-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      href={service.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-2 text-sm text-[#0B3C5D] hover:bg-[#1ABC9C]/10 hover:text-[#1ABC9C] transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsProductsOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") setIsProductsOpen(false); }}>
              <button type="button" aria-expanded={isProductsOpen} aria-controls="desktop-ai-products" onClick={() => setIsProductsOpen((open) => !open)} className={`flex items-center rounded-full px-3 py-2 font-medium transition-colors hover:bg-teal-50 ${pathname === "/lotus-fashion-ai" ? "text-teal-700" : "text-[#0B3C5D]"}`}>
                AI Products <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {isProductsOpen && <div id="desktop-ai-products" className="absolute left-0 top-full w-72 rounded-lg bg-white py-2 shadow-xl">
                {fashionNav.map((item) => { const hash = item.href.split("#")[1]; const active = pathname === "/lotus-fashion-ai" && (hash ? activeHash === `#${hash}` : !activeHash); return <Link key={item.href} href={item.href} aria-current={active ? "location" : undefined} onClick={() => { setActiveHash(hash ? `#${hash}` : ""); setIsProductsOpen(false); }} className={`block px-4 py-2 text-sm hover:bg-teal-50 focus:bg-teal-50 ${active ? "font-bold text-teal-700" : "text-[#0B3C5D]"}`}>{item.name}</Link>; })}
              </div>}
            </div>

            <Link
              href="/about"
              className="text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 px-4 py-2 rounded-full transition-all duration-300 font-medium"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className="text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 px-4 py-2 rounded-full transition-all duration-300 font-medium"
            >
              Contact
            </Link>

            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#0B3C5D] to-[#1ABC9C] text-white px-6 py-2.5 rounded-full hover:shadow-lg transition-all duration-300"
            >
              Get a Quote
            </Link>

            <div className="flex items-center space-x-2 ml-2 pl-3 border-l border-gray-200">
              <Link
                href="/crm"
                className="px-4 py-2 bg-[#1ABC9C]/10 text-[#1ABC9C] rounded-lg font-medium hover:bg-gradient-to-r hover:from-[#1ABC9C] hover:to-[#0FB58A] hover:text-white hover:shadow-lg hover:shadow-[#1ABC9C]/50 hover:scale-105 transition-all duration-300"
              >
                CRM
              </Link>
              <Link
                href="/employee/login"
                className="px-4 py-2 bg-[#0B3C5D]/10 text-[#0B3C5D] rounded-lg font-medium hover:bg-gradient-to-r hover:from-[#0B3C5D] hover:to-[#1ABC9C] hover:text-white hover:shadow-lg hover:shadow-[#0B3C5D]/50 hover:scale-105 transition-all duration-300"
              >
                Employee Login
              </Link>
            </div>
          </nav>

          <button
            className="xl:hidden text-[#0B3C5D]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="xl:hidden max-h-[calc(100dvh-7rem)] overflow-y-auto bg-white border-t border-gray-200">
          <nav className="px-4 py-4 space-y-2" aria-label="Mobile navigation">
            <Link
              href="/"
              className="block px-3 py-2 rounded-lg text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 transition-all duration-300 font-medium"
            >
              Home
            </Link>

            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 transition-all duration-300 font-medium"
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-2 mt-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      href={service.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-1 text-sm text-[#0B3C5D] hover:text-[#1ABC9C] transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button type="button" onClick={() => setIsProductsOpen(!isProductsOpen)} aria-expanded={isProductsOpen} aria-controls="mobile-ai-products" className="flex w-full items-center justify-between rounded-lg px-3 py-2 font-medium text-[#0B3C5D] hover:bg-teal-50">
                AI Products <ChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""}`} />
              </button>
              {isProductsOpen && <div id="mobile-ai-products" className="mt-2 space-y-2 pl-4">{fashionNav.map((item) => { const hash = item.href.split("#")[1]; const active = pathname === "/lotus-fashion-ai" && (hash ? activeHash === `#${hash}` : !activeHash); return <Link key={item.href} href={item.href} aria-current={active ? "location" : undefined} onClick={() => { setActiveHash(hash ? `#${hash}` : ""); setIsMobileMenuOpen(false); setIsProductsOpen(false); }} className={`block py-1 text-sm hover:text-teal-700 ${active ? "font-bold text-teal-700" : "text-[#0B3C5D]"}`}>{item.name}</Link>; })}</div>}
            </div>

            <Link
              href="/about"
              className="block px-3 py-2 rounded-lg text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 transition-all duration-300 font-medium"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className="block px-3 py-2 rounded-lg text-[#0B3C5D] hover:text-white hover:bg-gradient-to-r hover:from-slate-600 hover:via-[#1ABC9C] hover:to-purple-600 transition-all duration-300 font-medium"
            >
              Contact
            </Link>

            <Link
              href="/contact"
              className="block mt-4 bg-gradient-to-r from-[#0B3C5D] to-[#1ABC9C] text-white px-6 py-2.5 rounded-full text-center hover:shadow-lg transition-all duration-300"
            >
              Get a Quote
            </Link>

            <div className="flex flex-col space-y-2 mt-4 pt-4 border-t border-gray-200">
              <Link
                href="/crm"
                className="block w-full px-4 py-2 bg-[#1ABC9C]/10 text-[#1ABC9C] rounded-lg font-medium text-center hover:bg-gradient-to-r hover:from-[#1ABC9C] hover:to-[#0FB58A] hover:text-white hover:shadow-lg hover:shadow-[#1ABC9C]/50 hover:scale-105 transition-all duration-300"
              >
                CRM
              </Link>
              <a
                href="/employee/login"
                className="block w-full px-4 py-2 bg-[#0B3C5D]/10 text-[#0B3C5D] rounded-lg font-medium text-center hover:bg-gradient-to-r hover:from-[#0B3C5D] hover:to-[#1ABC9C] hover:text-white hover:shadow-lg hover:shadow-[#0B3C5D]/50 hover:scale-105 transition-all duration-300"
              >
                Employee Login
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
