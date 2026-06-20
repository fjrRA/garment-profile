// src/components/sections/HeroSection.tsx
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import heroImage from "@/assets/hero1.png";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    // PERBAIKAN 1: Menggunakan HEX #020617 (Navy Gelap) agar dijamin 100% gelap
    <section id="home" className="group relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 bg-[#020617]">

      {/* --- Background Workshop Image --- */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Suasana Produksi Konveksi"
          // PERBAIKAN 2: opacity-40 DIHAPUS agar gambar tidak menjadi putih/pudar
          className="h-full w-full object-cover object-center grayscale-[60%]"
        />
        {/* PERBAIKAN 3: Gradient menggunakan HEX #020617 absolut */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent"></div>
      </div>

      <Container className="relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Kolom Kiri: Teks & Call to Action */}
          <div className="max-w-2xl">

            {/* Badge B2B */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-sm bg-[#1e293b]/80 p-1 pr-3 border border-white/10 shadow-inner backdrop-blur-sm">
              <span className="flex h-7 items-center justify-center rounded-sm bg-amber-500 px-3 font-mono text-xs font-bold text-slate-950 uppercase shadow-sm">
                Est. 1998
              </span>
              <span className="text-sm font-semibold tracking-wide text-slate-200">
                Vendor Garment & Konveksi B2B
              </span>
            </div>

            <h1 className="font-heading text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl lg:leading-[1.1]">
              Produksi Konveksi <br className="hidden md:block" />
              Custom <span className="text-amber-400">Berkualitas</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-300 md:text-xl">
              {company.description} Kami menjamin jahitan presisi, bahan standar pabrik, dan ketepatan waktu untuk kebutuhan skala kecil maupun partai besar.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={whatsappUrl} variant="whatsapp">
                Mulai Konsultasi (WA)
              </Button>
              <a
                href="#portofolio"
                // Ganti bg-[#1e293b] (gelap) menjadi bg-white/10 (kaca) atau warna yang lebih kontras
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/20 bg-white/90 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/70"
              >
                Lihat Katalog
              </a>
            </div>

            {/* Statistik Bawah */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-3xl font-black text-white sm:text-4xl">100%</p>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-slate-400 uppercase sm:text-sm">Garansi Mutu</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white sm:text-4xl">Bebas</p>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-slate-400 uppercase sm:text-sm">Custom Desain</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white sm:text-4xl">Tepat</p>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-slate-400 uppercase sm:text-sm">Sesuai Deadline</p>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: The Floating 3D Image Card */}
          <div className="relative mt-12 hidden aspect-[4/5] w-full lg:block lg:mt-0">
            <div className="absolute inset-0 rounded-2xl border-2 border-[#1e293b] bg-[#0f172a] shadow-inner"></div>

            <div className="relative h-full w-full rounded-2xl p-6 transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-1 group-hover:scale-105 group-hover:shadow-[0_20px_50px_rgba(8,112,184,0.15)]">
              <img
                src={heroImage}
                alt="Detail Jahitan Konveksi"
                className="h-full w-full object-cover rounded-xl shadow-2xl border-4 border-[#0f172a]"
              />

              <div className="absolute bottom-10 left-10 rounded-lg border border-white/10 bg-black/60 p-4 backdrop-blur-md">
                <p className="font-mono text-xs text-slate-400">#WORKSHOP_VIEW</p>
                <p className="mt-0.5 text-sm font-semibold text-white">Mesin Jahit Industri</p>
              </div>
            </div>

            <div className="absolute -bottom-10 -right-10 h-1/2 w-1/2 rounded-full bg-blue-600/10 blur-[100px] hidden group-hover:block"></div>
          </div>

        </div>
      </Container>
    </section>
  );
}