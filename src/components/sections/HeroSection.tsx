import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import heroImage from "@/assets/hero.png";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section id="home" className="bg-slate-950 py-16 text-white md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm font-semibold text-orange-300">
              Jasa Konveksi Custom
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Produksi Konveksi Berkualitas untuk Seragam, Kaos, Jersey, dan
              Apparel Custom
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              {company.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={whatsappUrl} variant="whatsapp">
                Konsultasi via WhatsApp
              </Button>

              <Button href="#portofolio" variant="secondary">
                Lihat Portofolio
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-slate-300 sm:grid-cols-3">
              <div>
                <p className="font-bold text-white">Custom</p>
                <p>Desain sesuai kebutuhan</p>
              </div>

              <div>
                <p className="font-bold text-white">Fleksibel</p>
                <p>Partai kecil & besar</p>
              </div>

              <div>
                <p className="font-bold text-white">Mudah</p>
                <p>Konsultasi via WhatsApp</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-orange-500/20 blur-2xl" />

            <img
              src={heroImage}
              alt="Produksi konveksi custom"
              className="relative aspect-4/3 w-full rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}