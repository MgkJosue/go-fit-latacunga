"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number; y: number; vx: number; vy: number; size: number; alpha: number;
    }[] = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.6 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lines between close particles
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((q) => {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(245,200,0,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      });

      // Dots
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,200,0,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const scrollToNext = () => {
    document.querySelector("#beneficios")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="GoFit Ecuador — Héroe"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80&auto=format')",
        }}
        aria-hidden="true"
      />

      {/* Dark overlay + gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.80) 50%, rgba(10,10,10,0.88) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Gold accent bar top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#F5C800]" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20 pb-24">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[rgba(245,200,0,0.12)] border border-[rgba(245,200,0,0.3)] rounded-full px-4 py-2 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#F5C800] animate-pulse-ring" />
          <span className="text-[#F5C800] text-sm font-semibold tracking-widest uppercase">
            Sport For Life · Ecuador
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-glow-gold leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 10vw, 7.5rem)" }}
        >
          ENTRENA <span className="text-gold">CUERPO,</span>
          <br />
          MENTE Y{" "}
          <span
            className="text-gold relative inline-block"
            style={{
              WebkitTextStroke: "0px",
            }}
          >
            ACTITUD
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#CCCCCC] text-xl md:text-2xl font-medium max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Tu mejor versión te está esperando.
          <br />
          <span className="text-white font-semibold">Latacunga · Machachi</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() =>
              document.querySelector("#membresias")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-gold text-lg px-10 py-4 rounded-none font-display tracking-widest w-full sm:w-auto"
          >
            ¡INSCRÍBETE YA!
          </button>
          <button
            onClick={() =>
              document.querySelector("#beneficios")?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-outline-gold text-base px-8 py-4 w-full sm:w-auto"
          >
            CONOCE MÁS
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center mt-16 pt-8 border-t border-[rgba(255,255,255,0.08)]"
        >
          {[
            { num: "3,387+", label: "Seguidores" },
            { num: "5+", label: "Años de experiencia" },
            { num: "2", label: "Sedes en Ecuador" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-gold text-4xl md:text-5xl glow-gold-sm leading-none">
                {s.num}
              </div>
              <div className="text-[#999] text-sm font-medium tracking-widest uppercase mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#F5C800] animate-float focus:outline-none"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  );
}
