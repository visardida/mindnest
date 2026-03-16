"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "al";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    // Header
    "nav.about": "About Me",
    "nav.services": "Services",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.join": "Join a Session",

    // Hero
    "hero.tag": "Postpartum Mindfulness & Support",
    "hero.title1": "You don't have to",
    "hero.title2": "navigate this",
    "hero.title3": "alone",
    "hero.description":
      "Guided group sessions combining mindfulness practices and psychology for new moms — a safe space to breathe, connect, and heal.",
    "hero.cta1": "Find Your Group",
    "hero.cta2": "Learn More",

    // About
    "about.tag": "About Me",
    "about.title": "A gentle space for the {em}hardest{/em} and most beautiful season",
    "about.p1":
      "The postpartum period is transformative — and often overwhelming. MindNest was created by licensed psychologists and certified mindfulness practitioners who understand what new mothers truly need.",
    "about.p2":
      "Our small-group sessions blend evidence-based psychology with mindfulness techniques, giving you practical tools to manage anxiety, build resilience, and reconnect with yourself.",
    "about.p3":
      "No judgment. No pressure. Just a warm circle of women who understand exactly where you are.",
    "about.stat1.value": "500+",
    "about.stat1.label": "Moms supported",
    "about.stat2.value": "12",
    "about.stat2.label": "Weekly groups",
    "about.stat3.value": "98%",
    "about.stat3.label": "Recommend us",
    "about.photo": "Session photo",

    // Sessions
    "sessions.tag": "Our Services",
    "sessions.title": "Find the service that feels right",
    "sessions.s1.title": "Breathe & Bond",
    "sessions.s1.desc":
      "A gentle introduction to mindfulness for new moms. Learn breathing techniques to calm anxiety and strengthen your bond with baby.",
    "sessions.s2.title": "Inner Compass",
    "sessions.s2.desc":
      "Deeper psychological exploration. Process your birth experience, navigate identity shifts, and develop coping strategies with professional guidance.",
    "sessions.s3.title": "Rest & Restore",
    "sessions.s3.desc":
      "Evening sessions focused on sleep, self-compassion, and letting go of perfectionism. Includes guided body scan meditation.",
    "sessions.duration": "Duration",
    "sessions.group": "Group size",
    "sessions.format": "Format",
    "sessions.cta": "Join This Group",
    "sessions.s1.duration": "60 min",
    "sessions.s1.group": "6–8 moms",
    "sessions.s1.format": "Virtual",
    "sessions.s2.duration": "90 min",
    "sessions.s2.group": "5–6 moms",
    "sessions.s2.format": "In-Person & Virtual",
    "sessions.s3.duration": "45 min",
    "sessions.s3.group": "8–10 moms",
    "sessions.s3.format": "Virtual",

    // Testimonials
    "testimonials.tag": "Stories",
    "testimonials.title": "From moms like you",
    "testimonials.t1.quote":
      "I walked in barely holding it together and walked out feeling like myself for the first time in months. MindNest gave me permission to feel everything.",
    "testimonials.t1.name": "Sarah M.",
    "testimonials.t1.detail": "Mom of 1, attended Breathe & Bond",
    "testimonials.t2.quote":
      "The combination of real psychology and mindfulness was exactly what I needed. Not just 'take a deep breath' — actual tools that work at 3am.",
    "testimonials.t2.name": "Priya K.",
    "testimonials.t2.detail": "Mom of twins, attended Inner Compass",
    "testimonials.t3.quote":
      "I thought I was the only one struggling. Hearing other moms share their stories made me realize I wasn't broken — I was human.",
    "testimonials.t3.name": "Jessica L.",
    "testimonials.t3.detail": "Mom of 2, attended Rest & Restore",

    // FAQ
    "faq.tag": "FAQ",
    "faq.title": "Common questions",
    "faq.q1": "Do I need any experience with mindfulness or therapy?",
    "faq.a1":
      "Not at all. Our sessions are designed for beginners and meet you exactly where you are. No prior experience needed.",
    "faq.q2": "Can I bring my baby?",
    "faq.a2":
      "Absolutely. Babies are welcome at every session. We expect noise, feeding breaks, and all the beautiful chaos that comes with a newborn.",
    "faq.q3": "How soon postpartum can I join?",
    "faq.a3":
      "You can join as early as you feel ready — whether that's 2 weeks or 2 years postpartum. There's no expiration on needing support.",
    "faq.q4": "Are the sessions covered by insurance?",
    "faq.a4":
      "Many of our sessions qualify for insurance reimbursement through your mental health benefits. We provide superbills for out-of-network claims.",
    "faq.q5": "What if I cry the entire time?",
    "faq.a5":
      "Then you cry the entire time, and that's completely okay. Many moms do, especially in their first session. Tears are welcome here.",

    // CTA
    "cta.title": "Your healing starts with one small step",
    "cta.description":
      "Join a group of moms who understand. Our next sessions begin soon — reserve your spot and give yourself the gift of support.",
    "cta.placeholder": "Your email",
    "cta.button": "Get Started",
    "cta.disclaimer": "We'll send you upcoming session dates. No spam, ever.",

    // Footer
    "footer.tagline": "Postpartum mindfulness & psychology support",
    "footer.links": "Quick Links",
    "footer.contact": "Contact",
    "footer.connect": "Connect With Me",
    "footer.copyright": "MindNest. All rights reserved.",
    "footer.joinSession": "Join a Session",
  },

  al: {
    // Header
    "nav.about": "Rreth Meje",
    "nav.services": "Shërbimet",
    "nav.faq": "Pyetje",
    "nav.contact": "Kontakti",
    "nav.join": "Bashkohu në Seancë",

    // Hero
    "hero.tag": "Ndërgjegjësim & Mbështetje Pas Lindjes",
    "hero.title1": "Nuk ke pse ta",
    "hero.title2": "përballosh këtë",
    "hero.title3": "vetëm",
    "hero.description":
      "Seanca grupore të udhëhequra që kombinojnë praktika ndërgjegjësimi dhe psikologji për nënat e reja — një hapësirë e sigurt për të marrë frymë, për t'u lidhur dhe për t'u shëruar.",
    "hero.cta1": "Gjej Grupin Tënd",
    "hero.cta2": "Mëso Më Shumë",

    // About
    "about.tag": "Rreth Meje",
    "about.title": "Një hapësirë e butë për sezonin më të {em}vështirë{/em} dhe më të bukur",
    "about.p1":
      "Periudha pas lindjes është transformuese — dhe shpesh dërrmuese. MindNest u krijua nga psikologë të licencuar dhe praktikantë të certifikuar të ndërgjegjësimit që kuptojnë se çfarë kanë vërtet nevojë nënat e reja.",
    "about.p2":
      "Seancat tona në grupe të vogla ndërthurrin psikologjinë e bazuar në evidencë me teknika ndërgjegjësimi, duke ju dhënë mjete praktike për të menaxhuar ankthin, ndërtuar qëndrueshmërinë dhe rilidhur me veten.",
    "about.p3":
      "Pa gjykim. Pa presion. Thjesht një rreth i ngrohtë grash që kuptojnë saktësisht ku jeni.",
    "about.stat1.value": "500+",
    "about.stat1.label": "Nëna të mbështetura",
    "about.stat2.value": "12",
    "about.stat2.label": "Grupe javore",
    "about.stat3.value": "98%",
    "about.stat3.label": "Na rekomandojnë",
    "about.photo": "Foto e seancës",

    // Sessions
    "sessions.tag": "Shërbimet Tona",
    "sessions.title": "Gjeni shërbimin që ju përshtatet",
    "sessions.s1.title": "Merr Frymë & Lidhu",
    "sessions.s1.desc":
      "Një hyrje e butë në ndërgjegjësim për nënat e reja. Mësoni teknika frymëmarrjeje për të qetësuar ankthin dhe forcuar lidhjen me foshnjën.",
    "sessions.s2.title": "Busulla e Brendshme",
    "sessions.s2.desc":
      "Eksplorim më i thellë psikologjik. Përpunoni përvojën tuaj të lindjes, lundroni ndryshimet e identitetit dhe zhvilloni strategji përballimi me udhëzim profesional.",
    "sessions.s3.title": "Pushim & Rigjenerim",
    "sessions.s3.desc":
      "Seanca mbrëmjeje të fokusuara te gjumi, vetë-dhembshuria dhe lëshimi i perfeksionizmit. Përfshin meditim të udhëhequr të skanimit trupor.",
    "sessions.duration": "Kohëzgjatja",
    "sessions.group": "Madhësia e grupit",
    "sessions.format": "Formati",
    "sessions.cta": "Bashkohu në Grup",
    "sessions.s1.duration": "60 min",
    "sessions.s1.group": "6–8 nëna",
    "sessions.s1.format": "Virtuale",
    "sessions.s2.duration": "90 min",
    "sessions.s2.group": "5–6 nëna",
    "sessions.s2.format": "Në Person & Virtuale",
    "sessions.s3.duration": "45 min",
    "sessions.s3.group": "8–10 nëna",
    "sessions.s3.format": "Virtuale",

    // Testimonials
    "testimonials.tag": "Histori",
    "testimonials.title": "Nga nëna si ju",
    "testimonials.t1.quote":
      "Hyra duke u mbajtur mezi dhe dola duke u ndjerë si vetja ime për herë të parë pas muajsh. MindNest më dha lejen të ndjej gjithçka.",
    "testimonials.t1.name": "Sarah M.",
    "testimonials.t1.detail": "Nënë e 1, pjesëmarrëse në Merr Frymë & Lidhu",
    "testimonials.t2.quote":
      "Kombinimi i psikologjisë së vërtetë dhe ndërgjegjësimit ishte pikërisht ajo që më duhej. Jo thjesht 'merr frymë thellë' — mjete të vërteta që funksionojnë në 3 të natës.",
    "testimonials.t2.name": "Priya K.",
    "testimonials.t2.detail": "Nënë binjakësh, pjesëmarrëse në Busulla e Brendshme",
    "testimonials.t3.quote":
      "Mendoja se isha e vetmja që po vuaja. Dëgjimi i historive të nënave të tjera më bëri të kuptoj se nuk isha e prishur — isha njerëzore.",
    "testimonials.t3.name": "Jessica L.",
    "testimonials.t3.detail": "Nënë e 2, pjesëmarrëse në Pushim & Rigjenerim",

    // FAQ
    "faq.tag": "Pyetje",
    "faq.title": "Pyetjet e zakonshme",
    "faq.q1": "A më duhet përvojë me ndërgjegjësim apo terapi?",
    "faq.a1":
      "Aspak. Seancat tona janë dizajnuar për fillestarë dhe ju takojnë pikërisht aty ku jeni. Nuk nevojitet asnjë përvojë paraprake.",
    "faq.q2": "A mund ta sjell foshnjën?",
    "faq.a2":
      "Absolutisht. Foshnjat janë të mirëpritura në çdo seancë. Presim zhurmë, pushime ushqimi dhe gjithë kaosin e bukur që vjen me një të porsalindur.",
    "faq.q3": "Sa shpejt pas lindjes mund të bashkohem?",
    "faq.a3":
      "Mund të bashkoheni sapo të ndiheni gati — qoftë 2 javë apo 2 vite pas lindjes. Nuk ka skadim për nevojën e mbështetjes.",
    "faq.q4": "A mbulohen seancat nga sigurimi?",
    "faq.a4":
      "Shumë nga seancat tona kualifikohen për rimbursim sigurimesh përmes përfitimeve tuaja të shëndetit mendor. Ofrojmë superfatura për kërkesat jashtë rrjetit.",
    "faq.q5": "Po nëse qaj gjithë kohën?",
    "faq.a5":
      "Atëherë qani gjithë kohën, dhe kjo është plotësisht në rregull. Shumë nëna e bëjnë, sidomos në seancën e parë. Lotët janë të mirëpritura këtu.",

    // CTA
    "cta.title": "Shërimi juaj fillon me një hap të vogël",
    "cta.description":
      "Bashkohuni me një grup nënash që kuptojnë. Seancat e ardhshme fillojnë së shpejti — rezervoni vendin tuaj dhe jepini vetes dhuratën e mbështetjes.",
    "cta.placeholder": "Email-i juaj",
    "cta.button": "Fillo Tani",
    "cta.disclaimer": "Do t'ju dërgojmë datat e seancave të ardhshme. Pa spam, kurrë.",

    // Footer
    "footer.tagline": "Ndërgjegjësim & mbështetje psikologjike pas lindjes",
    "footer.links": "Lidhje të Shpejta",
    "footer.contact": "Kontakti",
    "footer.connect": "Lidhu Me Mua",
    "footer.copyright": "MindNest. Të gjitha të drejtat e rezervuara.",
    "footer.joinSession": "Bashkohu në Seancë",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const t = (key: string): string => {
    return translations[lang][key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
