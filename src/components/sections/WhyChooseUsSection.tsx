import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { whyChooseUs } from "@/data/whyChooseUs";
import { company } from "@/data/company";
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  Palette,
  ShieldCheck,
} from "lucide-react";

const icons = [
  ClipboardList,
  Palette,
  MessageCircle,
  BadgeCheck,
  ShieldCheck,
  CheckCircle2,
];

export default function WhyChooseUsSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-wide text-orange-500">
              Kenapa Memilih Kami?
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Produksi Lebih Mudah, Hasil Lebih Terarah
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg">
              Kami membantu customer dari tahap konsultasi kebutuhan, pemilihan
              bahan, penyesuaian desain, hingga proses produksi agar hasil akhir
              lebih sesuai dengan kebutuhan.
            </p>

            <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white md:p-8">
              <h3 className="text-xl font-bold">
                Masih bingung menentukan bahan atau model?
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Konsultasikan dulu kebutuhan produksi Anda. Kami bisa membantu
                memberi arahan awal sebelum masuk ke proses pemesanan.
              </p>

              <Button
                href={whatsappUrl}
                variant="whatsapp"
                className="mt-6 w-full sm:w-auto"
              >
                Konsultasi Sekarang
              </Button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => {
              const Icon = icons[index];

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}