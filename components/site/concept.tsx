import Image from "next/image";
import { Leaf, Sun, Trees } from "lucide-react";

import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { img } from "@/lib/images";

const pillars = [
  {
    icon: Trees,
    title: "Madeira & calor",
    text: "Tons de madeira, luz suave e detalhes orgânicos que transformam cada visita num momento de pausa.",
  },
  {
    icon: Sun,
    title: "Esplanada ao sol",
    text: "Uma esplanada serena para um brunch demorado, café na mão e o ritmo tranquilo de Telheiras.",
  },
  {
    icon: Leaf,
    title: "Fresco & local",
    text: "Trabalhamos com produto fresco e de proximidade — porque o sabor começa na origem.",
  },
];

export function Concept() {
  return (
    <section id="espaco" className="section-padding relative overflow-hidden">
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ---- Image collage ---- */}
          <Reveal y={28} className="order-1">
            <div className="relative">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] bg-sand shadow-warm">
                <Image
                  src={img.conceptInterior}
                  alt="Cheesecake de pistácio servido sobre uma mesa de madeira"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-cream bg-sand shadow-lift sm:block lg:-right-10 lg:w-56">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={img.conceptTerrace}
                    alt="Prato de almoço com arroz, salada e sumo natural"
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* established badge */}
              <div className="absolute -left-3 -top-3 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-espresso/10 bg-cream text-center shadow-soft lg:-left-8">
                <span className="font-serif text-xs italic text-muted-foreground">
                  desde
                </span>
                <span className="font-serif text-2xl font-semibold leading-none text-espresso">
                  2021
                </span>
                <span className="mt-0.5 text-[0.55rem] uppercase tracking-[0.2em] text-terracotta">
                  Telheiras
                </span>
              </div>
            </div>
          </Reveal>

          {/* ---- Narrative ---- */}
          <div className="order-2">
            <Reveal>
              <span className="eyebrow">O Nosso Espaço</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-espresso sm:text-5xl">
                Um refúgio caloroso, feito de madeira e de tempo.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
                <p>
                  Na Wood acreditamos que o brunch é mais do que uma refeição —
                  é um ritual. Criámos um espaço onde a madeira, a luz natural e
                  o aroma a café acabado de extrair convidam a abrandar.
                </p>
                <p>
                  Cada prato é preparado com cuidado e ingredientes frescos.
                  Sente-se na nossa esplanada, deixe-se ficar pela manhã dentro
                  e faça desta casa a sua casa.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => (
                <RevealItem
                  key={pillar.title}
                  className="group rounded-2xl border border-espresso/5 bg-linen/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/20 hover:bg-cream hover:shadow-soft"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/10 text-terracotta transition-colors duration-300 group-hover:bg-terracotta group-hover:text-cream">
                    <pillar.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-espresso">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
