// src/components/sections/AboutSection.tsx
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import {
  CheckSquare, // Menggunakan kotak centang yang lebih kaku/industrial
  Ruler,
  Clock,
  ShieldCheck,
} from "lucide-react";

const highlights = [
  "Melayani seragam, kaos custom, jersey, hoodie, polo shirt, sablon, dan bordir.",
  "Kapasitas produksi fleksibel untuk perusahaan, sekolah, event, hingga brand lokal.",
  "Proses konsultasi & sampling transparan sebelum masuk tahap produksi massal.",
];

export default function AboutSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    // Background abu-abu muda bersih dengan padding lebar
    <section id="tentang" className="overflow-hidden bg-slate-50 py-12 lg:py-20">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* --- KOLOM KIRI: Kolase Foto Pabrik --- */}
          <div className="relative order-2 lg:order-1">
            {/* Aksen geometris kotak di belakang gambar (menggantikan blur neon) */}
            <div className="absolute -left-6 -top-6 h-full w-2/3 rounded-sm bg-slate-200"></div>
            <div className="absolute -bottom-6 -right-6 h-1/2 w-1/2 rounded-sm bg-amber-500/10 border border-amber-500/20"></div>

            {/* Gambar Utama: Suasana Pabrik/Workshop */}
            <div className="relative z-10 w-5/6">
              <img
                // Ganti dengan foto asli mesin atau suasana pabrik pamanmu
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800"
                alt="Workshop Konveksi"
                className="aspect-[4/5] w-full rounded-sm object-cover shadow-xl grayscale-[20%]"
              />
            </div>

            {/* Gambar Sekunder: Tumpang tindih (Detail jahitan/bahan) */}
            <div className="absolute -bottom-10 -right-4 z-20 w-3/5 md:-right-10">
              <img
                // Ganti dengan foto detail jahitan atau tumpukan kain
                src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?auto=format&fit=crop&q=80&w=600"
                alt="Detail Kualitas Jahitan"
                className="aspect-square w-full rounded-sm border-8 border-white object-cover shadow-2xl"
              />

              {/* Badge "Experience" bergaya industrial */}
              <div className="absolute -left-8 -top-8 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#020617] text-white shadow-lg border-4 border-white">
                <span className="font-heading text-2xl font-black text-amber-500">10+</span>
                <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-300">Tahun</span>
              </div>
            </div>
          </div>

          {/* --- KOLOM KANAN: Teks Profil Perusahaan --- */}
          <div className="order-1 mt-1 lg:order-2 lg:mt-0">
            {/* Eyebrow / Label Kategori */}
            <div className="mb-6 inline-flex items-center gap-2 border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
              <div className="h-2 w-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-600">
                Profil Pabrik
              </span>
            </div>

            <h2 className="font-heading text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
              Partner Manufaktur <br />
              <span className="text-amber-500">Terpercaya</span> Anda
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
              {company.about}
            </p>

            {/* Daftar Keunggulan (Standar Operasional) */}
            <div className="mt-8 space-y-5 border-y border-slate-200 py-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center rounded-sm bg-slate-900 p-1 text-white shadow-sm">
                    {/* Menggunakan CheckSquare agar bersudut tajam/kaku */}
                    <CheckSquare size={16} strokeWidth={2.5} />
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-slate-700 md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Fitur Ekstra (Dibuat seperti spesifikasi teknis) */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="border-l-2 border-amber-500 pl-3">
                <Ruler className="mb-2 text-slate-400" size={20} />
                <p className="font-heading text-sm font-bold text-slate-900">Custom Fit</p>
                <p className="mt-1 text-xs text-slate-500">Pola presisi</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-3">
                <ShieldCheck className="mb-2 text-slate-400" size={20} />
                <p className="font-heading text-sm font-bold text-slate-900">Garansi</p>
                <p className="mt-1 text-xs text-slate-500">Mutu terjamin</p>
              </div>
              <div className="border-l-2 border-amber-500 pl-3 hidden sm:block">
                <Clock className="mb-2 text-slate-400" size={20} />
                <p className="font-heading text-sm font-bold text-slate-900">On-Time</p>
                <p className="mt-1 text-xs text-slate-500">Tepat waktu</p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={whatsappUrl} variant="whatsapp">
                Mulai Diskusi (WA)
              </Button>
              {/* Tombol Outline disesuaikan agar tegas */}
              <a
                href="#layanan"
                className="inline-flex h-11 items-center justify-center rounded-md border-2 border-slate-900 bg-transparent px-8 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-400 hover:text-white"
              >
                Lihat Katalog
              </a>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}