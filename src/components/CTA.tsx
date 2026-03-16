"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section
      id="join"
      className="py-24 md:py-32 px-6 bg-sage-700 text-white"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl md:text-5xl font-medium mb-6 leading-snug">
          {t("cta.title")}
        </h2>
        <p className="text-sage-200 text-lg mb-10 leading-relaxed">
          {t("cta.description")}
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder={t("cta.placeholder")}
            className="flex-grow rounded-full px-6 py-3.5 bg-white/10 border border-white/20 text-white placeholder:text-sage-300 focus:outline-none focus:ring-2 focus:ring-white/30"
          />
          <button
            type="submit"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-medium text-sage-800 hover:bg-sage-50 transition-colors whitespace-nowrap"
          >
            {t("cta.button")}
          </button>
        </form>
        <p className="text-sage-400 text-xs mt-4">
          {t("cta.disclaimer")}
        </p>
      </div>
    </section>
  );
}
