// src/components/sections/OrderFlowSection.tsx
import Container from "@/components/ui/Container";
import { orderFlow } from "@/data/orderFlow";
import { company } from "@/data/company";
import {
  MessageCircle,
  FileText,
  Calculator,
  Factory,
  CheckCircle2,
  Truck,
  ArrowRight
} from "lucide-react";

const icons = [MessageCircle, FileText, Calculator, Factory, CheckCircle2, Truck];

export default function OrderFlowSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        {/* Header dengan garis tegas */}
        <div className="mb-16 border-l-4 border-slate-900 pl-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-600">
            SOP Produksi
          </p>
          <h2 className="mt-2 font-heading text-4xl font-black text-slate-900 md:text-5xl">
            Alur Kerja <span className="text-amber-500">Manufaktur</span>
          </h2>
        </div>

        {/* Blueprint Grid: Menggunakan latar abu-abu dengan gap 1px untuk garis grid otomatis */}
        <div className="grid grid-cols-1 bg-slate-200 gap-[1px] border border-slate-200 md:grid-cols-2 lg:grid-cols-3">
          {orderFlow.map((item, index) => {
            const Icon = icons[index];
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={item.step}
                className="group relative bg-white p-8 transition-colors hover:bg-slate-50"
              >
                {/* Indikator Langkah (Stempel Industrial) */}
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-slate-200 bg-slate-50 text-slate-900">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-3xl font-black text-slate-300 transition-colors group-hover:text-amber-500">
                    {stepNumber}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-slate-900 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* CTA Gaya "Label Pengiriman" */}
        <div className="mt-16 border-2 border-dashed border-slate-300 p-8 md:p-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                Konsultasi Produksi Gratis
              </h3>
              <p className="mt-2 text-slate-600">
                Belum yakin dengan pilihan bahan atau teknik? Tim kami siap memberikan arahan teknis sebelum Anda membuat pesanan resmi.
              </p>
            </div>
            <a
              href={whatsappUrl}
              className="inline-flex h-14 shrink-0 items-center justify-center gap-2 bg-slate-400 px-8 font-mono font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-500 hover:text-slate-950"
            >
              Mulai Diskusi
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}