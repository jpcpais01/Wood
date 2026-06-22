/**
 * Centralised image manifest. We use Unsplash (stable hot-linkable URLs,
 * whitelisted in next.config.mjs). Each container also carries a warm brand
 * background so the layout stays graceful if an image is slow or unavailable.
 */
const u = (id: string, w = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  heroMain: u("1525351484163-7529414344d8", 1300), // ovos & abacate
  heroCoffee: u("1495474472287-4d71bcdd2085", 700), // latte art
  heroPastry: u("1567620905732-2d1ec7ab7445", 700), // panquecas

  conceptInterior: u("1559925393-8be0ec4767c8", 1000), // interior acolhedor
  conceptTerrace: u("1554118811-1e0d58224f24", 800), // esplanada
  conceptPour: u("1442512595331-e89e73853f31", 800), // método de coado

  menuBrunch: u("1533089860892-a7c6f0a88666", 900),
  menuDoces: u("1567620905732-2d1ec7ab7445", 900),
  menuCafe: u("1461023058943-07fcbe16d735", 900),
  menuSalgados: u("1592890288564-76628a30a657", 900),

  locationOutside: u("1521017432531-fbd92d768814", 1000), // fachada/café
} as const;
