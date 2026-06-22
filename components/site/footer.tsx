import { Instagram, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contactos" className="relative bg-charcoal text-cream">
      <div className="grain-overlay relative overflow-hidden">
        {/* ---- Final CTA band ---- */}
        <div className="container border-b border-cream/10 py-16 sm:py-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center !text-terracotta-soft">
              Reserve a sua mesa
            </span>
            <h2 className="mt-6 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-cream sm:text-5xl">
              Venha tomar o pequeno-almoço connosco.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-cream/70">
              Marque a sua mesa em segundos no TheFork e deixe o resto connosco.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="accent">
                <a
                  href={site.links.theFork}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reservar no TheFork
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-cream/25 text-cream hover:border-cream hover:bg-cream hover:text-espresso"
              >
                <a href={site.links.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="size-4" />
                  Seguir no Instagram
                </a>
              </Button>
            </div>
          </Reveal>
        </div>

        {/* ---- Footer grid ---- */}
        <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Wood<span className="text-terracotta-soft">.</span>
              </span>
              <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.32em] text-cream/50">
                Coffee &amp; Brunch
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Café de especialidade e brunch artesanal, servidos com alma no
              coração de Telheiras, Lisboa.
            </p>
          </div>

          <nav aria-label="Ligações rápidas">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Navegar
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-cream/75 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">
              Contactos
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li>
                <a
                  href={site.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-cream"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-terracotta-soft" />
                  <span>
                    {site.address.street}, {site.address.postal}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 hover:text-cream"
                >
                  <Phone className="size-4 shrink-0 text-terracotta-soft" />
                  <span>{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-cream"
                >
                  <Instagram className="size-4 shrink-0 text-terracotta-soft" />
                  <span>@woodcoffeebrunch</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ---- Bottom bar ---- */}
        <div className="border-t border-cream/10">
          <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
            <p>
              © {year} {site.name}. Todos os direitos reservados.
            </p>
            <p className="flex items-center gap-1.5">
              Feito com
              <span className="text-terracotta-soft" aria-label="amor">
                ♥
              </span>
              em Lisboa.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
