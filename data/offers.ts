export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "banho",
    name: "Banho",
    category: "Higiene",
    description: "Consulte os cuidados e o horário disponível para seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tosa",
    name: "Tosa",
    category: "Estética",
    description: "Converse sobre as opções de acabamento.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tele-busca",
    name: "Tele-busca",
    category: "Conveniência",
    description: "Confirme região, valor e condições do transporte.",
    icon: "CarFront",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
