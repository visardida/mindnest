const sessions = [
  {
    title: "Breathe & Bond",
    description:
      "A gentle introduction to mindfulness for new moms. Learn breathing techniques to calm anxiety and strengthen your bond with baby.",
    duration: "60 min",
    group: "6–8 moms",
    format: "Virtual",
    highlight: false,
  },
  {
    title: "Inner Compass",
    description:
      "Deeper psychological exploration. Process your birth experience, navigate identity shifts, and develop coping strategies with professional guidance.",
    duration: "90 min",
    group: "5–6 moms",
    format: "In-Person & Virtual",
    highlight: true,
  },
  {
    title: "Rest & Restore",
    description:
      "Evening sessions focused on sleep, self-compassion, and letting go of perfectionism. Includes guided body scan meditation.",
    duration: "45 min",
    group: "8–10 moms",
    format: "Virtual",
    highlight: false,
  },
];

export default function Sessions() {
  return (
    <section id="sessions" className="py-24 md:py-32 px-6 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest uppercase text-blush-500 mb-4">
            Our Sessions
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-sage-900">
            Find the session that feels right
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
                  <span>Duration</span>
                  <span className={session.highlight ? "text-white" : "text-sage-800"}>
                    {session.duration}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Group size</span>
                  <span className={session.highlight ? "text-white" : "text-sage-800"}>
                    {session.group}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Format</span>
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
                Join This Group
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
