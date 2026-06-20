// src/components/sections/FaqSection.tsx
import { useState } from "react";
import Container from "@/components/ui/Container";
import { faqs } from "@/data/faqs";
import { company } from "@/data/company";
import { Plus, Minus, LifeBuoy, ArrowRight } from "lucide-react";

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  function handleToggle(index: number) {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    // Background dibuat kontras tipis (slate-50) dari section sebelumnya
    <section className="bg-slate-50 py-20 lg:py-20 border-t border-slate-200">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-12">

          {/* --- KOLOM KIRI: Header & Technical Support Box --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="mb-6 flex items-center gap-3 text-amber-600">
              <LifeBuoy size={20} strokeWidth={2} />
              <p className="font-mono text-sm font-bold uppercase tracking-widest">
                Pusat Informasi
              </p>
            </div>

            <h2 className="font-heading text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl lg:leading-[1.1]">
              FAQ & <br /> Bantuan Teknis.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-slate-600 md:text-lg">
              Panduan cepat untuk menjawab pertanyaan umum terkait spesifikasi, minimum order, dan prosedur produksi kami.
            </p>

            {/* Support Box bergaya Industrial Card */}
            <div className="mt-10 bg-[#020617] p-8 text-white shadow-xl">
              <h3 className="font-heading text-xl font-bold">
                Butuh Jawaban Spesifik?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Tim dukungan teknis kami siap membantu Anda menganalisis kebutuhan bahan, ukuran, dan *timeline* produksi secara langsung.
              </p>

              <a
                href={whatsappUrl}
                className="group mt-8 inline-flex w-full items-center justify-between border border-white/20 bg-white/5 px-6 py-4 font-mono text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-500 hover:text-slate-900 sm:w-auto sm:gap-8"
              >
                <span>Hubungi Support</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* --- KOLOM KANAN: Accordion Daftar Pertanyaan --- */}
          <div className="lg:col-span-7 lg:pl-10">
            {/* Garis atas tebal untuk menegaskan awalan tabel */}
            <div className="border-t-2 border-slate-900">
              {faqs.map((faq, index) => {
                const isActive = activeIndex === index;
                // Membuat index Q01, Q02, dst.
                const faqNumber = `Q${String(index + 1).padStart(2, "0")}`;

                return (
                  <div
                    key={faq.question}
                    // Menghilangkan rounded, hanya menggunakan garis bawah pembatas
                    className="border-b border-slate-200 bg-transparent transition-colors hover:bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 pl-4 pr-4 text-left md:pl-6 md:pr-6"
                      aria-expanded={isActive}
                    >
                      <div className="flex items-center gap-4 sm:gap-6">
                        <span className="font-mono text-sm font-bold text-slate-400 transition-colors group-hover:text-amber-500">
                          {faqNumber}
                        </span>
                        <span className="font-heading text-base font-bold text-slate-900 transition-colors group-hover:text-amber-600 md:text-lg">
                          {faq.question}
                        </span>
                      </div>

                      {/* Ikon Plus/Minus berbentuk kotak tajam */}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-all ${isActive
                          ? "border-amber-500 bg-amber-500 text-slate-900"
                          : "border-slate-300 bg-transparent text-slate-500 group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white"
                          }`}
                      >
                        {isActive ? <Minus size={18} /> : <Plus size={18} />}
                      </span>
                    </button>

                    {/* Konten Jawaban dengan transisi mulus berbasis grid */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pl-4 pr-4 pb-8 pt-2 text-sm leading-relaxed text-slate-600 md:pl-[4.5rem] md:pr-12 md:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}