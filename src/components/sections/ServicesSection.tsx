import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/services";
import {
  Shirt,
  BriefcaseBusiness,
  Dumbbell,
  BadgeCheck,
  Package,
  Scissors,
} from "lucide-react";

const serviceIcons = [
  Shirt,
  BriefcaseBusiness,
  Dumbbell,
  BadgeCheck,
  Package,
  Scissors,
];

export default function ServicesSection() {
  return (
    <section id="layanan" className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeader
          eyebrow="Layanan Kami"
          title="Layanan Konveksi untuk Berbagai Kebutuhan"
          description="Kami melayani produksi pakaian custom untuk perusahaan, sekolah, komunitas, event, hingga brand lokal."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <article
                key={service.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}