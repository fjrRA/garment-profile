import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import { portfolios } from "@/data/porfolio";
import { Image, Shirt } from "lucide-react";

export default function PortfolioSection() {
  return (
    <section id="portofolio" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeader
          eyebrow="Portofolio"
          title="Beberapa Contoh Produksi Konveksi"
          description="Lihat beberapa jenis produksi yang bisa dikerjakan, mulai dari seragam, kaos custom, jersey, polo shirt, hoodie, hingga jaket."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-slate-100">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex aspect-4/3 w-full items-center justify-center bg-linear-to-br from-slate-100 via-orange-50 to-slate-200">
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-orange-500 shadow-sm">
                      <Shirt size={40} />
                    </div>
                  </div>
                )}

                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur">
                  {item.category}
                </div>

                {!item.image && (
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    <Image size={14} />
                    Placeholder
                  </div>
                )}
              </div>

              <div className="p-6">
                <p className="text-sm font-semibold text-orange-500">
                  {item.technique}
                </p>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-slate-50 p-6 text-center md:p-8">
          <h3 className="text-xl font-bold text-slate-900">
            Punya referensi desain sendiri?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
            Kirimkan contoh desain, foto referensi, atau kebutuhan produk Anda.
            Tim kami dapat membantu menyesuaikan bahan, teknik produksi, dan
            estimasi pengerjaan.
          </p>

          <a
            href="#kontak"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-orange-500 px-6 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Konsultasikan Kebutuhan
          </a>
        </div>
      </Container>
    </section>
  );
}