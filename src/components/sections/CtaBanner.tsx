"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function CtaBanner() {
  return (
    <section
      aria-label="Llamada a la acción"
      className="relative py-20 overflow-hidden"
      style={{ background: "#F5C800" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #0A0A0A 0, #0A0A0A 1px, transparent 0, transparent 50%)",
          backgroundSize: "10px 10px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Zap
            size={40}
            className="text-[#0A0A0A] mx-auto mb-4 opacity-70"
            aria-hidden="true"
          />
          <h2
            className="font-display text-[#0A0A0A] leading-tight mb-4"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}
          >
            TU MEJOR VERSIÓN
            <br />
            EMPIEZA HOY
          </h2>
          <p className="text-[#1A1A1A] text-lg font-semibold mb-8 max-w-md mx-auto">
            Sin excusas. Sin demoras. El momento perfecto no existe — existe el momento en que decides actuar.
          </p>
          <button
            onClick={() =>
              document.querySelector("#membresias")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-block bg-[#0A0A0A] text-[#F5C800] font-display text-lg px-12 py-4 tracking-widest transition-all duration-300 hover:bg-[#1A1A1A] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:-translate-y-1"
          >
            VER MEMBRESÍAS
          </button>
        </motion.div>
      </div>
    </section>
  );
}
