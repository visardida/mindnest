"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const titleParts = t("about.title").split(/\{em\}|\{\/em\}/);

  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-[4/5] rounded-3xl bg-sage-100 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-sage-200 flex items-center justify-center">
                <svg className="w-10 h-10 text-sage-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <p className="text-sage-400 text-sm">{t("about.photo")}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            {t("about.tag")}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900 mb-6 leading-snug">
            {titleParts[0]}<em>{titleParts[1]}</em>{titleParts[2]}
          </h2>
          <div className="space-y-4 text-sage-600 leading-relaxed">
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>
          <div className="mt-8 flex gap-12">
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">{t("about.stat1.value")}</p>
              <p className="text-sm text-sage-500 mt-1">{t("about.stat1.label")}</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">{t("about.stat2.value")}</p>
              <p className="text-sm text-sage-500 mt-1">{t("about.stat2.label")}</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">{t("about.stat3.value")}</p>
              <p className="text-sm text-sage-500 mt-1">{t("about.stat3.label")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
