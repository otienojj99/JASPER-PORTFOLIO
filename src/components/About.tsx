import Image from "next/image";

const qualities = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    title: "End-to-End Builder",
    desc: "Takes an idea from concept to a fully working, production-ready product.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Multi-Stack Mastery",
    desc: "Fluent across Java, Python, and PHP backends without being limited to one.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Real Users. Real Feedback.",
    desc: "Actively deploys products, onboards users, and iterates based on real usage.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
    title: "Payment Specialist",
    desc: "Deep experience with M-Pesa Daraja API and PayPal in production systems.",
  },
];

const currentFocus = [
  "Deploying and scaling live applications",
  "Improving system architecture and performance",
  "Advancing in TypeScript and modern frontend",
  "Integrating AI into production systems",
  "Building products with real users and feedback",
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-3">Get to know me</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image + qualities */}
          <div>
            <div className="relative mb-10">
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-500/30" />
              <div className="relative rounded-2xl overflow-hidden h-72 md:h-80">
                <Image
                  src="https://assets.kiloapps.io/user_e6ddef6c-b0e7-4522-9fb9-35f7ee02e118/14e6ef0d-9530-47e8-bae4-ca537afdd7cc/e28f20f0-c7ef-47ae-8bdc-81e8985c737b.jpg"
                  alt="Jasper Jabiya - About"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass border border-white/10 rounded-xl px-4 py-3">
                    <p className="text-white font-semibold text-sm">
                      &quot;If you give him a problem, he will not just code — he will build a solution that works.&quot;
                    </p>
                    <p className="text-slate-400 text-xs mt-1">— Former Colleague</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Qualities grid */}
            <div className="grid grid-cols-2 gap-4">
              {qualities.map((q) => (
                <div
                  key={q.title}
                  className="glass glass-hover border border-[rgba(99,102,241,0.12)] rounded-xl p-4"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3">
                    {q.icon}
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{q.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{q.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Text content */}
          <div>
            <div className="space-y-5 text-slate-400 text-base leading-relaxed mb-10">
              <p>
                I&apos;m a software engineer with hands-on experience across multiple backend ecosystems including{" "}
                <span className="text-indigo-300 font-medium">Java (Spring Boot)</span>,{" "}
                <span className="text-indigo-300 font-medium">Python (FastAPI, Django)</span>, and{" "}
                <span className="text-indigo-300 font-medium">PHP (Laravel)</span>.
              </p>
              <p>
                I don&apos;t just learn frameworks — I use them to build complete, real-world systems. My work focuses
                on backend architecture, API design, payment integrations, and full-stack application development.
              </p>
              <p>
                I&apos;ve worked in agile environments, collaborated with teams, and contributed to improving system
                performance. What sets me apart is that I actively test products in real conditions — onboarding real
                users, collecting feedback, and iterating. That&apos;s something many developers never reach.
              </p>
              <p>
                Currently, I&apos;m transitioning from just building features to{" "}
                <span className="text-white font-medium">
                  thinking in terms of complete systems — scalability, reliability, and real-world usage.
                </span>
              </p>
            </div>

            {/* Current Focus */}
            <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                Current Focus
              </h3>
              <ul className="space-y-2.5">
                {currentFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://github.com/otienojj99"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-[rgba(99,102,241,0.15)] text-slate-300 hover:text-white hover:border-indigo-500/30 transition-all duration-200 text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/jasper-jabiya-2a5b06299/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-[rgba(99,102,241,0.15)] text-slate-300 hover:text-white hover:border-indigo-500/30 transition-all duration-200 text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://new-medimall.digitallyfit.top/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-indigo-500/25 text-indigo-300 hover:border-indigo-500/50 transition-all duration-200 text-sm font-medium"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Live Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
