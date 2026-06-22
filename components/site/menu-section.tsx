"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Sprout, Star, WheatOff } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { menu, dietLabels, type DietTag } from "@/lib/menu-data";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const categoryImages: Record<string, string> = {
  brunch: img.menuBrunch,
  doces: img.menuDoces,
  cafe: img.menuCafe,
  salgados: img.menuSalgados,
};

const tagConfig: Record<
  DietTag,
  { icon: typeof Leaf; className: string }
> = {
  favorito: { icon: Star, className: "bg-terracotta/10 text-terracotta-deep" },
  vegetariano: { icon: Leaf, className: "bg-sage/15 text-sage-deep" },
  vegan: { icon: Sprout, className: "bg-sage/15 text-sage-deep" },
  "sem-gluten": { icon: WheatOff, className: "bg-timber/10 text-timber" },
};

function DietBadge({ tag }: { tag: DietTag }) {
  const { icon: Icon, className } = tagConfig[tag];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.68rem] font-medium",
        className
      )}
    >
      <Icon className="size-3" />
      {dietLabels[tag]}
    </span>
  );
}

const easeOut = [0.16, 1, 0.3, 1] as const;

export function MenuSection() {
  return (
    <section id="menu" className="section-padding relative bg-oatmeal/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">Destaques da Ementa</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-espresso sm:text-5xl">
              Feito na hora, para saborear sem pressa.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Uma seleção dos nossos favoritos. A ementa completa está à sua
              espera na mesa.
            </p>
          </Reveal>
        </div>

        <Tabs defaultValue={menu[0].id} className="mt-12">
          <Reveal delay={0.1} className="flex justify-center">
            <TabsList className="flex-wrap">
              {menu.map((cat) => (
                <TabsTrigger key={cat.id} value={cat.id}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          {menu.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                {/* category visual */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: easeOut }}
                  className="relative hidden overflow-hidden rounded-[1.75rem] bg-sand shadow-warm lg:block"
                >
                  <div className="relative h-full min-h-[26rem]">
                    <Image
                      src={categoryImages[cat.id]}
                      alt={`Destaque de ${cat.label}`}
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h3 className="font-serif text-2xl font-semibold text-cream">
                        {cat.label}
                      </h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/85">
                        {cat.blurb}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* items list */}
                <motion.ul
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08 } },
                  }}
                  className="flex flex-col"
                >
                  {cat.items.map((item) => (
                    <motion.li
                      key={item.name}
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.55, ease: easeOut },
                        },
                      }}
                      className="group border-b border-espresso/8 py-5 first:pt-0 last:border-0"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-xl font-semibold text-espresso transition-colors group-hover:text-terracotta-deep">
                          {item.name}
                        </h4>
                        <span
                          className="h-px flex-1 translate-y-[-2px] border-b border-dashed border-espresso/15"
                          aria-hidden="true"
                        />
                        <span className="font-sans text-base font-semibold text-espresso">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <DietBadge key={tag} tag={tag} />
                          ))}
                        </div>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <Reveal delay={0.1} className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            Quer garantir a sua mesa para o brunch de fim de semana?
          </p>
          <Button asChild variant="accent" size="lg">
            <a href={site.links.theFork} target="_blank" rel="noopener noreferrer">
              Reservar no TheFork
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
