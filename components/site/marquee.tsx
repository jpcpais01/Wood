const words = [
  "Café de especialidade",
  "Brunch artesanal",
  "Ingredientes frescos",
  "Panquecas fofas",
  "Açaí natural",
  "Esplanada acolhedora",
  "Torra do dia",
];

export function Marquee() {
  return (
    <div className="border-y border-espresso/5 bg-oatmeal/60 py-5">
      <div className="mask-fade-r flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center">
          {[...words, ...words].map((word, i) => (
            <span key={i} className="flex items-center">
              <span className="px-7 font-serif text-lg italic text-timber/80 sm:text-xl">
                {word}
              </span>
              <span className="text-terracotta/60" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
