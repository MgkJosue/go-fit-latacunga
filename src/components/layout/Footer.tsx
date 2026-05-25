import Image from "next/image";
import { Phone, MapPin } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[rgba(245,200,0,0.15)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-14">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.png"
                alt="GoFit Ecuador"
                width={56}
                height={56}
                className="object-contain"
              />
              <div>
                <div className="font-display text-2xl text-white tracking-widest">
                  GO<span className="text-[#F5C800]">FIT</span>
                </div>
                <div className="text-[#888] text-xs tracking-widest uppercase">
                  Sport for Life · Ecuador
                </div>
              </div>
            </div>
            <p className="text-[#888] text-sm leading-relaxed max-w-xs font-medium">
              Entrenamos cuerpo, mente y actitud. Más de 5 años transformando vidas en Latacunga y Machachi.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://www.instagram.com/gofit_ecuador/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded flex items-center justify-center border border-[rgba(245,200,0,0.2)] text-[#888] hover:text-[#F5C800] hover:border-[#F5C800] transition-all duration-300"
                aria-label="GoFit en Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Sedes */}
          <div>
            <h4 className="font-display text-[#F5C800] text-lg tracking-widest mb-5">
              SEDES
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-white text-sm font-semibold mb-1">
                  <MapPin size={14} className="text-[#F5C800]" />
                  Latacunga
                </div>
                <p className="text-[#888] text-xs ml-5">
                  Av. Rumiñahui y Calle Dos de Mayo
                </p>
                <a
                  href="tel:+5930984624769"
                  className="flex items-center gap-2 text-[#888] text-xs hover:text-[#F5C800] transition-colors ml-5 mt-1"
                >
                  <Phone size={12} />
                  0984624769
                </a>
              </div>
              <div>
                <div className="flex items-center gap-2 text-white text-sm font-semibold mb-1">
                  <MapPin size={14} className="text-[#F5C800]" />
                  Machachi
                </div>
                <p className="text-[#888] text-xs ml-5">
                  Av. Pablo Guarderas y II Transversal
                </p>
                <a
                  href="tel:+5930981753370"
                  className="flex items-center gap-2 text-[#888] text-xs hover:text-[#F5C800] transition-colors ml-5 mt-1"
                >
                  <Phone size={12} />
                  0981753370
                </a>
              </div>
            </div>
          </div>

          {/* Horarios de atención */}
          <div>
            <h4 className="font-display text-[#F5C800] text-lg tracking-widest mb-5">
              ATENCIÓN
            </h4>
            <div className="space-y-2 text-[#888] text-xs font-medium">
              <div className="flex justify-between gap-4">
                <span>Lunes – Viernes</span>
                <span className="text-white">06:00 – 21:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Sábados</span>
                <span className="text-white">08:00 – 14:00</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Domingos</span>
                <span className="text-[#666]">Cerrado</span>
              </div>
            </div>

            {/* Final CTA */}
            <div className="mt-8">
              <p className="text-[#888] text-xs mb-3 font-medium">
                ¿Listo para comenzar?
              </p>
              <a
                href="https://www.instagram.com/gofit_ecuador/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-sm text-center block py-2.5"
              >
                ¡INSCRÍBETE YA!
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[#555] text-xs">
            © 2026 GoFit Ecuador · Sport for Life · Todos los derechos reservados
          </p>
          <p className="text-[#555] text-xs">
            Desarrollado por{" "}
            <a
              href="https://aj-digital-studio.vercel.app/es"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#888] hover:text-[#F5C800] transition-colors font-semibold"
            >
              AJ Digital Studios
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
