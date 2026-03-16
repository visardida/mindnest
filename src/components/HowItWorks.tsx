const steps = [
  {
    number: "01",
    title: "Choose your session",
    description:
      "Browse our offerings and pick the session that resonates with where you are right now.",
  },
  {
    number: "02",
    title: "Meet your circle",
    description:
      "Join a small group of moms at a similar stage. Each group is led by a licensed professional.",
  },
  {
    number: "03",
    title: "Show up as you are",
    description:
      "No preparation needed. Come in pajamas, nurse your baby, cry if you need to — this is your space.",
  },
  {
    number: "04",
    title: "Grow together",
    description:
      "Build lasting connections and develop tools you'll carry far beyond the postpartum period.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            How It Works
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900">
            Getting started is simple
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <span className="inline-block font-serif text-4xl font-medium text-blush-300 mb-4">
                {step.number}
              </span>
              <h3 className="font-serif text-xl font-medium text-sage-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sage-600 leading-relaxed text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
