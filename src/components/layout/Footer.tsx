// src/components/layout/Footer.tsx
import Container from "@/components/ui/Container";
import { company } from "@/data/company";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logoKonveksi from "@/assets/logo-konveksi.png";

export default function Footer() {
  return (
    // Menggunakan border-t-8 amber-500 agar menyambung dengan aksen "pita kuning" dari CTA Section
    <footer className="border-t-8 border-amber-500 bg-[#020617] pt-16 text-slate-300">
      <Container>
        {/* Grid layout dengan garis pembatas antar kolom (divide-x) pada layar besar */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* --- KOLOM 1: IDENTITAS PABRIK --- */}
          <div className="lg:col-span-5 lg:pr-8">
            <div className="mb-6 flex items-center gap-3">
              {/* Ikon Logo Industrial */}
              <a
                href="#home"
                className="mb-2 flex w-fit items-center gap-3"
                aria-label={`Kembali ke beranda ${company.name}`}
              >
                <img
                  src={logoKonveksi}
                  alt={`Logo ${company.name}`}
                  className="block h-12 w-12 shrink-0 object-contain"
                />

                <h2 className="font-heading text-2xl font-black uppercase tracking-widest text-white">
                  {company.name}
                </h2>
              </a>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              {company.tagline}. Partner terpercaya untuk produksi garmen skala kecil hingga partai besar. Kami menjamin standar mutu jahitan, presisi pola, dan ketepatan waktu.
            </p>
          </div>

          {/* --- KOLOM 2: INFORMASI FASILITAS & WAKTU --- */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="mb-5 font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
              // Fasilitas & Operasional
            </h3>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-amber-500" />
                <span className="leading-relaxed">{company.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-amber-500" />
                <span>
                  <strong className="text-white">Senin - Sabtu:</strong> 08:00 - 17:00 WIB<br />
                  <span className="text-slate-500">Minggu & Hari Besar Nasional Tutup</span>
                </span>
              </li>
            </ul>
          </div>

          {/* --- KOLOM 3: JALUR KOMUNIKASI --- */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="mb-5 font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
              // Jalur Komunikasi
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  className="group flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone size={18} className="text-amber-500 transition-transform group-hover:scale-110" />
                  <span className="font-mono tracking-wider">{company.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="group flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail size={18} className="text-amber-500 transition-transform group-hover:scale-110" />
                  <span className="tracking-wide">{company.email}</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* --- BOTTOM BAR: COPYRIGHT & SYSTEM STATUS --- */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <p className="font-mono text-slate-500 uppercase tracking-wider">
            © {new Date().getFullYear()} {company.name}. Hak Cipta Dilindungi.
          </p>

          {/* Efek "Sistem Aktif" ala mesin pabrik */}
          <div className="flex items-center gap-2 font-mono font-bold text-slate-500 tracking-widest">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            STATUS: ONLINE
          </div>
        </div>
      </Container>
    </footer>
  );
}