"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "BÁSICO",
    price: "$25",
    period: "/mes",
    badge: null,
    desc: "Perfecto para empezar tu cambio.",
    features: [
      "Acceso ilimitado al gimnasio",
      "Uso de equipos y pesas",
      "1 clase grupal por semana",
      "Orientación inicial de entrenamiento",
      "Casillero asignado",
    ],
    cta: "Comenzar",
    highlight: false,
  },
  {
    name: "PREMIUM",
    price: "$45",
    period: "/mes",
    badge: "MÁS POPULAR",
    desc: "El balance ideal entre precio y resultado.",
    features: [
      "Acceso ilimitado al gimnasio",
      "Clases grupales ilimitadas",
      "Plan nutricional personalizado",
      "2 sesiones con entrenador/mes",
      "Acceso a ambas sedes",
      "Seguimiento de progreso mensual",
    ],
    cta: "¡Lo quiero!",
    highlight: true,
  },
  {
    name: "FULL",
    price: "$70",
    period: "/mes",
    badge: "ELITE",
    desc: "Para quienes van en serio.",
    features: [
      "Todo lo del plan Premium",
      "Entrenador personal dedicado",
      "Plan nutricional semanal actualizado",
      "Análisis corporal mensual",
      "Acceso prioritario a horarios",
      "Descuentos en suplementos",
    ],
    cta: "Quiero el FULL",
    highlight: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Memberships() {
  return (
    <section id="membresias" className="section-py bg-[#0A0A0A] grid-bg">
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
            Elige tu plan
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            MEMBRESÍAS <span className="text-gold">GOFIT</span>
          </h2>
          <div className="line-gold" />
          <p className="text-[#999] mt-5 max-w-md mx-auto font-medium">
            Sin contratos largos. Sin letra pequeña. Solo resultados.
          </p>
        </motion.div>

        {/* Plans */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className={`relative rounded-lg overflow-visible group ${
                plan.highlight
                  ? "border-2 border-[#F5C800] shadow-[0_0_40px_rgba(245,200,0,0.2)] scale-[1.03]"
                  : "border border-[rgba(255,255,255,0.08)]"
              } bg-[#1A1A1A]`}
              style={{
                transition: "all 0.3s ease",
              }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-[#F5C800] text-[#0A0A0A] font-display text-sm tracking-widest px-4 py-1 flex items-center gap-1">
                    {plan.highlight && <Zap size={12} />}
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="p-8 pt-10">
                {/* Plan name */}
                <h3 className="font-display text-white text-2xl tracking-widest mb-1">
                  {plan.name}
                </h3>
                <p className="text-[#888] text-sm mb-6">{plan.desc}</p>

                {/* Price */}
                <div className="flex items-end gap-1 mb-8">
                  <span
                    className="font-display leading-none"
                    style={{
                      fontSize: "3.5rem",
                      color: plan.highlight ? "#F5C800" : "#FFFFFF",
                    }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-[#888] text-base mb-2">{plan.period}</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: "#F5C800" }}
                      />
                      <span className="text-[#CCCCCC] text-sm font-medium">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() =>
                    document.querySelector("#ubicaciones")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={`w-full py-3 font-display text-base tracking-widest transition-all duration-300 ${
                    plan.highlight
                      ? "bg-[#F5C800] text-[#0A0A0A] hover:bg-[#FFD700] hover:shadow-[0_0_24px_rgba(245,200,0,0.5)]"
                      : "border border-[#F5C800] text-[#F5C800] hover:bg-[#F5C800] hover:text-[#0A0A0A]"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#666] text-sm mt-10 font-medium"
        >
          * Precios referenciales. Consulta con nosotros para promociones vigentes.
        </motion.p>
      </div>
    </section>
  );
}
