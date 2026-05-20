import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import {
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Shirt,
} from "lucide-react";

const highlights = [
  "Melayani seragam, kaos custom, jersey, hoodie, polo shirt, sablon, dan bordir.",
  "Cocok untuk kebutuhan perusahaan, sekolah, komunitas, event, dan brand lokal.",
  "Proses konsultasi mudah melalui WhatsApp sebelum masuk tahap produksi.",
];

export default function AboutSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section id="tentang" className="bg-slate-50 py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-3xl bg-orange-200/40 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="flex aspect-4/3 items-center justify-center bg-linear-to-br from-slate-100 via-orange-50 to-slate-200">
                <div className="text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-orange-500 shadow-sm">
                    <Building2 size={40} />
                  </div>

                  <p className="mt-5 text-sm font-semibold text-slate-700">
                    Foto Workshop / Proses Produksi
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Nanti bisa diganti dengan foto asli konveksi
                  </p>
                </div>
              </div>

              <div className="grid gap-4 border-t border-slate-200 p-5 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <Shirt className="text-orange-500" size={22} />
                  <p className="mt-3 text-sm font-bold text-slate-900">
                    Custom
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Desain sesuai kebutuhan
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <MessageCircle className="text-orange-500" size={22} />
                  <p className="mt-3 text-sm font-bold text-slate-900">
                    Konsultasi
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Diskusi mudah via WhatsApp
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <MapPin className="text-orange-500" size={22} />
                  <p className="mt-3 text-sm font-bold text-slate-900">
                    Lokal
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Workshop bisa dicantumkan
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-orange-500">
              Tentang Kami
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Partner Produksi Konveksi untuk Kebutuhan Bisnis dan Komunitas
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg">
              {company.about}
            </p>

            <div className="mt-7 space-y-4">
              {highlights.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <p className="text-sm leading-6 text-slate-700 md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl} variant="whatsapp">
                Konsultasi via WhatsApp
              </Button>

              <Button
                href="#layanan"
                variant="primary"
                className="bg-slate-900 hover:bg-slate-800 "
              >
                Lihat Layanan
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}