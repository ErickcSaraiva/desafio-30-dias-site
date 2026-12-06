export type Ebook = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  price: number;
  color: string;
  coverImage: string | null;
  benefits: string[];
  included: string[];
  checkoutUrl: string | null;
};

export const ebooks: Ebook[] = [
  {
    slug: "sabores-do-amazonas", title: "Sabores do Amazonas – 30 Receitas Regionais",
    shortTitle: "Sabores do Amazonas", category: "Culinária regional",
    description: "Uma seleção de 30 receitas regionais para levar os sabores do Amazonas à sua mesa.",
    price: 29.90, color: "terracotta", coverImage: "/ebooks/sabores-do-amazonas.png",
    benefits: ["Explore a culinária regional do Amazonas.", "Encontre ideias para variar suas refeições."],
    included: ["30 receitas regionais", "E-book digital"], checkoutUrl: "https://payfast.greenn.com.br/210673/offer/ZuTjR7",
  },
  {
    slug: "30-dias-sem-acucar-cafe-da-manha", title: "Desafio 30 Dias Sem Açúcar – Café da Manhã",
    shortTitle: "30 dias sem açúcar", category: "Café da manhã",
    description: "Ideias para o café da manhã que acompanham seu desafio de 30 dias sem açúcar.",
    price: 19.90, color: "blue", coverImage: "/ebooks/desafio-sem-acucar.png",
    benefits: ["Explore ideias para o café da manhã sem açúcar.", "Acompanhe a proposta do Desafio 30 Dias."],
    included: ["Conteúdo dedicado ao café da manhã sem açúcar", "E-book digital"], checkoutUrl: "https://payfast.greenn.com.br/210669/offer/DU6w1c",
  },
  {
    slug: "cardapio-semanal-cafe-da-manha-fit-amazonico", title: "Cardápio Semanal – Café da Manhã Fit Amazônico",
    shortTitle: "Cardápio semanal", category: "Planejamento",
    description: "Um cardápio para inspirar a organização do café da manhã durante a semana.",
    price: 14.90, color: "sage", coverImage: "/ebooks/cardapio-semanal.png",
    benefits: ["Organize o café da manhã da semana.", "Explore uma proposta de café da manhã fit amazônico."],
    included: ["Cardápio semanal para o café da manhã fit amazônico", "E-book digital"], checkoutUrl: "https://payfast.greenn.com.br/210674/offer/T8uI7I",
  },
  {
    slug: "cafe-da-manha-fit-amazonico", title: "Café da Manhã Fit Amazônico – 30 Receitas",
    shortTitle: "Café da manhã fit amazônico", category: "Café da manhã",
    description: "30 receitas para trazer variedade e inspiração amazônica ao café da manhã.",
    price: 24.90, color: "gold", coverImage: "/ebooks/cafe-da-manha-fit.png",
    benefits: ["Encontre ideias para variar o café da manhã.", "Explore receitas com inspiração amazônica."],
    included: ["30 receitas de café da manhã fit amazônico", "E-book digital"], checkoutUrl: "https://payfast.greenn.com.br/210675/offer/nrePY9",
  },
  {
    slug: "almoco-e-jantar-fit-amazonico", title: "Almoço e Jantar Fit Amazônico – 30 Receitas",
    shortTitle: "Almoço & jantar fit amazônico", category: "Refeições principais",
    description: "30 receitas com inspiração amazônica para variar o almoço e o jantar.",
    price: 29.90, color: "navy", coverImage: "/ebooks/almoco-jantar-fit.png",
    benefits: ["Encontre ideias para o almoço e o jantar.", "Explore receitas com inspiração amazônica."],
    included: ["30 receitas de almoço e jantar fit amazônico", "E-book digital"], checkoutUrl: "https://payfast.greenn.com.br/210676/offer/t67d5o",
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(price);
}
