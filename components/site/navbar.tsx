"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-espresso/5 bg-cream/80 backdrop-blur-xl shadow-soft"
          : "bg-transparent"
      )}
    >
      <nav
        className="container flex h-[4.75rem] items-center justify-between"
        aria-label="Navegação principal"
      >
        <a
          href="#topo"
          className="group flex flex-col leading-none"
          aria-label={`${site.name} — início`}
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-espresso sm:text-[1.35rem]">
            Wood
            <span className="text-terracotta">.</span>
          </span>
          <span className="text-[0.58rem] font-medium uppercase tracking-[0.32em] text-muted-foreground">
            Coffee &amp; Brunch
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-sm font-medium text-espresso/75 hover:text-espresso"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button asChild variant="accent" size="sm" className="h-10 px-5">
            <a href={site.links.theFork} target="_blank" rel="noopener noreferrer">
              Reservar Mesa
            </a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-espresso transition-colors hover:bg-espresso/5 md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden"
          >
            <div className="container flex flex-col gap-1 border-t border-espresso/5 bg-cream/95 pb-6 pt-2 backdrop-blur-xl">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-serif text-lg text-espresso/85 transition-colors hover:bg-oatmeal hover:text-espresso"
                >
                  {link.label}
                </a>
              ))}
              <Button asChild variant="accent" className="mt-3 w-full">
                <a
                  href={site.links.theFork}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Reservar Mesa
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
