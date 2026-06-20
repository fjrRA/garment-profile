// src/components/sections/TrustBarSection.tsx
import Container from "@/components/ui/Container";
import { Shirt, Scissors, PackageCheck, MessagesSquare } from "lucide-react";

const items = [
  {
    title: "Produksi Custom",
    description: "Seragam, kaos, jersey, hoodie, dan apparel.",
    icon: Shirt,
  },
  {
    title: "Sablon & Bordir",
    description: "Menyesuaikan kebutuhan desain dan bahan.",
    icon: Scissors,
  },
  {
    title: "Skala Produksi",
    description: "Fleksibel untuk komunitas, bisnis, dan event.",
    icon: PackageCheck,
  },
  {
    title: "Konsultasi Cepat",
    description: "Diskusi kebutuhan langsung via WhatsApp.",
    icon: MessagesSquare,
  },
];

export default function TrustBarSection() {
  return (
    // Memberikan sedikit jarak (padding) agar kotak ini menonjol di atas latar belakang terang
    <section className="bg-slate-50 py-16 md:py-20">
      <Container>
        {/* Kontainer utama asimetris yang membungkus bagian kiri dan kanan */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:flex-row">

          {/* --- KOLOM KIRI: Panel Pernyataan Gelap (Tarik Perhatian) --- */}
          <div className="relative flex flex-col justify-center bg-[#020617] p-10 text-white lg:w-1/3 lg:p-12">
            {/* Watermark ikon samar di pojok kanan atas blok ini */}
            <div className="absolute -right-8 -top-8 text-white/5 pointer-events-none">
              <Shirt size={200} strokeWidth={1} />
            </div>

            <div className="relative z-10">
              <div className="mb-5 inline-block rounded-sm bg-amber-500 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-950">
                Mengapa Kami?
              </div>
              <h2 className="font-heading text-3xl font-black leading-snug lg:text-4xl">
                Standar Mutu <br />
                <span className="text-amber-400">Manufaktur</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                Kami tidak sekadar menjahit. Kami memastikan setiap detail produksi memenuhi ekspektasi dan standar bisnis Anda.
              </p>
            </div>
          </div>

          {/* --- KOLOM KANAN: Grid 2x2 ala Blueprint Industri --- */}
          {/* Trik CSS: Menggunakan gap-[1px] pada latar belakang abu-abu untuk menciptakan border yang super tipis dan mulus */}
          <div className="grid bg-slate-200 gap-[1px] sm:grid-cols-2 lg:w-2/3">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group bg-white p-8 transition-all hover:bg-slate-50 sm:p-10"
                >
                  {/* Efek hover pada ikon: Berubah warna dan sedikit membesar */}
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-sm bg-slate-100 text-[#020617] transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-100 group-hover:text-amber-600">
                    <Icon size={24} strokeWidth={2} />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
}