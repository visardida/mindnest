"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-warm-50/80 backdrop-blur-md border-b border-sage-100">
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a href="#">
          <Image
            src="/mindnestlogo.svg"
            alt="MindNest"
            width={220}
            height={88}
            className="h-18 w-auto"
            priority
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            {t("nav.about")}
          </a>
          <a href="#sessions" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            {t("nav.services")}
          </a>
          <a href="#faq" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            {t("nav.faq")}
          </a>
          <a href="#contact" className="text-sm text-sage-700 hover:text-sage-900 transition-colors">
            {t("nav.contact")}
          </a>

          <a
            href="#join"
            className="rounded-full bg-sage-700 px-6 py-2.5 text-sm font-medium text-white hover:bg-sage-800 transition-colors"
          >
            {t("nav.join")}
          </a>

          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "al" : "en")}
            className="flex items-center gap-1.5 text-sm text-sage-600 hover:text-sage-900 transition-colors border border-sage-200 rounded-full px-3 py-1.5"
          >
            <span className={lang === "en" ? "font-extrabold text-sage-900" : "text-sage-700"}>English</span>
            <span className="text-sage-300">|</span>
            <span className={lang === "al" ? "font-extrabold text-sage-900" : "text-sage-700"}>Shqip</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-sage-700"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-warm-50 border-t border-sage-100 px-6 py-6 flex flex-col gap-4">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            {t("nav.about")}
          </a>
          <a href="#sessions" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            {t("nav.services")}
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            {t("nav.faq")}
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sage-700 py-2">
            {t("nav.contact")}
          </a>
          <button
            onClick={() => setLang(lang === "en" ? "al" : "en")}
            className="text-left text-sage-600 py-2 flex items-center gap-2"
          >
            <span className={lang === "en" ? "font-semibold" : ""}>EN</span>
            <span className="text-sage-300">|</span>
            <span className={lang === "al" ? "font-semibold" : ""}>SQ</span>
          </button>
          <a
            href="#join"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-sage-700 px-6 py-2.5 text-sm font-medium text-white text-center"
          >
            {t("nav.join")}
          </a>
        </div>
      )}
    </header>
  );
}
