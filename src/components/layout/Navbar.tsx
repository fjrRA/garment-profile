import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { company } from "@/data/company";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const whatsappUrl = `https://wa.me/${company.whatsapp}`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <a href="#home" className="text-lg font-bold tracking-tight text-slate-900">
            {company.name}
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button href={whatsappUrl} variant="whatsapp">
              Chat WhatsApp
            </Button>
          </div>

          <a
            href={whatsappUrl}
            className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white lg:hidden"
          >
            Chat
          </a>
        </nav>
      </Container>
    </header>
  );
}