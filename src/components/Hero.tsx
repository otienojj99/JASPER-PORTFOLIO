"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const roles = [
  "Backend Engineer",
  "Full Stack Developer",
  "API Architect",
  "Systems Builder",
];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);
  const roleIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);

  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;

    const type = () => {
      const current = roles[roleIndex.current];
      if (isDeleting.current) {
        charIndex.current--;
        el.textContent = current.slice(0, charIndex.current);
        if (charIndex.current === 0) {
          isDeleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % roles.length;
          setTimeout(type, 400);
          return;
        }
        setTimeout(type, 50);
      } else {
        charIndex.current++;
        el.textContent = current.slice(0, charIndex.current);
        if (charIndex.current === current.length) {
          isDeleting.current = true;
          setTimeout(type, 1800);
          return;
        }
        setTimeout(type, 80);
      }
    };

    const timer = setTimeout(type, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-amber-500/6 rounded-full blur-[80px]" />
      </div>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-indigo-400/40 rounded-full animate-float"
          style={{
            top: `${15 + i * 10}%`,
            left: `${8 + i * 12}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 text-xs text-indigo-300 font-medium mb-8 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for new opportunities
            </div>

            {/* Name */}
            <h1
              className="font-[family-name:var(--font-playfair)] text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              Jasper
              <br />
              <span className="gradient-text">Jabiya</span>
            </h1>

            {/* Dynamic role */}
            <div
              className="flex items-center gap-3 mb-6 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-10 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500" />
              <p className="text-lg text-slate-400 font-medium">
                <span ref={roleRef} className="text-indigo-300" />
                <span className="inline-block w-0.5 h-5 bg-indigo-400 ml-1 animate-pulse" />
              </p>
            </div>

            {/* Description */}
            <p
              className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              I build scalable backend systems, integrate real-world payments,
              and turn ideas into production-ready applications. From APIs to
              full-stack platforms — I build things that{" "}
              <span className="text-white font-medium">
                work in the real world.
              </span>
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 mb-12 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold hover:opacity-90 hover:scale-105 transition-all duration-200 shadow-lg shadow-indigo-500/25 flex items-center gap-2"
              >
                View Projects
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="mailto:Jasperjabiya6@gmail.com"
                className="px-7 py-3.5 rounded-xl glass border border-indigo-500/20 text-slate-300 font-semibold hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200 flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Get In Touch
              </a>
            </div>

            {/* Stats */}
            <div
              className="flex flex-wrap gap-8 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              {[
                { value: "5+", label: "Projects Built" },
                { value: "3+", label: "Tech Stacks" },
                { value: "2+", label: "Years Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold gradient-text-static">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-in-right">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-amber-500/10 blur-xl animate-pulse" />
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-amber-500 opacity-30" />

              {/* Main image */}
              <div className="relative w-72 h-96 md:w-80 md:h-[440px] rounded-3xl overflow-hidden glass-hover animate-float">
                <Image
                  src="https://assets.kiloapps.io/user_e6ddef6c-b0e7-4522-9fb9-35f7ee02e118/14e6ef0d-9530-47e8-bae4-ca537afdd7cc/2f635247-ace1-4a6e-ac26-6d943349ba2a.jpg"
                  alt="Jasper Jabiya - Software Engineer"
                  fill
                  className="object-cover object-top"
                  sizes="100vw"
                  priority
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
              </div>

              {/* Floating badge: Location */}
              <div
                className="absolute -bottom-4 -left-8 glass border border-indigo-500/20 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl animate-float"
                style={{ animationDelay: "1s" }}
              >
                <span className="text-2xl">📍</span>
                <div>
                  <p className="text-xs text-slate-400">Based in</p>
                  <p className="text-sm text-white font-semibold">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              {/* Floating badge: Status */}
              <div
                className="absolute -top-4 -right-6 glass border border-emerald-500/20 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <span className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                <p className="text-sm text-white font-semibold">Open to Work</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <button
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
            aria-label="Scroll down"
          >
            <span className="text-xs">scroll</span>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
