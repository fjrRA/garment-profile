import Container from "@/components/ui/Container";
import { services } from "@/data/services";
import { ArrowUpRight } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="layanan" className="bg-white py-16">
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="mb-3 font-heading text-sm font-bold uppercase tracking-widest text-amber-500">
              Katalog Layanan
            </h2>

            <h3 className="font-heading text-3xl font-black leading-tight text-slate-900 md:text-4xl">
              Spesialisasi Produksi
              <br className="hidden sm:block" />
              Berbagai Kebutuhan Apparel
            </h3>
          </div>

          <p className="max-w-md text-base leading-relaxed text-slate-500">
            Dari kaos promosi partai besar hingga seragam korporat eksklusif,
            pabrik kami siap mengeksekusi dengan presisi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:auto-rows-[320px] md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const isTall = index === 0 || index === 3;

            return (
              <article
                key={service.title}
                className={`group relative h-[320px] overflow-hidden rounded-xl bg-slate-900 md:h-full ${isTall ? "md:row-span-2" : "md:row-span-1"
                  }`}
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    style={{
                      objectPosition: service.imagePosition ?? "center",
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent transition-opacity duration-300 group-hover:from-[#020617]/90" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <div className="mb-auto ml-auto flex h-10 w-10 translate-x-4 -translate-y-4 items-center justify-center rounded-sm bg-white text-slate-900 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={20} strokeWidth={2.5} />
                  </div>

                  <div className="translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                    <h3 className="font-heading text-xl font-bold text-white md:text-2xl">
                      {service.title}
                    </h3>

                    <div className="mt-3 grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                      <p className="overflow-hidden text-sm leading-relaxed text-slate-300">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}