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
    title: "Partai Kecil/Besar",
    description: "Fleksibel untuk komunitas, bisnis, dan event.",
    icon: PackageCheck,
  },
  {
    title: "Konsultasi Mudah",
    description: "Diskusi kebutuhan langsung via WhatsApp.",
    icon: MessagesSquare,
  },
];

export default function TrustBarSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-8">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Icon size={22} />
                </div>

                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}