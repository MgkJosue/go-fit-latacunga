"use client";

import { motion } from "framer-motion";
import { Award, Flame, Apple } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "Entrenadores Certificados",
    desc: "Profesionales con certificaciones nacionales e internacionales. Cada plan está personalizado para tus metas reales, sin atajos.",
    accent: "border-l-4 border-[#F5C800]",
  },
  {
    icon: Flame,
    title: "Clases Grupales Dinámicas",
    desc: "Rumba, Fit Combat, Yoga, Cardio Hit, Funcional, Spinning. Energía colectiva que te empuja más allá de tus límites.",
    accent: "border-l-4 border-[#F5C800]",
  },
  {
    icon: Apple,
    title: "Plan Nutricional Personalizado",
    desc: "La nutrición correcta amplifica cada entrenamiento. Recibe un plan diseñado para tu cuerpo, tu ritmo y tus objetivos.",
    accent: "border-l-4 border-[#F5C800]",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Benefits() {
  return (
    <section id="beneficios" className="section-py bg-[#0A0A0A] grid-bg">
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
            Por qué elegirnos
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            ¿POR QUÉ <span className="text-gold">GOFIT?</span>
          </h2>
          <div className="line-gold" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                className={`card-gym rounded-lg p-8 ${item.accent} group`}
              >
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-6"
                  style={{ background: "rgba(245,200,0,0.1)" }}
                >
                  <Icon
                    size={28}
                    className="text-[#F5C800] group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-display text-white text-2xl mb-3">{item.title}</h3>
                <p className="text-[#AAAAAA] text-base leading-relaxed font-medium">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
