import Container from "@/components/ui/Container";
import { company } from "@/data/company";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-slate-950 py-10 text-slate-300">
      <Container>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-white">{company.name}</h2>
            <p className="mt-3 max-w-md text-sm leading-6">{company.tagline}</p>
          </div>

          <div className="text-sm leading-7 md:text-right">
            <p>{company.address}</p>
            <p>WhatsApp: {company.whatsapp}</p>
            <p>Email: {company.email}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-sm">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}