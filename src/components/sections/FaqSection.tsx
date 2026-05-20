import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { faqs } from "@/data/faqs";
import { company } from "@/data/company";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  function handleToggle(index: number) {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="FAQ"
              title="Pertanyaan yang Sering Ditanyakan"
              description="Beberapa pertanyaan umum seputar pemesanan, desain, bahan, proses produksi, dan pengiriman."
              align="left"
            />

            <div className="mt-8 rounded-3xl bg-slate-50 p-6 md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <HelpCircle size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Masih ada pertanyaan lain?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
                Langsung konsultasikan kebutuhan produksi Anda melalui WhatsApp.
                Kami akan bantu jelaskan proses, bahan, estimasi, dan detail
                pemesanan.
              </p>

              <Button
                href={whatsappUrl}
                variant="whatsapp"
                className="mt-6 w-full sm:w-auto"
              >
                Tanya via WhatsApp
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left md:p-6"
                    aria-expanded={isActive}
                  >
                    <span className="text-base font-bold text-slate-900 md:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition ${isActive ? "rotate-180 bg-orange-100 text-orange-600" : ""
                        }`}
                    >
                      <ChevronDown size={20} />
                    </span>
                  </button>

                  {isActive && (
                    <div className="border-t border-slate-200 px-5 pb-5 pt-4 md:px-6 md:pb-6">
                      <p className="text-sm leading-6 text-slate-600 md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}