"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const locations = [
  {
    city: "Latacunga",
    address: "Av. Rumiñahui y Calle Dos de Mayo",
    phone: "0984624769",
    hours: "Lun–Vie: 06:00–21:00 · Sáb: 08:00–14:00",
    mapLink:
      "https://maps.google.com/?q=Av+Rumi%C3%B1ahui+y+Calle+Dos+de+Mayo+Latacunga+Ecuador",
  },
  {
    city: "Machachi",
    address: "Av. Pablo Guarderas y II Transversal",
    phone: "0981753370",
    hours: "Lun–Vie: 07:00–20:00 · Sáb: 09:00–14:00",
    mapLink:
      "https://maps.google.com/?q=Av+Pablo+Guarderas+y+II+Transversal+Machachi+Ecuador",
  },
];

export default function Locations() {
  return (
    <section
      id="ubicaciones"
      className="section-py"
      style={{ background: "#111111" }}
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
            Encuéntranos
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            NUESTRAS <span className="text-gold">SEDES</span>
          </h2>
          <div className="line-gold" />
        </motion.div>

        {/* Location cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.city}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="card-gym rounded-lg overflow-hidden"
            >
              {/* City header */}
              <div
                className="px-8 py-5 flex items-center gap-3"
                style={{
                  background: "linear-gradient(90deg, rgba(245,200,0,0.15) 0%, transparent 100%)",
                  borderBottom: "1px solid rgba(245,200,0,0.2)",
                }}
              >
                <MapPin size={20} className="text-[#F5C800] flex-shrink-0" />
                <h3 className="font-display text-white text-2xl tracking-widest">
                  {loc.city.toUpperCase()}
                </h3>
              </div>

              {/* Details */}
              <div className="px-8 py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#F5C800] mt-0.5 flex-shrink-0" />
                  <span className="text-[#CCCCCC] font-medium">{loc.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#F5C800] flex-shrink-0" />
                  <a
                    href={`tel:+593${loc.phone}`}
                    className="text-[#CCCCCC] font-medium hover:text-[#F5C800] transition-colors"
                  >
                    {loc.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-[#F5C800] mt-0.5 flex-shrink-0" />
                  <span className="text-[#CCCCCC] font-medium text-sm">{loc.hours}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-sm flex-1 text-center py-2.5"
                  >
                    VER EN MAPA
                  </a>
                  <a
                    href={`https://wa.me/593${loc.phone}?text=Hola%20GoFit,%20quiero%20informaci%C3%B3n%20sobre%20las%20membresias`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold text-sm flex-1 text-center py-2.5"
                  >
                    WHATSAPP
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://www.instagram.com/gofit_ecuador/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#F5C800] font-semibold hover:text-white transition-colors group"
          >
            <span className="group-hover:scale-110 transition-transform inline-block">
              <InstagramIcon size={24} />
            </span>
            @gofit_ecuador
          </a>
        </motion.div>
      </div>
    </section>
  );
}
