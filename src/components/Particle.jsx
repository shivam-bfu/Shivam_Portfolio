import { useEffect, useRef } from "react";

export default function Particles() {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];
    let shootingStars = [];
    let raf;
    let W, H;

    const CFG = {
      particleCount: 160,        // more stars = denser sky
      connectionDist: 0,         // no constellation lines in space theme
      mouseRadius: 220,
      mouseStrength: 0.00035,
      damping: 0.97,
      shootingStarInterval: 3200,
      maxShootingStars: 2,
    };

    // star color palette — realistic space whites/blues/warm yellows
    const STAR_COLORS = [
      [255, 255, 255],   // pure white
      [200, 220, 255],   // blue-white (hot star)
      [255, 245, 210],   // warm yellow-white (sun-like)
      [180, 200, 255],   // soft blue
      [255, 255, 240],   // cool white
    ];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function onMouseMove(e) {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    }
    window.addEventListener("mousemove", onMouseMove);

    function rand(a, b) { return Math.random() * (b - a) + a; }

    // ── Stars (particles) ────────────────────────────────────────
    function createParticle() {
      const col = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
      const isBright = Math.random() > 0.85;
      return {
        x: rand(0, W),
        y: rand(0, H),
        vx: rand(-0.12, 0.12),
        vy: rand(-0.08, 0.08),
        size: isBright ? rand(1.2, 2.2) : rand(0.3, 1.0),
        alpha: isBright ? rand(0.6, 1.0) : rand(0.15, 0.5),
        // twinkle
        twinkleSpeed: rand(0.005, 0.02),
        twinklePhase: rand(0, Math.PI * 2),
        col,
        bright: isBright,
      };
    }

    for (let i = 0; i < CFG.particleCount; i++) {
      particles.push(createParticle());
    }

    // ── Shooting stars ───────────────────────────────────────────
    function createShootingStar() {
      const angle = rand(Math.PI / 5, Math.PI / 3.5);
      return {
        x: rand(W * 0.05, W * 0.75),
        y: rand(0, H * 0.4),
        angle,
        speed: rand(8, 18),
        len: rand(120, 280),
        life: 1.0,
        decay: rand(0.007, 0.016),
        width: rand(0.7, 1.8),
      };
    }

    let shootingStarTimer = rand(800, CFG.shootingStarInterval);

    // ── Animation ────────────────────────────────────────────────
    let last = performance.now();
    let tick = 0;

    function animate(now) {
      const dt = Math.min(now - last, 32);
      last = now;
      tick++;
      shootingStarTimer += dt;

      ctx.clearRect(0, 0, W, H);

      // ── Draw stars ──
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // mouse gravity — subtle repulsion creates a nice parting-of-stars effect
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < CFG.mouseRadius * CFG.mouseRadius) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / CFG.mouseRadius) * CFG.mouseStrength;
          p.vx += dx * force;
          p.vy += dy * force;
        }

        p.vx *= CFG.damping;
        p.vy *= CFG.damping;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = W;
        else if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        else if (p.y > H) p.y = 0;

        // twinkle
        p.twinklePhase += p.twinkleSpeed;
        const twinkle = 0.7 + 0.3 * Math.sin(p.twinklePhase);
        const a = p.alpha * twinkle;

        const [r, g, b] = p.col;

        // bright stars get a soft cross-diffraction spike
        if (p.bright) {
          const spike = p.size * 4;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
          grad.addColorStop(0, `rgba(${r},${g},${b},${a * 0.6})`);
          grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // horizontal spike
          ctx.beginPath();
          ctx.moveTo(p.x - spike, p.y);
          ctx.lineTo(p.x + spike, p.y);
          ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          // vertical spike
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - spike);
          ctx.lineTo(p.x, p.y + spike);
          ctx.stroke();
        }

        // core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
        ctx.fill();
      }

      // ── Shooting stars ──
      if (
        shootingStarTimer > CFG.shootingStarInterval &&
        shootingStars.length < CFG.maxShootingStars
      ) {
        shootingStars.push(createShootingStar());
        shootingStarTimer = 0;
      }

      shootingStars = shootingStars.filter(s => s.life > 0);

      shootingStars.forEach(s => {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life -= s.decay;

        const tailX = s.x - Math.cos(s.angle) * s.len;
        const tailY = s.y - Math.sin(s.angle) * s.len;

        // gradient trail: bright white head → icy blue → transparent tail
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0,   `rgba(255,255,255,${s.life * 0.95})`);
        grad.addColorStop(0.15, `rgba(220,235,255,${s.life * 0.6})`);
        grad.addColorStop(0.5,  `rgba(180,210,255,${s.life * 0.2})`);
        grad.addColorStop(1,    `rgba(150,190,255,0)`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.width;
        ctx.stroke();

        // head glow
        const headGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.width * 5);
        headGrad.addColorStop(0, `rgba(255,255,255,${s.life * 0.8})`);
        headGrad.addColorStop(1, `rgba(200,225,255,0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.width * 5, 0, Math.PI * 2);
        ctx.fillStyle = headGrad;
        ctx.fill();
      });

      raf = requestAnimationFrame(animate);
    }

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ opacity: 0.9 }}
      className="fixed inset-0 z-[-40] pointer-events-none"
    />
  );
}