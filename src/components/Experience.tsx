const responsibilities = [
  "Worked in an agile development environment, adapting quickly to changing requirements",
  "Optimized algorithms and improved system performance across multiple modules",
  "Collaborated with developers to build and test application features",
  "Documented development processes to improve maintainability",
  "Used Git for version control and team collaboration",
  "Assisted in debugging, scripting, and automation tasks",
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0f0f1a]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/4 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-3">Work history</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-white">
            Experience &amp; <span className="gradient-text">Journey</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Timeline */}
          <div>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-6 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-cyan-500/30 to-transparent" />

              {/* Experience item */}
              <div className="relative pl-16">
                {/* Dot */}
                <div className="absolute left-3.5 top-0 w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 ring-4 ring-indigo-500/20 animate-pulse-glow" />

                {/* Card */}
                <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7 mb-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">Software Engineering Intern</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-indigo-300 font-medium text-sm">Oracom Group</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-500 text-sm">Nairobi, Kenya</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium whitespace-nowrap">
                      Internship
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm text-slate-400">
                        <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Future dot: coming soon */}
                <div className="relative pl-0 -ml-16">
                  <div className="absolute left-3.5 top-3 w-3 h-3 rounded-full border-2 border-slate-600 bg-[#0f0f1a]" />
                  <div className="pl-16">
                    <div className="glass border border-dashed border-slate-700/50 rounded-2xl p-5 text-center">
                      <p className="text-slate-500 text-sm">Your company could be next →</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Values & approach */}
          <div className="space-y-6">
            <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <h4 className="text-white font-semibold mb-3">Systems Thinker</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transitioning from building individual features to architecting complete systems — thinking about scalability, reliability, and real-world performance from day one.
              </p>
            </div>

            <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <h4 className="text-white font-semibold mb-3">Production-First Mindset</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Projects go beyond code — they get deployed, tested with real users, and iterated based on actual feedback. This is the difference between a developer and a builder.
              </p>
            </div>

            <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h4 className="text-white font-semibold mb-3">Continuous Learner</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Actively growing in TypeScript, modern frontend patterns, and AI integration — not just to know them, but to apply them in real products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
