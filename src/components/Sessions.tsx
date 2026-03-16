"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Sessions() {
  const { t } = useLanguage();

  const sessions = [
    {
      title: t("sessions.s1.title"),
      description: t("sessions.s1.desc"),
      duration: t("sessions.s1.duration"),
      group: t("sessions.s1.group"),
      format: t("sessions.s1.format"),
      highlight: false,
    },
    {
      title: t("sessions.s2.title"),
      description: t("sessions.s2.desc"),
      duration: t("sessions.s2.duration"),
      group: t("sessions.s2.group"),
      format: t("sessions.s2.format"),
      highlight: true,
    },
    {
      title: t("sessions.s3.title"),
      description: t("sessions.s3.desc"),
      duration: t("sessions.s3.duration"),
      group: t("sessions.s3.group"),
      format: t("sessions.s3.format"),
      highlight: false,
    },
  ];

  return (
    <section id="sessions" className="py-24 md:py-32 px-6 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            {t("sessions.tag")}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900">
            {t("sessions.title")}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <div
              key={session.title}
              className={`rounded-2xl p-8 flex flex-col ${
                session.highlight
                  ? "bg-sage-700 text-white"
                  : "bg-warm-50 border border-sage-100"
              }`}
            >
              <h3
                className={`font-serif text-2xl font-medium mb-3 ${
                  session.highlight ? "text-white" : "text-sage-900"
                }`}
              >
                {session.title}
              </h3>
              <p
                className={`leading-relaxed mb-8 flex-grow ${
                  session.highlight ? "text-sage-200" : "text-sage-600"
                }`}
              >
                {session.description}
              </p>
              <div
                className={`space-y-2 text-sm mb-8 ${
                  session.highlight ? "text-sage-300" : "text-sage-500"
                }`}
              >
                <div className="flex justify-between">
                  <span>{t("sessions.duration")}</span>
                  <span className={session.highlight ? "text-white" : "text-sage-800"}>
                    {session.duration}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t("sessions.group")}</span>
                  <span className={session.highlight ? "text-white" : "text-sage-800"}>
                    {session.group}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t("sessions.format")}</span>
                  <span className={session.highlight ? "text-white" : "text-sage-800"}>
                    {session.format}
                  </span>
                </div>
              </div>
              <a
                href="#join"
                className={`block text-center rounded-full py-3 text-sm font-medium transition-colors ${
                  session.highlight
                    ? "bg-white text-sage-800 hover:bg-sage-50"
                    : "bg-sage-700 text-white hover:bg-sage-800"
                }`}
              >
                {t("sessions.cta")}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
