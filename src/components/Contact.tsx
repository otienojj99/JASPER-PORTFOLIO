const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "Jasperjabiya6@gmail.com",
    href: "mailto:Jasperjabiya6@gmail.com",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Location",
    value: "Nairobi, Kenya",
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    label: "GitHub",
    value: "github.com/otienojj99",
    href: "https://github.com/otienojj99",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: "LinkedIn",
    value: "Jasper Jabiya",
    href: "https://www.linkedin.com/in/jasper-jabiya-2a5b06299/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0f0f1a]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/6 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-indigo-400 font-medium text-sm tracking-widest uppercase mb-3">Let&apos;s work together</p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Have a project in mind, a role to fill, or just want to connect? I&apos;m open to opportunities and
            conversations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Contact info */}
          <div className="space-y-5">
            <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7">
              <h3 className="text-white font-semibold mb-2">Ready to build something great?</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Whether you need a backend API, a full-stack application, payment integrations, or an AI-powered
                feature — I&apos;m ready to turn your idea into a working system.
              </p>
              <a
                href="mailto:Jasperjabiya6@gmail.com"
                className="group flex items-center gap-3 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold hover:opacity-90 hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-indigo-500/25 justify-center"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Send Me an Email
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Contact items */}
            {contactInfo.map((item) => (
              <div key={item.label} className="glass border border-[rgba(99,102,241,0.12)] rounded-xl px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-slate-500 text-xs">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-slate-200 text-sm font-medium hover:text-indigo-300 transition-colors truncate block"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-200 text-sm font-medium truncate">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: What I offer */}
          <div className="glass border border-[rgba(99,102,241,0.15)] rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">What I Bring to the Table</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Full-Stack Development",
                    desc: "End-to-end product development from database design to UI.",
                    color: "from-indigo-500 to-violet-500",
                  },
                  {
                    title: "Payment Systems",
                    desc: "M-Pesa Daraja, PayPal — real integrations in production.",
                    color: "from-emerald-500 to-teal-500",
                  },
                  {
                    title: "Backend Architecture",
                    desc: "Scalable APIs, authentication, and database structuring.",
                    color: "from-cyan-500 to-blue-500",
                  },
                  {
                    title: "AI Integration",
                    desc: "ML models integrated into mobile and web applications.",
                    color: "from-rose-500 to-pink-500",
                  },
                  {
                    title: "Agile Collaboration",
                    desc: "Experienced working in team environments with Git workflows.",
                    color: "from-amber-500 to-orange-500",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex-shrink-0 opacity-80 mt-0.5`} />
                    <div>
                      <h4 className="text-white text-sm font-medium">{item.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-slate-500 text-xs text-center italic">
                &quot;I don&apos;t just write code — I build systems that work in the real world.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
