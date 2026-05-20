import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { orderFlow } from "@/data/orderFlow";
import { company } from "@/data/company";
import {
  MessageCircle,
  FileText,
  Calculator,
  Factory,
  CheckCircle2,
  Truck,
} from "lucide-react";

const icons = [
  MessageCircle,
  FileText,
  Calculator,
  Factory,
  CheckCircle2,
  Truck,
];

export default function OrderFlowSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeader
          eyebrow="Alur Pemesanan"
          title="Cara Order Konveksi yang Mudah dan Terarah"
          description="Kami membuat proses pemesanan lebih sederhana, mulai dari konsultasi awal sampai produk siap dikirim atau diambil."
        />

        <div className="relative mt-12">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-slate-200 lg:block" />

          <div className="grid gap-5 lg:grid-cols-2">
            {orderFlow.map((item, index) => {
              const Icon = icons[index];

              return (
                <article
                  key={item.step}
                  className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md md:p-8"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="flex shrink-0 items-center gap-4 sm:block">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                        <Icon size={26} />
                      </div>

                      <span className="inline-flex rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white sm:mt-4">
                        Step {item.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-slate-950 p-6 text-white md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <div>
            <h3 className="text-2xl font-bold">
              Sudah punya desain atau masih ingin konsultasi dulu?
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">
              Kirimkan kebutuhan Anda melalui WhatsApp. Kami bantu arahkan dari
              pemilihan bahan, jenis produk, hingga estimasi pengerjaan.
            </p>
          </div>

          <Button
            href={whatsappUrl}
            variant="whatsapp"
            className="mt-6 w-full shrink-0 md:mt-0 md:w-auto"
          >
            Mulai Konsultasi
          </Button>
        </div>
      </Container>
    </section>
  );
}