/** Central place for brand contact details & external links. */
export const site = {
  name: "Wood Coffee Brunch",
  tagline: "Café de especialidade & brunch artesanal",
  city: "Lisboa · Telheiras",
  address: {
    street: "R. Prof. Simões Raposo 5D",
    postal: "1600-675 Lisboa",
    area: "Telheiras",
  },
  phoneDisplay: "+351 21 000 00 00",
  phoneHref: "tel:+351210000000",
  links: {
    theFork:
      "https://www.thefork.pt/restaurante/wood-coffee-brunch-r841421",
    instagram: "https://www.instagram.com/woodcoffeebrunch/",
    maps: "https://www.google.com/maps/search/?api=1&query=Wood+Coffee+Brunch+R.+Prof.+Sim%C3%B5es+Raposo+5D+1600-675+Lisboa",
    mapsEmbed:
      "https://www.google.com/maps?q=R.%20Prof.%20Sim%C3%B5es%20Raposo%205D%2C%201600-675%20Lisboa&z=16&output=embed",
  },
  hours: [
    { day: "Segunda", time: "Encerrado", closed: true },
    { day: "Terça a Sexta", time: "08:30 – 17:00", closed: false },
    { day: "Sábado", time: "09:00 – 18:00", closed: false },
    { day: "Domingo", time: "09:00 – 18:00", closed: false },
  ],
} as const;

export const navLinks = [
  { label: "O Espaço", href: "#espaco" },
  { label: "Menu", href: "#menu" },
  { label: "Visite-nos", href: "#visitar" },
  { label: "Contactos", href: "#contactos" },
] as const;
