// src/components/sections/CtaSection.tsx
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import { ClipboardList, Hammer, PhoneCall } from "lucide-react";

export default function CtaSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    // PENGAMAN 1: overflow-hidden agar tidak ada elemen yang bocor ke samping layar
    <section id="kontak" className="overflow-hidden bg-slate-50 py-16 mb-10 md:py-24">
      <Container>

        {/* Pembungkus Utama bergaya Papan Kerja */}
        <div className="relative mx-auto w-full max-w-5xl border-4 border-slate-900 bg-white">

          {/* Header "Pita Kuning" (Industrial Warning Tape) */}
          <div className="flex items-center gap-2 border-b-4 border-slate-900 bg-amber-400 px-4 py-3 sm:px-6">
            <Hammer size={18} className="text-slate-900" />
            <span className="font-mono text-xs font-black uppercase tracking-widest text-slate-900 sm:text-sm">
              Work Order / Pesanan Produksi
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">

            {/* --- KOLOM KIRI: Informasi & CTA --- */}
            {/* PENGAMAN 2: Menggunakan p-6 di mobile agar konten punya ruang bernapas */}
            <div className="flex flex-col justify-center bg-slate-900 p-6 text-white sm:p-10 lg:p-14">

              {/* Indikator Status "Mesin Nyala" */}
              <div className="mb-6 inline-flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                </span>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-300">
                  Line Produksi Tersedia
                </p>
              </div>

              {/* PENGAMAN 3: text-3xl untuk mobile, membesar di lg. Ditambah break-words */}
              <h2 className="font-heading text-3xl font-black uppercase leading-tight break-words sm:text-4xl lg:text-5xl">
                Siap Eksekusi <br />
                <span className="text-amber-400">Desain Anda.</span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
                Konsultasikan spesifikasi teknis, jenis bahan, jumlah pesanan, dan *deadline*. Tim kami akan merancang *timeline* produksi yang presisi untuk Anda.
              </p>

              {/* Tombol yang otomatis berbaris di laptop, menumpuk di HP */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  href={whatsappUrl}
                  variant="whatsapp"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-none bg-green-500 px-6 font-mono text-sm font-bold uppercase tracking-wider text-slate-900 transition-all hover:bg-green-400 sm:w-auto"
                >
                  <PhoneCall size={16} />
                  Hubungi WA
                </Button>

                <a
                  href="#portofolio"
                  className="flex h-12 w-full items-center justify-center border-2 border-slate-700 bg-transparent px-6 font-mono text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-slate-800 sm:w-auto"
                >
                  Lihat Katalog
                </a>
              </div>
            </div>

            {/* --- KOLOM KANAN: Checklist Teknis --- */}
            <div className="border-t-4 border-slate-900 bg-slate-100 p-6 sm:p-10 lg:border-l-4 lg:border-t-0 lg:p-12">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center border-2 border-slate-900 bg-amber-400 text-slate-900">
                  <ClipboardList size={24} strokeWidth={2} />
                </div>
                <h3 className="font-heading text-xl font-black uppercase text-slate-900 sm:text-2xl">
                  Persiapan Data
                </h3>
              </div>

              {/* Teks menggunakan font-mono untuk meniru gaya ketikan komputer pabrik */}
              <ul className="space-y-4 font-mono text-xs font-bold uppercase tracking-wide text-slate-700 sm:text-sm">
                <li className="flex items-start gap-3 border-b-2 border-slate-200 pb-4">
                  <span className="mt-0.5 text-amber-500">{"[✓]"}</span>
                  <span>Tentukan Jenis Apparel</span>
                </li>
                <li className="flex items-start gap-3 border-b-2 border-slate-200 pb-4">
                  <span className="mt-0.5 text-amber-500">{"[✓]"}</span>
                  <span>Siapkan Kuantitas & Ukuran</span>
                </li>
                <li className="flex items-start gap-3 border-b-2 border-slate-200 pb-4">
                  <span className="mt-0.5 text-amber-500">{"[✓]"}</span>
                  <span>Referensi Desain / Logo</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-amber-500">{"[✓]"}</span>
                  <span>Tetapkan Tenggat Waktu</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}