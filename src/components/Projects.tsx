const projects = [
  {
    title: "E-Commerce Platform",
    subtitle: "Full Stack",
    description:
      "A complete online shopping platform with product management, dynamic filtering, cart & checkout, discount logic, and order tracking.",
    tags: ["React", "Laravel", "MySQL", "Tailwind"],
    highlights: [
      "Product management with categories & images",
      "Dynamic filtering (price, size, color)",
      "Cart, checkout & discount logic",
      "Order tracking & management",
    ],
    color: "from-indigo-500 to-violet-500",
    glow: "rgba(99,102,241,0.15)",
    icon: "🛒",
    featured: true,
  },
  {
    title: "Payment Integration System",
    subtitle: "Payment Gateway",
    description:
      "Integrated real-world payment solutions with M-Pesa Daraja API and PayPal, complete with callback handling and transaction tracking.",
    tags: ["M-Pesa", "PayPal", "FastAPI", "Python"],
    highlights: [
      "M-Pesa Daraja API with STK push",
      "PayPal checkout integration",
      "Real-time callback handling",
      "Transaction status tracking",
    ],
    color: "from-emerald-500 to-teal-500",
    glow: "rgba(16,185,129,0.15)",
    icon: "💳",
    featured: true,
  },
  {
    title: "Mobile App + Backend",
    subtitle: "Flutter · FastAPI",
    description:
      "A Flutter mobile app backed by a FastAPI server with JWT authentication, persistent login, and planned AI-powered features.",
    tags: ["Flutter", "FastAPI", "JWT", "SQLite"],
    highlights: [
      "JWT-based authentication system",
      "API-driven architecture",
      "Persistent login sessions",
      "Planned AI-powered features",
    ],
    color: "from-cyan-500 to-blue-500",
    glow: "rgba(6,182,212,0.15)",
    icon: "📱",
    featured: false,
  },
  {
    title: "AI Skin Analysis System",
    subtitle: "Machine Learning",
    description:
      "ML model for skin condition classification using transfer learning (MobileNetV2). Handles multi-class dataset covering acne, eczema, psoriasis, and more.",
    tags: ["Python", "MobileNetV2", "TensorFlow", "AI/ML"],
    highlights: [
      "Transfer learning with MobileNetV2",
      "Multi-class skin condition classification",
      "Mobile & web app ready",
      "Acne, eczema, psoriasis detection",
    ],
    color: "from-rose-500 to-pink-500",
    glow: "rgba(244,63,94,0.15)",
    icon: "🤖",
    featured: false,
  },
  {
    title: "Inventory & POS System",
    subtitle: "Desktop · JavaFX",
    description:
      "A desktop-based Point of Sale and inventory management system with structured FXML UI, category management, and stock tracking.",
    tags: ["Java", "JavaFX", "FXML", "SQLite"],
    highlights: [
      "Category and product management",
      "Real-time stock tracking",
      "Structured desktop UI (FXML)",
      "SQLite database integration",
    ],
    color: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.15)",
    icon: "📦",
    featured: false,
  },
  {
    title: "Medimall Platform",
    subtitle: "Collaborative · Real-world",
    description:
      "Collaborated in building a real-world healthcare platform. Contributed to debugging, optimization, and improving load times and system performance.",
    tags: ["Team Project", "Optimization", "Debugging"],
    highlights: [
      "Real-world healthcare platform",
      "Improved performance & load times",
      "Contributed to debugging",
      "System optimization work",
    ],
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.15)",
    icon: "🏥",
    liveUrl: "https://new-medimall.digitallyfit.top/",
    featured: false,
  },
];

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-3">What I&apos;ve built</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Real systems built for real users — from payment platforms to AI-driven applications.
          </p>
        </div>

        {/* Featured projects (large cards) */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project) => (
            <div
              key={project.title}
              className="glass glass-hover border border-[rgba(99,102,241,0.12)] rounded-2xl p-7 relative overflow-hidden group"
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 30% 30%, ${project.glow}, transparent 70%)` }}
              />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg`}
                      style={{ boxShadow: `0 4px 20px ${project.glow}` }}
                    >
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{project.title}</h3>
                      <p className={`text-xs font-medium bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg glass border border-white/10 text-slate-400 hover:text-white transition-colors"
                      aria-label="View live project"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                {/* Highlights */}
                <ul className="space-y-2 mb-5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${project.color} flex-shrink-0 mt-1.5`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rest of projects (smaller cards) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rest.map((project) => (
            <div
              key={project.title}
              className="glass glass-hover border border-[rgba(99,102,241,0.12)] rounded-2xl p-5 relative overflow-hidden group"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${project.glow}, transparent 70%)` }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{project.icon}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-500 hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{project.title}</h3>
                <p className={`text-xs font-medium bg-gradient-to-r ${project.color} bg-clip-text text-transparent mb-3`}>
                  {project.subtitle}
                </p>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tech-tag text-[10px] px-2 py-1">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
