"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Inicio", href: "#hero" },
  { label: "¿Por Qué GoFit?", href: "#beneficios" },
  { label: "Horarios", href: "#horarios" },
  { label: "Membresías", href: "#membresias" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Ubicaciones", href: "#ubicaciones" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[rgba(245,200,0,0.15)] shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleLink("#hero")}
            className="flex items-center gap-3 focus:outline-none"
            aria-label="GoFit Ecuador — ir al inicio"
          >
            <Image
              src="/logo.png"
              alt="GoFit Ecuador"
              width={48}
              height={48}
              className="object-contain"
              priority
            />
            <span className="font-display text-xl text-white hidden sm:block tracking-widest">
              GO<span className="text-gold">FIT</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegación principal">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleLink(l.href)}
                className="font-semibold text-sm text-[#CCCCCC] hover:text-[#F5C800] transition-colors duration-200 tracking-wide uppercase"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLink("#membresias")}
              className="btn-gold text-sm hidden sm:inline-block rounded-none"
            >
              ÚNETE
            </button>

            <button
              className="md:hidden text-white p-2 hover:text-[#F5C800] transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-md border-t border-[rgba(245,200,0,0.15)]">
          <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Navegación móvil">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleLink(l.href)}
                className="text-left py-3 font-semibold text-base text-[#CCCCCC] hover:text-[#F5C800] transition-colors border-b border-[rgba(255,255,255,0.05)] tracking-wide uppercase"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => handleLink("#membresias")}
              className="btn-gold mt-4 text-center"
            >
              ¡ÚNETE AHORA!
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
