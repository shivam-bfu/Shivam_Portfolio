import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Particles from "./components/Particle";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-white" style={{ background: "#00000F" }}>

      {/* ═══════════════════════════════════════════════════════════
          DEEP SPACE BACKGROUND
      ═══════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 -z-50 overflow-hidden">

        {/* Absolute void base */}
        <div className="absolute inset-0" style={{ background: "#00000F" }} />

        {/* Milky Way arm — faint diagonal nebula sweep */}
        <div
          className="absolute"
          style={{
            top: "-20%",
            left: "-30%",
            width: "160%",
            height: "160%",
            background: "conic-gradient(from 120deg at 40% 50%, transparent 60%, rgba(120,160,255,0.03) 70%, rgba(180,120,255,0.04) 78%, rgba(120,160,255,0.03) 85%, transparent 95%)",
            filter: "blur(60px)",
            transform: "rotate(-18deg)",
          }}
        />

        {/* Nebula cloud 1 — top left, cool blue */}
        <div
          className="absolute rounded-full"
          style={{
            top: "-5%",
            left: "-5%",
            width: 800,
            height: 600,
            background: "radial-gradient(ellipse, rgba(56,100,255,0.055) 0%, rgba(100,60,200,0.03) 50%, transparent 70%)",
            filter: "blur(90px)",
          }}
        />

        {/* Nebula cloud 2 — bottom right, warm purple-rose */}
        <div
          className="absolute rounded-full"
          style={{
            bottom: "-10%",
            right: "-5%",
            width: 900,
            height: 700,
            background: "radial-gradient(ellipse, rgba(180,60,180,0.05) 0%, rgba(120,40,160,0.03) 50%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />

        {/* Nebula cloud 3 — mid page, teal whisper */}
        <div
          className="absolute"
          style={{
            top: "35%",
            right: "10%",
            width: 600,
            height: 400,
            background: "radial-gradient(ellipse, rgba(0,180,200,0.03) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        {/* Distant star cluster glow — center */}
        <div
          className="absolute"
          style={{
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 400,
            height: 400,
            background: "radial-gradient(circle, rgba(255,255,255,0.012) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
        />

        {/* Deep space vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,8,0.92) 100%)",
          }}
        />

        {/* Film grain / cosmic dust */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.022]" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

      </div>

      {/* ═══════════════════════════════════════════════════════════
          PARTICLES (stars + shooting stars)
      ═══════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <Particles />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          UI
      ═══════════════════════════════════════════════════════════ */}
      <div className="relative z-20">
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Footer />
      </div>

    </div>
  );
}