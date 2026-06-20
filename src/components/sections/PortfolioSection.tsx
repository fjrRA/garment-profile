// src/components/sections/PortfolioSection.tsx
import Container from "@/components/ui/Container";
import { portfolios } from "@/data/porfolio";
import { CameraOff, ArrowUpRight } from "lucide-react";

export default function PortfolioSection() {
  return (
    <section id="portofolio" className="bg-white py-16 md:py-12">
      <Container>

        {/* Header: Elegan, simetris di tengah, dan minimalis */}
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-slate-400">
            [ Arsip Portofolio ]
          </h2>
          <h3 className="font-heading text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
            Karya & <span className="text-amber-500">Kualitas</span>
          </h3>
          <p className="mt-4 max-w-2xl text-slate-500">
            Eksplorasi hasil produksi kami. Dari presisi jahitan hingga detail sablon, setiap pakaian bercerita tentang standar mutu yang tinggi.
          </p>
        </div>

        {/* Grid: Gaya High-End Fashion (Jarak antar item sangat lebar, Gambar Portrait) */}
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((item) => (
            <article key={item.title} className="group cursor-pointer">

              {/* Gambar Portrait (Aspect 4/5) untuk menampilkan baju jauh lebih proporsional */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-slate-300">
                    <CameraOff size={32} strokeWidth={1.5} />
                  </div>
                )}

                {/* Kategori Label (Minimalis di pojok seperti tag baju) */}
                <div className="absolute left-4 top-4 bg-white/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-900 backdrop-blur-sm shadow-sm">
                  {item.category}
                </div>

                {/* Overlay Interaktif & Ikon Panah (Muncul saat Hover) */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-slate-900 shadow-xl transition-transform duration-500 group-hover:scale-110">
                    <ArrowUpRight size={24} strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Teks Diletakkan DI LUAR Gambar (Gaya Galeri Seni) */}
              <div className="mt-5 border-t border-slate-200 pt-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[10px] font-black text-amber-500 uppercase tracking-wider mt-1">
                    {item.technique}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-2">
                  {item.description}
                </p>
              </div>

            </article>
          ))}
        </div>

        {/* CTA Bawah: Super Bersih (Clean-Cut) dengan gaya majalah */}
        <div className="mt-16 border-y border-slate-200 py-16 text-center">
          <h3 className="font-heading text-2xl font-black text-slate-900 md:text-3xl">
            Siap Mewujudkan Desain Anda?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-slate-500 md:text-lg">
            Kirimkan tech-pack atau foto referensi Anda. Kami siap memberikan konsultasi pemilihan bahan dan estimasi produksi.
          </p>
          <a
            href="#kontak"
            className="mt-8 inline-flex h-12 items-center text-amber-200 justify-center bg-slate-300 px-8 font-mono text-sm font-bold uppercase tracking-wider  transition-colors hover:bg-amber-500 hover:text-slate-900"
          >
            Mulai Konsultasi
          </a>
        </div>

      </Container>
    </section>
  );
}