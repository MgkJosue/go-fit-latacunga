"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Valeria Morales",
    role: "Miembro desde 2022 · Latacunga",
    photo:
      "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=200&q=80&auto=format&fit=crop",
    quote:
      "GoFit cambió completamente mi rutina. Los entrenadores no solo te enseñan a levantar peso, te enseñan a creer en ti mismo. Perdí 12 kilos en 4 meses.",
  },
  {
    name: "Sebastián Torres",
    role: "Miembro desde 2021 · Machachi",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop",
    quote:
      "Las clases de Fit Combat son brutales de la mejor forma posible. El ambiente te contagia desde el primer día. No existe excusa para no venir.",
  },
  {
    name: "Daniela Espín",
    role: "Miembro desde 2023 · Latacunga",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
    quote:
      "El plan nutricional fue lo que marcó la diferencia para mí. Ahora entiendo qué como y por qué. El cuerpo responde cuando le das lo que necesita.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="section-py"
      style={{
        background:
          "linear-gradient(180deg, #0A0A0A 0%, #111111 50%, #0A0A0A 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#F5C800] text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Lo que dicen nuestros miembros
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            HISTORIAS <span className="text-gold">REALES</span>
          </h2>
          <div className="line-gold" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="card-gym rounded-lg p-8 relative"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-[#F5C800] opacity-30 absolute top-6 right-6"
                aria-hidden="true"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4" aria-label="5 estrellas">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-[#F5C800] text-base" aria-hidden="true">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[#CCCCCC] text-base leading-relaxed font-medium mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#F5C800]">
                  <Image
                    src={t.photo}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-[#888] text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
