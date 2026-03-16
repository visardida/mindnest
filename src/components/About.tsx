export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        {/* Image placeholder */}
        <div className="relative aspect-[4/5] rounded-3xl bg-sage-100 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-sage-200 flex items-center justify-center">
                <svg className="w-10 h-10 text-sage-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <p className="text-sage-400 text-sm">Session photo</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            About MindNest
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900 mb-6 leading-snug">
            A gentle space for the <em>hardest</em> and most beautiful season
          </h2>
          <div className="space-y-4 text-sage-600 leading-relaxed">
            <p>
              The postpartum period is transformative — and often overwhelming.
              MindNest was created by licensed psychologists and certified
              mindfulness practitioners who understand what new mothers
              truly need.
            </p>
            <p>
              Our small-group sessions blend evidence-based psychology with
              mindfulness techniques, giving you practical tools to manage
              anxiety, build resilience, and reconnect with yourself.
            </p>
            <p>
              No judgment. No pressure. Just a warm circle of women who
              understand exactly where you are.
            </p>
          </div>
          <div className="mt-8 flex gap-12">
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">500+</p>
              <p className="text-sm text-sage-500 mt-1">Moms supported</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">12</p>
              <p className="text-sm text-sage-500 mt-1">Weekly groups</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-sage-800">98%</p>
              <p className="text-sm text-sage-500 mt-1">Recommend us</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
