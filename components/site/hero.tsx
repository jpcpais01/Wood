"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Coffee, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { img } from "@/lib/images";

const easeOut = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut, delay: 0.1 + i * 0.1 },
  }),
};

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-44"
    >
      {/* soft ambient glows */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sage/10 blur-3xl" />

      <div className="container grid items-center gap-12 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
        {/* ---- Copy column ---- */}
        <div className="relative z-10 max-w-xl">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="eyebrow"
          >
            Lisboa · Telheiras
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 text-balance font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-espresso sm:text-6xl lg:text-[4.1rem]"
          >
            Onde o café de especialidade encontra o{" "}
            <span className="relative whitespace-nowrap text-terracotta">
              conforto
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-terracotta/40"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C50 3 150 3 198 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            do brunch.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Grão torrado com paixão, brunch artesanal e ingredientes frescos
            todos os dias. Um refúgio caloroso em madeira, no coração de
            Telheiras.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button asChild size="lg" className="group">
              <a href="#menu">
                Ver Menu
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={site.links.theFork}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reservar no TheFork
              </a>
            </Button>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex items-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-terracotta">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <span className="font-medium text-espresso">Adorado em Telheiras</span>
            </div>
            <div className="hidden h-4 w-px bg-espresso/15 sm:block" />
            <div className="hidden items-center gap-2 sm:flex">
              <Coffee className="size-4 text-timber" />
              <span>Torra de especialidade</span>
            </div>
          </motion.div>
        </div>

        {/* ---- Image composition column ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: easeOut, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-warm">
            <Image
              src={img.heroMain}
              alt="Ovos Wood — ovo escalfado, chouriço e abacate sobre pão brioche"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent" />
          </div>

          {/* floating coffee card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.55 }}
            className="absolute -left-4 bottom-10 w-36 overflow-hidden rounded-2xl border-4 border-cream bg-sand shadow-lift sm:-left-8 sm:w-44"
          >
            <div className="relative aspect-square">
              <Image
                src={img.heroCoffee}
                alt="Grande plano dos Ovos Wood com chouriço e sésamo"
                fill
                sizes="180px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.7 }}
            className="absolute -right-3 top-8 flex items-center gap-2 rounded-full border border-espresso/5 bg-cream/95 px-4 py-2.5 shadow-lift backdrop-blur sm:-right-5"
          >
            <span className="flex h-2.5 w-2.5 items-center justify-center">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sage" />
            </span>
            <span className="text-xs font-semibold text-espresso">
              Aberto ao brunch
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
