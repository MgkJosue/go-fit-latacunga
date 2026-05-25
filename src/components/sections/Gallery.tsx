"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&auto=format",
    alt: "Sala de pesas GoFit",
    aspect: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80&auto=format",
    alt: "Entrenamiento funcional",
    aspect: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=80&auto=format",
    alt: "Clase grupal dinámica",
    aspect: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80&auto=format",
    alt: "Sesión de spinning",
    aspect: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=800&q=80&auto=format",
    alt: "Entrenador certificado",
    aspect: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80&auto=format",
    alt: "Área cardiovascular",
    aspect: "normal",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="section-py" style={{ background: "#0D0D0D" }}>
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
            Nuestro ambiente
          </span>
          <h2 className="font-display text-white" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
            EL <span className="text-gold">VIBE</span> GOFIT
          </h2>
          <div className="line-gold" />
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="break-inside-avoid overflow-hidden group relative"
              style={{
                borderRadius: "4px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  photo.aspect === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,10,0.7)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-white text-xs font-semibold">{photo.alt}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/gofit_ecuador/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold inline-flex items-center gap-2 text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            @gofit_ecuador · VER MÁS EN INSTAGRAM
          </a>
        </motion.div>
      </div>
    </section>
  );
}
