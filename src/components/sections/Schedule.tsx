"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const days = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"];

const schedules: Record<string, Record<string, string[]>> = {
  latacunga: {
    LUN: ["07:00 Funcional", "10:00 Yoga", "17:00 Rumba", "19:00 Fit Combat"],
    MAR: ["06:00 Spinning", "10:00 Cardio Hit", "18:00 Funcional", "20:00 Yoga"],
    MIÉ: ["07:00 Rumba", "10:00 Fit Combat", "17:00 Spinning", "19:00 Funcional"],
    JUE: ["06:00 Funcional", "10:00 Yoga", "18:00 Cardio Hit", "20:00 Fit Combat"],
    VIE: ["07:00 Spinning", "10:00 Rumba", "17:00 Yoga", "19:00 Funcional"],
    SÁB: ["08:00 Cardio Hit", "10:00 Rumba", "12:00 Fit Combat"],
  },
  machachi: {
    LUN: ["08:00 Funcional", "11:00 Cardio Hit", "18:00 Rumba", "20:00 Yoga"],
    MAR: ["07:00 Yoga", "11:00 Funcional", "18:00 Spinning", "20:00 Fit Combat"],
    MIÉ: ["08:00 Cardio Hit", "11:00 Rumba", "18:00 Funcional", "20:00 Spinning"],
    JUE: ["07:00 Fit Combat", "11:00 Yoga", "18:00 Cardio Hit", "20:00 Funcional"],
    VIE: ["08:00 Rumba", "11:00 Spinning", "18:00 Yoga", "20:00 Fit Combat"],
    SÁB: ["09:00 Funcional", "11:00 Cardio Hit", "13:00 Rumba"],
  },
};

const classColors: Record<string, string> = {
  Rumba: "bg-[rgba(245,200,0,0.15)] text-[#F5C800]",
  "Fit Combat": "bg-[rgba(255,80,80,0.12)] text-[#FF6B6B]",
  Yoga: "bg-[rgba(80,180,120,0.12)] text-[#5BC494]",
  "Cardio Hit": "bg-[rgba(245,200,0,0.15)] text-[#F5C800]",
  Funcional: "bg-[rgba(100,160,255,0.12)] text-[#7BAEFF]",
  Spinning: "bg-[rgba(200,100,255,0.12)] text-[#D07BFF]",
};

export default function Schedule() {
  const [sede, setSede] = useState<"latacunga" | "machachi">("latacunga");

  return (
    <section id="horarios" className="section-py" style={{ background: "#111111" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#F5C800] text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Planifica tu semana
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            HORARIO DE <span className="text-gold">CLASES</span>
          </h2>
          <div className="line-gold" />
        </motion.div>

        {/* Sede toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center gap-3 mb-10"
        >
          {(["latacunga", "machachi"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSede(s)}
              className={`flex items-center gap-2 px-6 py-3 font-semibold uppercase tracking-widest text-sm transition-all duration-300 ${
                sede === s
                  ? "bg-[#F5C800] text-[#0A0A0A]"
                  : "border border-[rgba(245,200,0,0.3)] text-[#999] hover:border-[#F5C800] hover:text-[#F5C800]"
              }`}
            >
              <MapPin size={16} />
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Schedule grid */}
        <motion.div
          key={sede}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {days.map((day) => (
            <div
              key={day}
              className="card-gym rounded-lg overflow-hidden"
            >
              <div className="bg-[#F5C800] text-[#0A0A0A] text-center py-2 font-display text-lg tracking-widest">
                {day}
              </div>
              <div className="p-3 flex flex-col gap-2">
                {schedules[sede][day]?.map((cls) => {
                  const [time, ...rest] = cls.split(" ");
                  const className = rest.join(" ");
                  const colorClass =
                    classColors[className] || "bg-[rgba(255,255,255,0.06)] text-[#CCC]";
                  return (
                    <div key={cls} className="text-center">
                      <div className="text-[#999] text-xs mb-1">{time}</div>
                      <div className={`text-xs font-semibold px-2 py-1 rounded ${colorClass}`}>
                        {className}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Note */}
        <p className="text-center text-[#666] text-sm mt-8 font-medium">
          * Horarios sujetos a cambio. Consulta con tu sede para confirmación.
        </p>
      </div>
    </section>
  );
}
