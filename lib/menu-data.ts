export type DietTag = "vegetariano" | "vegan" | "sem-gluten" | "favorito";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: DietTag[];
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  items: MenuItem[];
};

export const dietLabels: Record<DietTag, string> = {
  vegetariano: "Vegetariano",
  vegan: "Vegan",
  "sem-gluten": "Sem glúten",
  favorito: "Favorito da casa",
};

export const menu: MenuCategory[] = [
  {
    id: "brunch",
    label: "Brunch",
    blurb:
      "Pratos generosos, servidos durante todo o dia, com ingredientes frescos do mercado.",
    items: [
      {
        name: "Ovos Wood",
        description:
          "Ovos escalfados sobre pão de fermentação lenta, abacate, espinafres salteados e um toque de óleo de pimentão fumado.",
        price: "11,50€",
        tags: ["favorito", "vegetariano"],
      },
      {
        name: "Bagel de Salmão",
        description:
          "Bagel artesanal tostado, salmão fumado, cream cheese de endro, alcaparras e cebola roxa.",
        price: "12,90€",
        tags: ["favorito"],
      },
      {
        name: "Tosta de Abacate",
        description:
          "Pão de massa-mãe, abacate amassado, tomate cereja confitado, sementes e rebentos frescos.",
        price: "9,80€",
        tags: ["vegetariano", "vegan"],
      },
      {
        name: "Wood Full Brunch",
        description:
          "A experiência completa: ovos, bacon estaladiço, cogumelos salteados, abacate, fruta fresca e pão acabado de tostar.",
        price: "15,90€",
        tags: ["favorito"],
      },
    ],
  },
  {
    id: "doces",
    label: "Panquecas & Doces",
    blurb:
      "Massas fofas e bases cremosas para quem começa (ou termina) o dia pelo doce.",
    items: [
      {
        name: "Panquecas de Nutella",
        description:
          "Torre de panquecas fofas com Nutella derretida, avelã caramelizada e açúcar em pó.",
        price: "9,90€",
        tags: ["favorito", "vegetariano"],
      },
      {
        name: "Açaí Bowl",
        description:
          "Açaí cremoso com granola caseira, banana, frutos vermelhos, coco e um fio de manteiga de amendoim.",
        price: "9,50€",
        tags: ["vegan", "sem-gluten"],
      },
      {
        name: "Panquecas de Frutos Vermelhos",
        description:
          "Panquecas fofas, compota de frutos vermelhos, iogurte grego e hortelã fresca.",
        price: "9,40€",
        tags: ["vegetariano"],
      },
      {
        name: "French Toast de Canela",
        description:
          "Pão brioche caramelizado, manteiga de canela, banana grelhada e xarope de ácer.",
        price: "9,20€",
        tags: ["vegetariano"],
      },
    ],
  },
  {
    id: "cafe",
    label: "Café de Especialidade",
    blurb:
      "Grão de especialidade, extraído com cuidado por baristas apaixonados.",
    items: [
      {
        name: "Flat White",
        description:
          "Espresso aveludado de origem única e micro-espuma de leite, em equilíbrio perfeito.",
        price: "3,20€",
        tags: ["favorito"],
      },
      {
        name: "Filtro V60",
        description:
          "Método de coado que revela as notas mais delicadas do grão da semana.",
        price: "3,80€",
      },
      {
        name: "Iced Latte",
        description:
          "Espresso duplo sobre gelo, leite fresco e, se quiser, um toque de baunilha.",
        price: "3,60€",
      },
      {
        name: "Matcha Latte",
        description:
          "Matcha cerimonial batido com leite à escolha — quente ou gelado.",
        price: "4,00€",
        tags: ["vegetariano"],
      },
    ],
  },
  {
    id: "salgados",
    label: "Salgados & Bagels",
    blurb:
      "Opções recheadas e cheias de sabor, perfeitas para um almoço descontraído.",
    items: [
      {
        name: "Bagel de Frango",
        description:
          "Frango marinado, maionese de iogurte, alface crocante e tomate, em bagel tostado.",
        price: "11,20€",
        tags: ["favorito"],
      },
      {
        name: "Sandes Wood Club",
        description:
          "Pão tostado em camadas, frango, bacon, ovo, abacate e legumes frescos.",
        price: "12,50€",
      },
      {
        name: "Bowl Buddha Vegetariano",
        description:
          "Quinoa, hummus, abóbora assada, grão-de-bico crocante e molho tahini.",
        price: "11,80€",
        tags: ["vegetariano", "vegan"],
      },
      {
        name: "Tosta de Cogumelos",
        description:
          "Cogumelos salteados em alho e tomilho, creme de queijo e rúcula sobre massa-mãe.",
        price: "10,40€",
        tags: ["vegetariano"],
      },
    ],
  },
];
