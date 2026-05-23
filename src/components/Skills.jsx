// src/components/Skills.jsx
// Elevated — Luxury Editorial / Dark Precision aesthetic

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Atom, Database, Server, Smartphone,
  Code2, Box, Cpu, AppWindow,
} from "lucide-react";

const skills = [
  {
    index: "01",
    title: "Frontend Engineering",
    tech: "React",
    icon: Atom,
    desc: "Immersive UI systems, fluid animations, scalable component architecture, and premium frontend experiences that users remember.",
    accent: "#22d3ee",      // cyan
    accentDim: "rgba(34,211,238,0.08)",
    accentBorder: "rgba(34,211,238,0.18)",
    accentGlow: "rgba(34,211,238,0.25)",
  },
  {
    index: "02",
    title: "Backend Systems",
    tech: "Node.js",
    icon: Server,
    desc: "REST APIs, authentication systems, scalable micro-services, and production-grade backend architecture built to last.",
    accent: "#34d399",
    accentDim: "rgba(52,211,153,0.08)",
    accentBorder: "rgba(52,211,153,0.18)",
    accentGlow: "rgba(52,211,153,0.25)",
  },
  {
    index: "03",
    title: "Database Design",
    tech: "MongoDB",
    icon: Database,
    desc: "Efficient schema design, optimised aggregation pipelines, and scalable database management for demanding workloads.",
    accent: "#a3e635",
    accentDim: "rgba(163,230,53,0.08)",
    accentBorder: "rgba(163,230,53,0.18)",
    accentGlow: "rgba(163,230,53,0.25)",
  },
  {
    index: "04",
    title: "Mobile Development",
    tech: "React Native",
    icon: Smartphone,
    desc: "Cross-platform mobile experiences with native feel, smooth gesture interactions, and optimised render performance.",
    accent: "#38bdf8",
    accentDim: "rgba(56,189,248,0.08)",
    accentBorder: "rgba(56,189,248,0.18)",
    accentGlow: "rgba(56,189,248,0.25)",
  },
  {
    index: "05",
    title: "Programming & AI",
    tech: "Python",
    icon: Code2,
    desc: "Automation pipelines, AI-powered workflows, scripting infrastructure, and intelligent application development.",
    accent: "#fbbf24",
    accentDim: "rgba(251,191,36,0.08)",
    accentBorder: "rgba(251,191,36,0.18)",
    accentGlow: "rgba(251,191,36,0.25)",
  },
  {
    index: "06",
    title: "DevOps & Containers",
    tech: "Docker",
    icon: AppWindow,
    desc: "Deployment workflows, containerised applications, CI/CD fundamentals, and infrastructure that scales without friction.",
    accent: "#818cf8",
    accentDim: "rgba(129,140,248,0.08)",
    accentBorder: "rgba(129,140,248,0.18)",
    accentGlow: "rgba(129,140,248,0.25)",
  },
  {
    index: "07",
    title: "Relational Databases",
    tech: "PostgreSQL",
    icon: Box,
    desc: "Structured database systems, optimised queries, indexing strategies, and rock-solid data consistency at scale.",
    accent: "#a78bfa",
    accentDim: "rgba(167,139,250,0.08)",
    accentBorder: "rgba(167,139,250,0.18)",
    accentGlow: "rgba(167,139,250,0.25)",
  },
  {
    index: "08",
    title: "AI Systems",
    tech: "Computer Vision",
    icon: Cpu,
    desc: "Pose detection, intelligent feedback loops, real-time AI inference, and modern vision-based application integrations.",
    accent: "#f472b6",
    accentDim: "rgba(244,114,182,0.08)",
    accentBorder: "rgba(244,114,182,0.18)",
    accentGlow: "rgba(244,114,182,0.25)",
  },
];

/* ── Magnetic tilt card ─────────────────────────────────────────── */
function SkillCard({ skill, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 200, damping: 22 });
  const springY = useSpring(rawY, { stiffness: 200, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);

  const glowX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);

  function onMove(e) {
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    rawX.set(0);
    rawY.set(0);
    setHovered(false);
  }

  const Icon = skill.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-60px" }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: "1200px",
      }}
      className="relative group cursor-default"
    >
      {/* outer glow ring */}
      <motion.div
        animate={hovered
          ? { opacity: 1, scale: 1.04 }
          : { opacity: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{ boxShadow: `0 0 60px 10px ${skill.accentGlow}` }}
        className="absolute inset-0 rounded-[28px] pointer-events-none"
      />

      {/* card surface */}
      <div
        className="relative overflow-hidden rounded-[28px] h-full"
        style={{
          background: hovered
            ? `linear-gradient(135deg, ${skill.accentDim} 0%, rgba(255,255,255,0.02) 100%)`
            : "rgba(255,255,255,0.025)",
          border: `1px solid ${hovered ? skill.accentBorder : "rgba(255,255,255,0.07)"}`,
          backdropFilter: "blur(24px)",
          transition: "background 0.5s, border 0.5s",
        }}
      >
        {/* mouse-follow spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${glowX} ${glowY}, ${skill.accentDim}, transparent 70%)`,
            transition: "opacity 0.4s",
          }}
        />

        {/* top shimmer line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${skill.accent}55, transparent)`,
            opacity: hovered ? 1 : 0.3,
            transition: "opacity 0.4s",
          }}
        />

        <div className="relative z-10 p-8 flex flex-col h-full">
          {/* number + icon row */}
          <div className="flex items-start justify-between mb-10">
            <span
              className="font-mono text-[11px] tracking-[0.25em] select-none"
              style={{ color: skill.accent, opacity: 0.7 }}
            >
              {skill.index}
            </span>

            <motion.div
              animate={hovered ? { rotate: 6, scale: 1.1 } : { rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: `${skill.accentDim}`,
                border: `1px solid ${skill.accentBorder}`,
              }}
            >
              <Icon size={24} style={{ color: skill.accent }} />
            </motion.div>
          </div>

          {/* tech label */}
          <p
            className="text-[10px] uppercase tracking-[0.3em] mb-2 font-medium"
            style={{ color: skill.accent, opacity: 0.65 }}
          >
            {skill.tech}
          </p>

          {/* title */}
          <h3
            className="text-xl font-semibold leading-snug mb-4"
            style={{ color: "#f1f5f9" }}
          >
            {skill.title}
          </h3>

          {/* description */}
          <p
            className="text-sm leading-relaxed flex-1"
            style={{ color: "rgba(148,163,184,0.85)" }}
          >
            {skill.desc}
          </p>

          {/* footer */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#4ade80" }}
              />
              <span className="text-[11px] tracking-wide" style={{ color: "rgba(100,116,139,0.9)" }}>
                Production Ready
              </span>
            </div>

            <motion.span
              animate={hovered ? { x: 4, opacity: 1 } : { x: 0, opacity: 0.3 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ color: skill.accent, fontSize: 16 }}
            >
              ↗
            </motion.span>
          </div>
        </div>

        {/* corner grain orb */}
        <div
          className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${skill.accentDim} 0%, transparent 70%)`,
            filter: "blur(30px)",
          }}
        />
      </div>
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-40 px-6 overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* ── BG ── */}
      <div className="absolute inset-0 -z-10">
        {/* fine grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />

        {/* subtle diagonal rules */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.015]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="diag" patternUnits="userSpaceOnUse" width="64" height="64" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="64" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diag)" />
        </svg>

        {/* ambient glows */}
        <div
          className="absolute"
          style={{
            top: "-10%", left: "-5%",
            width: 700, height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "-10%", right: "-5%",
            width: 700, height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(244,114,182,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute"
          style={{
            top: "40%", left: "50%", transform: "translateX(-50%)",
            width: 800, height: 400,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(167,139,250,0.04) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* ── HEADER ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            {/* eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10 bg-cyan-400/40" />
              <span
                className="text-[10px] uppercase tracking-[0.5em] font-medium"
                style={{ color: "rgba(34,211,238,0.6)" }}
              >
                Capabilities
              </span>
            </div>

            <h2
              className="leading-[0.9] tracking-tight"
              style={{
                fontSize: "clamp(3rem, 8vw, 6.5rem)",
                fontWeight: 700,
                color: "#f8fafc",
              }}
            >
              Engineering{" "}
              <span style={{ color: "rgba(248,250,252,0.2)" }}>
                premium
              </span>
              <br />
              <span style={{ color: "rgba(248,250,252,0.2)" }}>
                digital
              </span>{" "}
              experiences.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="max-w-sm"
          >
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "rgba(148,163,184,0.75)" }}
            >
              Focused on creating scalable products with immersive interfaces,
              performant systems, and modern architecture across web, mobile,
              and AI ecosystems.
            </p>

            {/* stat row */}
            <div className="flex items-center gap-8">
              {[["8", "Core Skills"], ["3+", "Years"], ["∞", "Drive"]].map(([num, label]) => (
                <div key={label}>
                  <p
                    className="font-semibold text-2xl leading-none mb-1"
                    style={{ color: "#f1f5f9" }}
                  >
                    {num}
                  </p>
                  <p
                    className="text-[11px] uppercase tracking-widest"
                    style={{ color: "rgba(100,116,139,0.8)" }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {skills.map((skill, i) => (
            <SkillCard key={skill.tech} skill={skill} index={i} />
          ))}
        </div>

        {/* ── BOTTOM RULE ── */}
        
      </div>

    </section>
  );
}