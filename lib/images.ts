/**
 * Image manifest.
 *
 * Most photos are the restaurant's own, sourced from their TheFork listing and
 * stored locally in /public/images (wood-1 … wood-9). TheFork had no specialty
 * coffee / interior / terrace shots, so the "Café" category falls back to a
 * tasteful Unsplash placeholder — swap it for a real coffee photo when available.
 */
const local = (n: number) => `/images/wood-${n}.jpg`;

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
  heroMain: local(3), // Ovos Wood — prato de assinatura
  heroCoffee: local(5), // Ovos Wood (grande plano)
  heroPastry: local(4), // french toast (reserva)

  conceptInterior: local(9), // cheesecake de pistácio sobre mesa de madeira
  conceptTerrace: local(8), // prato com sumo natural
  conceptPour: local(2), // tosta de cogumelos (reserva)

  menuBrunch: local(1), // brunch completo em tábua de madeira
  menuDoces: local(4), // french toast com chantilly e flores
  menuCafe: unsplash("1461023058943-07fcbe16d735"), // café (placeholder)
  menuSalgados: local(6), // bagel de salmão fumado

  locationOutside: local(8),
} as const;
