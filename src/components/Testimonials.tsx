const testimonials = [
  {
    quote:
      "I walked in barely holding it together and walked out feeling like myself for the first time in months. MindNest gave me permission to feel everything.",
    name: "Sarah M.",
    detail: "Mom of 1, attended Breathe & Bond",
  },
  {
    quote:
      "The combination of real psychology and mindfulness was exactly what I needed. Not just 'take a deep breath' — actual tools that work at 3am.",
    name: "Priya K.",
    detail: "Mom of twins, attended Inner Compass",
  },
  {
    quote:
      "I thought I was the only one struggling. Hearing other moms share their stories made me realize I wasn't broken — I was human.",
    name: "Jessica L.",
    detail: "Mom of 2, attended Rest & Restore",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 bg-sage-50">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            Stories
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900">
            From moms like you
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 flex flex-col"
            >
              <svg
                className="w-8 h-8 text-blush-300 mb-4 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>
              <p className="text-sage-700 leading-relaxed mb-6 flex-grow">
                {t.quote}
              </p>
              <div>
                <p className="font-medium text-sage-900">{t.name}</p>
                <p className="text-sm text-sage-500">{t.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
