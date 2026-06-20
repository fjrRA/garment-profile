// src/components/layout/Navbar.tsx
import { useState } from "react";
import Container from "@/components/ui/Container";
import { company } from "@/data/company";
import { Menu, X, PhoneCall } from "lucide-react";
import logoKonveksi from "@/assets/logo-konveksi.png";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  function handleCloseMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617] text-white">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          {/* Logo brand */}
          <a
            href="#home"
            onClick={handleCloseMenu}
            className="flex items-center gap-3 font-heading text-xl font-black uppercase tracking-widest text-white"
          >
            <img
              src={logoKonveksi}
              alt={`Logo ${company.name}`}
              className="h-10 w-10 shrink-0 object-contain"
            />

            <span>{company.name}</span>
          </a>

          {/* Desktop menu */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-slate-300 transition-colors hover:text-amber-500"
              >
                <span className="text-white/20 transition-colors group-hover:text-amber-500/50">
                  /
                </span>

                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href={whatsappUrl}
              className="inline-flex h-10 items-center justify-center gap-2 border border-amber-500 bg-transparent px-5 font-mono text-xs font-bold uppercase tracking-wider text-amber-500 transition-all hover:bg-amber-500 hover:text-[#020617]"
            >
              <PhoneCall size={14} />
              Live Chat
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-transparent text-white transition hover:bg-white/10 lg:hidden"
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <div
        className={`absolute left-0 top-20 w-full overflow-hidden bg-[#020617] shadow-2xl transition-all duration-300 ease-in-out lg:hidden ${isMenuOpen
            ? "max-h-[calc(100vh-5rem)] border-b border-white/10 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
          }`}
      >
        <div className="flex max-h-[calc(100vh-5rem)] flex-col overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleCloseMenu}
              className="border-t border-white/5 px-6 py-5 font-mono text-sm font-bold uppercase tracking-widest text-slate-300 transition-colors hover:bg-white/5 hover:text-amber-500"
            >
              <span className="mr-3 text-white/20">/</span>
              {link.label}
            </a>
          ))}

          <div className="mb-4 border-t border-white/5 p-6">
            <a
              href={whatsappUrl}
              onClick={handleCloseMenu}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[#25D366] px-6 font-mono text-sm font-bold uppercase tracking-wider text-[#020617] transition-colors hover:bg-[#1ebd5b]"
            >
              <PhoneCall size={18} />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}