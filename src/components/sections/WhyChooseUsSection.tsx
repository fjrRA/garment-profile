// src/components/sections/WhyChooseUsSection.tsx
import Container from "@/components/ui/Container";
// import Button from "@/components/ui/Button";
import { whyChooseUs } from "@/data/whyChooseUs";
import { company } from "@/data/company";
import { ArrowRight, Settings, CheckCircle } from "lucide-react";

export default function WhyChooseUsSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section className="border-t border-slate-200 bg-white py-20 lg:py-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-12">

          {/* --- KOLOM KIRI: Plakat Identitas & CTA --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="mb-6 flex items-center gap-3 text-amber-600">
              <Settings size={20} className="animate-[spin_4s_linear_infinite]" />
              <p className="font-mono text-sm font-bold uppercase tracking-widest">
                Nilai Operasional
              </p>
            </div>

            <h2 className="font-heading text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl lg:leading-[1.1]">
              Produksi <span className="text-amber-500">Presisi,</span> <br />
              Hasil Sesuai <br /> Ekspektasi.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
              Kami menghilangkan kebingungan dalam vendor produksi. Dari pemilihan bahan teknis hingga *quality control* akhir, setiap langkah terstruktur dengan jelas.
            </p>

            {/* Kotak CTA Bergaya Industrial */}
            <div className="mt-10 border-l-4 border-slate-900 bg-slate-50 p-6 md:p-8">
              <h3 className="font-heading text-lg font-bold text-slate-900">
                Punya spesifikasi khusus?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Diskusikan *tech-pack* atau kebutuhan proyek Anda secara langsung dengan tim produksi kami.
              </p>

              <a
                href={whatsappUrl}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-slate-300 px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-500 hover:text-slate-900 sm:w-auto"
              >
                Mulai Konsultasi
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* --- KOLOM KANAN: Daftar SOP / Keunggulan --- */}
          <div className="lg:col-span-7 lg:pl-10">
            <div className="flex flex-col border-l border-slate-200 pl-6 md:pl-10">
              {whyChooseUs.map((item, index) => {
                // Menghasilkan nomor format 01, 02, dst.
                const number = String(index + 1).padStart(2, "0");

                return (
                  <article
                    key={item.title}
                    // Animasi hover ringan untuk memunculkan panah
                    className="group relative border-b border-slate-200 py-10 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    {/* Node/Titik pada garis vertikal sebelah kiri */}
                    <div className="absolute -left-6 top-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-slate-200 transition-colors group-hover:bg-amber-500 md:-left-10 md:top-12">
                      <div className="h-1.5 w-1.5 rounded-full bg-white opacity-0 transition-opacity group-hover:opacity-100"></div>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                      {/* Nomor Besar ala Blueprint */}
                      <span className="font-mono text-4xl font-black text-slate-200 transition-colors group-hover:text-amber-500 md:text-5xl">
                        {number}
                      </span>

                      <div className="flex-1">
                        <h3 className="font-heading text-xl font-bold text-slate-900 md:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-slate-600">
                          {item.description}
                        </p>

                        {/* Fake "Check" untuk memperkuat kesan B2B */}
                        <div className="mt-4 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                          <CheckCircle size={14} className="text-amber-600" />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Verified Standard
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}