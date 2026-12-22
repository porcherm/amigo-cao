/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Amigo Cão Pet Shop",
  brand: "Amigo Cão",
  label: "Banho, tosa e tele-busca",
  theme: "friendly",
  headline: "Carinho de amigo, da pata ao focinho.",
  subtitle:
    "Banho e tosa no Vista Alegre, com possibilidade de tele-busca divulgada pela loja.",
  cta: "Consultar agenda",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99875-7603 (a confirmar)",
  number: "5551998757603",
  whatsapp: false,
  address: "Rua Lisboa, 238, sala 1",
  district: "Vista Alegre",
  social: "",
  socialLabel: "",
  intro:
    "O Amigo Cão Pet Shop divulga banho e tosa e tele-busca no bairro Vista Alegre. Consulte diretamente os detalhes da agenda e da logística.",
  photo:
    "Cão marrom e branco em ambiente de grooming, fotografia ilustrativa gerada.",
  steps: [
    [
      "Conte sobre seu pet",
      "Escolha o serviço e informe as necessidades do animal.",
    ],
    ["Combine a logística", "Consulte horários e a opção de tele-busca."],
    ["Confirme o atendimento", "Valide os valores e detalhes com a loja."],
  ],
  features: [
    ["Banho e tosa", "Serviços divulgados de higiene e estética."],
    ["Tele-busca", "Consulte disponibilidade e cobertura."],
    ["Vista Alegre", "Localização de bairro, em Cachoeirinha."],
  ],
  faqs: [
    [
      "A tele-busca atende meu endereço?",
      "Confirme a cobertura e os valores pelo telefone comercial.",
    ],
    [
      "Qual o horário?",
      "Consulte diretamente o estabelecimento antes de sair.",
    ],
    [
      "Posso agendar pelo WhatsApp?",
      "O telefone foi encontrado em registros públicos; o canal WhatsApp precisa ser confirmado.",
    ],
  ],
  mark: "AC",
  phoneNumber: "5551998757603",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
