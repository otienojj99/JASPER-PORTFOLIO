const techCategories = [
  {
    label: "Backend",
    color: "from-indigo-500 to-violet-500",
    glow: "rgba(99,102,241,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
      </svg>
    ),
    techs: [
      { name: "Java", sub: "Spring Boot", level: 85 },
      { name: "Python", sub: "FastAPI · Django", level: 90 },
      { name: "PHP", sub: "Laravel", level: 80 },
    ],
  },
  {
    label: "Frontend",
    color: "from-cyan-500 to-teal-500",
    glow: "rgba(6,182,212,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
      </svg>
    ),
    techs: [
      { name: "React", sub: "Hooks · Routing", level: 78 },
      { name: "Tailwind CSS", sub: "Utility-first CSS", level: 85 },
      { name: "TypeScript", sub: "Growing", level: 65 },
    ],
  },
  {
    label: "Mobile",
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
    techs: [
      { name: "Flutter", sub: "With FastAPI backend", level: 72 },
    ],
  },
  {
    label: "Database & Tools",
    color: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125m0 5.625c0 2.278 3.694 4.125 8.25 4.125s8.25-1.847 8.25-4.125" />
      </svg>
    ),
    techs: [
      { name: "MySQL / PostgreSQL", sub: "Relational DBs", level: 83 },
      { name: "SQLite", sub: "Desktop & mobile", level: 80 },
      { name: "Git", sub: "Version control", level: 88 },
    ],
  },
  {
    label: "Integrations",
    color: "from-emerald-500 to-green-500",
    glow: "rgba(16,185,129,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
    techs: [
      { name: "M-Pesa Daraja", sub: "Mobile payments", level: 90 },
      { name: "PayPal API", sub: "Online checkout", level: 82 },
      { name: "JWT Auth", sub: "Secure auth flows", level: 87 },
    ],
  },
  {
    label: "Architecture",
    color: "from-rose-500 to-pink-500",
    glow: "rgba(244,63,94,0.2)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    techs: [
      { name: "REST API Design", sub: "Best practices", level: 88 },
      { name: "System Design", sub: "Mono & Microservices", level: 75 },
      { name: "AI/ML Integration", sub: "Model deployment", level: 70 },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0f0f1a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/4 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-3">My toolkit</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-white">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            A versatile set of technologies I use to build scalable, production-ready systems.
          </p>
        </div>

        {/* Tech grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((cat) => (
            <div
              key={cat.label}
              className="glass glass-hover border border-[rgba(99,102,241,0.12)] rounded-2xl p-6"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} bg-opacity-10 flex items-center justify-center text-white shadow-lg`}
                  style={{ boxShadow: `0 4px 20px ${cat.glow}` }}
                >
                  {cat.icon}
                </div>
                <h3 className="text-white font-semibold">{cat.label}</h3>
              </div>

              {/* Tech items with bars */}
              <div className="space-y-4">
                {cat.techs.map((tech) => (
                  <div key={tech.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div>
                        <span className="text-slate-200 text-sm font-medium">{tech.name}</span>
                        <span className="text-slate-500 text-xs ml-2">{tech.sub}</span>
                      </div>
                      <span className="text-xs text-slate-500">{tech.level}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full`}
                        style={{ width: `${tech.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: Capabilities */}
        <div className="mt-16 glass border border-[rgba(99,102,241,0.15)] rounded-3xl p-8 md:p-10">
          <h3 className="text-white font-semibold text-lg mb-6 text-center">What I Can Build For You</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              "Full-stack web applications",
              "Scalable backend APIs",
              "Payment-integrated platforms",
              "E-commerce systems",
              "AI-powered features",
              "Mobile + backend systems",
              "SaaS platforms",
              "Admin dashboards",
            ].map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5 text-sm text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                {cap}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
