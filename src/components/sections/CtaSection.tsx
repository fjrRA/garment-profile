import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";
import { ArrowRight, MessageCircle, Shirt, Sparkles } from "lucide-react";

export default function CtaSection() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <section id="kontak" className="bg-white py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-slate-950 px-6 py-12 text-white shadow-xl md:px-10 md:py-16 lg:px-16">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-green-500/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-orange-200">
                <Sparkles size={16} />
                Konsultasi Produksi Konveksi
              </div>

              <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
                Siap Produksi Seragam, Kaos, Jersey, atau Apparel Custom?
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                Konsultasikan kebutuhan produksi Anda sekarang. Kami bantu dari
                pemilihan bahan, penyesuaian desain, estimasi pengerjaan, hingga
                proses produksi.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={whatsappUrl}
                  variant="whatsapp"
                  className="gap-2"
                >
                  Chat WhatsApp Sekarang
                  <ArrowRight size={18} />
                </Button>

                <Button href="#portofolio" variant="secondary">
                  Lihat Portofolio
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur md:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white">
                <Shirt size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Informasi yang bisa Anda siapkan
              </h3>

              <ul className="mt-5 space-y-4 text-sm leading-6 text-slate-300 md:text-base">
                <li className="flex gap-3">
                  <MessageCircle className="mt-1 shrink-0 text-green-400" size={18} />
                  Jenis produk yang ingin dibuat.
                </li>

                <li className="flex gap-3">
                  <MessageCircle className="mt-1 shrink-0 text-green-400" size={18} />
                  Jumlah pesanan dan ukuran.
                </li>

                <li className="flex gap-3">
                  <MessageCircle className="mt-1 shrink-0 text-green-400" size={18} />
                  Desain, logo, atau referensi produk.
                </li>

                <li className="flex gap-3">
                  <MessageCircle className="mt-1 shrink-0 text-green-400" size={18} />
                  Target waktu produksi atau deadline.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}