export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      {/* Subtle decorative circles */}
      <div className="absolute top-32 right-16 w-64 h-64 rounded-full bg-blush-100/40 blur-3xl" />
      <div className="absolute bottom-32 left-16 w-80 h-80 rounded-full bg-sage-100/50 blur-3xl" />

      <div className="relative max-w-3xl text-center">
        <p className="text-sm tracking-widest uppercase text-sage-500 mb-6">
          Postpartum Mindfulness & Support
        </p>
        <h1 className="font-serif text-5xl md:text-7xl font-medium leading-tight text-sage-900 mb-8">
          You don&apos;t have to
          <br />
          <em className="text-blush-500">navigate this</em>
          <br />
          alone
        </h1>
        <p className="text-lg md:text-xl text-sage-600 max-w-xl mx-auto mb-10 leading-relaxed">
          Guided group sessions combining mindfulness practices and psychology
          for new moms — a safe space to breathe, connect, and heal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#join"
            className="rounded-full bg-sage-700 px-8 py-3.5 text-base font-medium text-white hover:bg-sage-800 transition-colors"
          >
            Find Your Group
          </a>
          <a
            href="#about"
            className="rounded-full border border-sage-300 px-8 py-3.5 text-base font-medium text-sage-700 hover:bg-sage-50 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
