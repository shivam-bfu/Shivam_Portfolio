import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const projects = [
  {
    index: "01",
    title: "VitalWatch",
    category: "AI Fitness Platform",
    year: "2025",
    description:
      "AI-powered exercise posture detection platform with real-time feedback, rep counting, pose analysis, and subscription-based access.",
    tech: ["React", "Node.js", "MongoDB", "Python", "Computer Vision"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop",
    accent: "#22d3ee",
    accentDim: "rgba(34,211,238,0.07)",
    accentBorder: "rgba(34,211,238,0.2)",
    accentGlow: "rgba(34,211,238,0.18)",
    tag: "AI · Vision",
  },
  {
    index: "02",
    title: "Vault",
    category: "Secure Messaging App",
    year: "2025",
    description:
      "Privacy-focused encrypted messaging platform built with React Native featuring zero-knowledge architecture and ephemeral communication.",
    tech: ["React Native", "Encryption", "Node.js", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop",
    accent: "#f472b6",
    accentDim: "rgba(244,114,182,0.07)",
    accentBorder: "rgba(244,114,182,0.2)",
    accentGlow: "rgba(244,114,182,0.18)",
    tag: "Mobile · Security",
  },
  {
    index: "03",
    title: "Doc Scanner",
    category: "Mobile Productivity",
    year: "2025",
    description:
      "Document scanning mobile application with live edge detection, image enhancement, smart cropping, and PDF conversion.",
    tech: ["React Native", "Camera APIs", "PDF", "Image Processing"],
    image:
      "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=1600&auto=format&fit=crop",
    accent: "#fbbf24",
    accentDim: "rgba(251,191,36,0.07)",
    accentBorder: "rgba(251,191,36,0.2)",
    accentGlow: "rgba(251,191,36,0.18)",
    tag: "Mobile · Productivity",
  },
];

/* ── Individual project card ─────────────────────────────────────── */
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-3deg", "3deg"]);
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

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-80px" }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1400px",
      }}
      className="relative group"
    >
      {/* outer glow */}
      <motion.div
        animate={hovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 rounded-[36px] pointer-events-none"
        style={{ boxShadow: `0 0 80px 8px ${project.accentGlow}` }}
      />

      {/* card */}
      <div
        className="relative overflow-hidden rounded-[36px]"
        style={{
          border: `1px solid ${hovered ? project.accentBorder : "rgba(255,255,255,0.07)"}`,
          background: hovered
            ? `linear-gradient(135deg, ${project.accentDim}, rgba(255,255,255,0.02))`
            : "rgba(255,255,255,0.025)",
          backdropFilter: "blur(28px)",
          transition: "border 0.5s, background 0.5s",
        }}
      >
        {/* spotlight follow */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(400px circle at ${glowX} ${glowY}, ${project.accentDim}, transparent 65%)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s",
          }}
        />

        {/* top shimmer */}
        <div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent 10%, ${project.accent}60, transparent 90%)`,
            opacity: hovered ? 1 : 0.25,
            transition: "opacity 0.4s",
          }}
        />

        <div className={`relative z-10 grid lg:grid-cols-2 ${isEven ? "" : "lg:[&>*:first-child]:order-2"}`}>

          {/* ── IMAGE PANEL ── */}
          <div className="relative overflow-hidden min-h-[340px] lg:min-h-[420px]">
            <motion.img
              animate={hovered ? { scale: 1.07 } : { scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* dark overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, rgba(4,7,17,0.15), rgba(4,7,17,0.6))`,
              }}
            />

            {/* accent color wash on hover */}
            <motion.div
              animate={hovered ? { opacity: 0.15 } : { opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 pointer-events-none"
              style={{ background: project.accent }}
            />

            {/* year pill */}
            <div
              className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-sm font-medium"
              style={{
                border: `1px solid ${project.accentBorder}`,
                background: "rgba(4,7,17,0.55)",
                backdropFilter: "blur(12px)",
                color: project.accent,
              }}
            >
              {project.year}
            </div>

            {/* tag pill */}
            <div
              className="absolute top-6 right-6 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-medium"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(4,7,17,0.55)",
                backdropFilter: "blur(12px)",
                color: "rgba(148,163,184,0.8)",
              }}
            >
              {project.tag}
            </div>

            {/* index watermark */}
            <div
              className="absolute bottom-6 right-6 font-mono text-[80px] leading-none select-none pointer-events-none"
              style={{
                color: project.accent,
                opacity: 0.06,
                fontWeight: 800,
              }}
            >
              {project.index}
            </div>
          </div>

          {/* ── CONTENT PANEL ── */}
          <div className="p-10 lg:p-14 flex flex-col justify-between">
            <div>
              {/* index + category */}
              <div className="flex items-center gap-4 mb-6">
                <span
                  className="font-mono text-[11px] tracking-[0.25em]"
                  style={{ color: project.accent, opacity: 0.7 }}
                >
                  {project.index}
                </span>
                <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.07)" }} />
                <p
                  className="uppercase tracking-[0.25em] text-[10px] font-medium"
                  style={{ color: "rgba(100,116,139,0.7)" }}
                >
                  {project.category}
                </p>
              </div>

              {/* title */}
              <h3
                className="text-5xl md:text-6xl font-bold leading-[0.95] tracking-tight mb-8"
                style={{ color: "#f8fafc" }}
              >
                {project.title}
              </h3>

              {/* description */}
              <p className="text-gray-400 text-lg leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* footer */}
            <div className="mt-12">
              {/* tech pills */}
              <div className="flex flex-wrap gap-2.5 mb-10">
                {project.tech.map((item) => (
                  <motion.span
                    key={item}
                    animate={hovered ? { borderColor: project.accentBorder } : { borderColor: "rgba(255,255,255,0.08)" }}
                    transition={{ duration: 0.4 }}
                    className="px-4 py-1.5 rounded-full text-sm text-gray-300"
                    style={{
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(255,255,255,0.04)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ x: 6 }}
                className="flex items-center gap-3 text-lg font-medium group/btn"
                style={{ color: hovered ? project.accent : "rgba(248,250,252,0.8)", transition: "color 0.3s" }}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{
                    border: `1px solid ${hovered ? project.accentBorder : "rgba(255,255,255,0.12)"}`,
                    background: hovered ? project.accentDim : "rgba(255,255,255,0.04)",
                    transition: "all 0.3s",
                  }}
                >
                  →
                </span>
                View Project
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Section ─────────────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-40 px-6 overflow-hidden"
    >
      {/* BG */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        <div
          className="absolute"
          style={{
            top: "10%", left: "5%",
            width: 600, height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "10%", right: "5%",
            width: 600, height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(244,114,182,0.06) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-28"
        >
          <div>
            {/* eyebrow */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10" style={{ background: "rgba(34,211,238,0.4)" }} />
              <p className="uppercase tracking-[0.5em] text-[10px] font-medium" style={{ color: "rgba(34,211,238,0.6)" }}>
                Selected Work
              </p>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
              Featured
              <span className="block" style={{ color: "rgba(248,250,252,0.2)" }}>projects.</span>
            </h2>
          </div>

          <p className="max-w-sm text-lg leading-relaxed text-gray-400">
            A collection of immersive products focused on AI, scalability,
            modern interfaces, mobile systems, and high-performance architecture.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="space-y-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* BOTTOM RULE */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="mt-28 mb-20 h-px origin-left"
          style={{
            background: "linear-gradient(90deg, rgba(34,211,238,0.3), rgba(244,114,182,0.3), transparent)",
          }}
        />

        {/* GITHUB CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <motion.a
            href="https://github.com/shivam-bfu"
            target="_blank"
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex items-center gap-4 px-8 py-4 rounded-full overflow-hidden"
            style={{
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(20px)",
              color: "rgba(148,163,184,0.85)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.border = "1px solid rgba(34,211,238,0.25)";
              e.currentTarget.style.background = "rgba(34,211,238,0.05)";
              e.currentTarget.style.color = "#f8fafc";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
              e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              e.currentTarget.style.color = "rgba(148,163,184,0.85)";
            }}
          >
            <span className="font-medium tracking-wide">View More on GitHub</span>
            <motion.span
              className="text-lg"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              ↗
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}