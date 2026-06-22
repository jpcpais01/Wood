import { Clock, MapPin, Navigation, ParkingCircle, TramFront } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { site } from "@/lib/site";

const transit = [
  {
    icon: TramFront,
    title: "Metro de Telheiras",
    text: "A poucos minutos a pé da estação (linha verde).",
  },
  {
    icon: ParkingCircle,
    title: "Estacionamento",
    text: "Parqueamento público disponível mesmo em frente.",
  },
];

export function Location() {
  return (
    <section id="visitar" className="section-padding relative overflow-hidden">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ---- Details ---- */}
          <div>
            <Reveal>
              <span className="eyebrow">Visite-nos</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-espresso sm:text-5xl">
                Encontre-nos no coração de Telheiras.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
                Junte-se a nós para um café da manhã tranquilo ou um brunch
                demorado ao fim de semana. Estamos à sua espera.
              </p>
            </Reveal>

            {/* address + hours cards */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.12}>
                <div className="h-full rounded-2xl border border-espresso/5 bg-linen/60 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                    <MapPin className="size-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-espresso">
                    Morada
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-muted-foreground">
                    {site.address.street}
                    <br />
                    {site.address.postal}
                    <br />
                    {site.address.area}
                  </address>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="h-full rounded-2xl border border-espresso/5 bg-linen/60 p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage/15 text-sage-deep">
                    <Clock className="size-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-espresso">
                    Horário
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {site.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="text-muted-foreground">{h.day}</span>
                        <span
                          className={
                            h.closed
                              ? "font-medium text-terracotta"
                              : "font-medium text-espresso"
                          }
                        >
                          {h.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* transit */}
            <RevealGroup className="mt-4 grid gap-4 sm:grid-cols-2">
              {transit.map((t) => (
                <RevealItem
                  key={t.title}
                  className="flex items-start gap-3 rounded-2xl border border-espresso/5 bg-cream p-5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-timber/10 text-timber">
                    <t.icon className="size-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-espresso">
                      {t.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t.text}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1}>
              <Button asChild size="lg" className="mt-8 group">
                <a
                  href={site.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  Como chegar
                </a>
              </Button>
            </Reveal>
          </div>

          {/* ---- Map ---- */}
          <Reveal y={28} className="lg:pt-4">
            <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] border border-espresso/5 bg-oatmeal shadow-warm">
              {/* Branded street-grid placeholder — stays graceful while/if the embed
                  does not load, and reads as a stylised directions card. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-70"
                style={{
                  backgroundColor: "#F0E9E0",
                  backgroundImage:
                    "linear-gradient(0deg, rgba(110,80,55,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(110,80,55,0.07) 1px, transparent 1px), linear-gradient(35deg, rgba(189,106,67,0.12) 2px, transparent 2px)",
                  backgroundSize: "44px 44px, 44px 44px, 220px 220px",
                }}
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="relative flex h-12 w-12 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta/30" />
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-cream shadow-lift">
                    <MapPin className="size-5" />
                  </span>
                </span>
              </div>

              {/* Live Google Maps embed (no API key) layered on top when available. */}
              <iframe
                title="Mapa — Wood Coffee Brunch, Telheiras"
                src={site.links.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 z-20 h-full w-full grayscale-[0.15] contrast-[1.05]"
                allowFullScreen
              />

              <div className="pointer-events-none absolute left-5 top-5 z-30 flex items-center gap-2 rounded-full border border-espresso/5 bg-cream/95 px-4 py-2 shadow-soft backdrop-blur">
                <MapPin className="size-4 text-terracotta" />
                <span className="text-xs font-semibold text-espresso">
                  Wood Coffee Brunch
                </span>
              </div>
              <a
                href={site.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-espresso/90 px-4 py-2 text-xs font-semibold text-cream shadow-lift backdrop-blur transition-colors hover:bg-espresso"
              >
                <Navigation className="size-3.5" />
                Ver no Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
