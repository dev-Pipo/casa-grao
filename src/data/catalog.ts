export interface Product {
  id: string;
  name: string;
  category: 'paes' | 'pizzas' | 'focaccias' | 'bolos';
  categoryLabel: string;
  vegan: boolean;
  featured?: boolean;
  badge: string;
  shortPitch: string;
  description: string;
  highlights: string[];
  ingredients: string[];
  howToServe: string;
  weight: string;
  storage: string;
  image: string;
}

export interface PartnerMarket {
  number: string;
  name: string;
  type: string;
  area: string;
}

// Substitua pelos canais oficiais da Casa Grão quando disponíveis
export const SITE_CONFIG = {
  whatsappNumber: '5511999999999',
  instagramHandle: '@casagrao.sp',
  instagramUrl: 'https://instagram.com/',
};

export function waUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const categories = [
  { id: 'all', label: 'Toda a vitrine' },
  { id: 'paes', label: 'Pães' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'focaccias', label: 'Focaccias' },
  { id: 'bolos', label: 'Bolos & Doces' },
  { id: 'vegano', label: '100% Vegano' },
] as const;

export const products: Product[] = [
  {
    id: 'pao-rustico-graos',
    name: 'Pão Rústico de Grãos & Sementes',
    category: 'paes',
    categoryLabel: 'Pães Artesanais',
    vegan: true,
    featured: true,
    badge: 'Mais pedido',
    shortPitch: 'Casca dourada, miolo úmido e aroma de padaria tradicional para o café de todo dia.',
    description:
      'Nosso pão assinatura, pensado para acompanhar do café da manhã ao sanduíche da tarde. Feito com blend autoral de farinhas sem glúten e cobertura generosa de sementes tostadas.',
    highlights: ['Mix de grãos integrais', 'Azeite extravirgem', 'Sem conservantes'],
    ingredients: [
      'Farinha de arroz integral',
      'Farinha de grão-de-bico',
      'Sementes de girassol, linhaça e gergelim',
      'Azeite extravirgem',
      'Psyllium e fermentação cuidadosa',
      'Sal marinho',
    ],
    howToServe: 'Tire do freezer e aqueça por alguns minutos no forno, airfryer ou torradeira para textura de pão fresco na hora.',
    weight: '450g · Congelado',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'pizza-margherita',
    name: 'Pizza Artesanal Margherita',
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    vegan: false,
    badge: 'Pronta em 10 min',
    shortPitch: 'Borda leve e crocante com molho de tomates italianos, queijo sem lactose e manjericão.',
    description:
      'Massa aberta artesanalmente, leve na digestão e com textura de pizzaria de bairro. Vai direto do freezer para o forno de casa sem perder a crocância.',
    highlights: ['Tomates italianos', 'Queijo zero lactose', 'Manjericão fresco'],
    ingredients: [
      'Massa artesanal 100% sem glúten',
      'Molho de tomates pelados italianos',
      'Mussarela zero lactose',
      'Manjericão fresco',
      'Azeite extravirgem',
    ],
    howToServe: 'Leve direto do freezer ao forno pré-aquecido a 200°C por 10 a 12 minutos até dourar a borda.',
    weight: '30cm · 420g · Congelada',
    storage: 'Produto congelado · Ideal para freezer de casa e gôndolas',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'focaccia-alecrim',
    name: 'Focaccia de Alecrim & Flor de Sal',
    category: 'focaccias',
    categoryLabel: 'Focaccias',
    vegan: true,
    badge: 'Pronta em minutos',
    shortPitch: 'Massa alta e aerada regada no azeite extravirgem, com alecrim fresco e flor de sal.',
    description:
      'Perfumada, macia por dentro e levemente crocante por fora. Perfeita para finalizar no forno e dividir à mesa com antepastos ou montar sanduíches.',
    highlights: ['Alecrim fresco', 'Azeite extravirgem', 'Flor de sal'],
    ingredients: [
      'Mix artesanal de farinhas sem glúten',
      'Azeite de oliva extravirgem',
      'Alecrim fresco selecionado',
      'Flor de sal',
      'Água filtrada e fermento biológico',
    ],
    howToServe: 'Leve do freezer ao forno ou airfryer por 6 a 8 minutos para ficar macia e aromática.',
    weight: '350g · Congelada',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pao-italiano-lento',
    name: 'Pão Italiano de Fermentação Lenta',
    category: 'paes',
    categoryLabel: 'Pães Artesanais',
    vegan: true,
    badge: 'Crosta estaladiça',
    shortPitch: 'Sabor suave e equilibrado, sem misturas industriais e sem farinha de trigo.',
    description:
      'Inspirado nos pães de mesa italianos, passa por descanso prolongado para desenvolver aroma natural e uma casca dourada que estala ao cortar.',
    highlights: ['Fermentação lenta', 'Zero conservantes', '100% vegetal'],
    ingredients: [
      'Farinha de arroz e polvilho doce',
      'Farinha de sorgo integral',
      'Azeite extravirgem',
      'Sal marinho',
      'Fermentação lenta controlada',
    ],
    howToServe: 'Descongele ou aqueça no forno ou airfryer por alguns minutos para crosta estaladiça em casa.',
    weight: '500g · Congelado',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-vegana-mediterranea',
    name: 'Pizza Vegana Mediterrânea',
    category: 'pizzas',
    categoryLabel: 'Pizzas',
    vegan: true,
    badge: '100% Plant-Based',
    shortPitch: 'Creme vegetal artesanal, legumes assados, azeitonas pretas e pesto de manjericão.',
    description:
      'Uma pizza colorida, saborosa e inclusiva que agrada veganos e não veganos. Cobertura feita na nossa cozinha com ingredientes frescos da estação.',
    highlights: ['Creme de castanha', 'Legumes assados', 'Pesto artesanal'],
    ingredients: [
      'Massa artesanal sem glúten',
      'Molho de tomate rústico',
      'Creme vegetal de castanha-de-caju',
      'Abobrinha, tomate-cereja e azeitonas pretas',
      'Pesto de manjericão sem queijo',
    ],
    howToServe: 'Leve direto do freezer ao forno pré-aquecido a 200°C por 10 a 12 minutos. Finalize com um fio de azeite.',
    weight: '30cm · 440g · Congelada',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bolo-cacau-avela',
    name: 'Bolo de Cacau 70% & Avelã',
    category: 'bolos',
    categoryLabel: 'Bolos & Doces',
    vegan: false,
    badge: 'Confeitaria afetiva',
    shortPitch: 'Massa úmida de farinha de amêndoas e cacau intenso com ganache cremosa sem lactose.',
    description:
      'Aquele bolo de chocolate que surpreende na primeira garfada. Doce na medida certa, feito com cacau 70% de verdade e textura macia.',
    highlights: ['Cacau 70%', 'Farinha de amêndoas', 'Ganache zero lactose'],
    ingredients: [
      'Cacau em pó 70%',
      'Farinha de amêndoas e arroz',
      'Ovos caipiras',
      'Açúcar demerara',
      'Chocolate meio amargo sem lactose e avelãs tostadas',
    ],
    howToServe: 'Descongele na geladeira ou em temperatura ambiente; se quiser a ganache mais cremosa, aqueça por 15 segundos.',
    weight: '600g · Congelado',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pao-nozes-azeite',
    name: 'Pão de Nozes & Azeite',
    category: 'paes',
    categoryLabel: 'Pães Artesanais',
    vegan: true,
    badge: 'Edição de empório',
    shortPitch: 'Pedaços generosos de nozes tostadas em uma massa macia e aromática.',
    description:
      'Combinação clássica de padaria artesanal em versão 100% sem glúten e vegana. Vai super bem com geleias, pastas salgadas ou puro com café.',
    highlights: ['Nozes selecionadas', 'Massa úmida', 'Zero lactose'],
    ingredients: [
      'Blend Casa Grão sem glúten',
      'Nozes picadas e tostadas',
      'Azeite extravirgem',
      'Toque de melado de cana',
      'Sal marinho',
    ],
    howToServe: 'Aqueça fatiado na torradeira, frigideira ou airfryer para aroma de pão fresco no café da manhã.',
    weight: '420g · Congelado',
    storage: 'Produto congelado · Sempre à mão no freezer por até 60 dias',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'focaccia-tomate-confit',
    name: 'Focaccia de Tomate Confit & Ervas',
    category: 'focaccias',
    categoryLabel: 'Focaccias',
    vegan: true,
    badge: 'Favorita no lanche',
    shortPitch: 'Tomates confitados lentamente no azeite com orégano fresco sobre massa leve.',
    description:
      'Suculenta e cheia de sabor, une a leveza da nossa massa sem glúten com a doçura natural dos tomates assados lentamente.',
    highlights: ['Tomate confit', 'Ervas frescas', '100% Vegano'],
    ingredients: [
      'Massa artesanal sem glúten',
      'Tomates-cereja confitados no azeite',
      'Orégano e manjericão frescos',
      'Alho assado suave',
      'Flor de sal',
    ],
    howToServe: 'Leve do freezer ao forno ou airfryer por 6 a 8 minutos para realçar o aroma das ervas.',
    weight: '380g · Congelada',
    storage: 'Produto congelado · Validade de até 60 dias no freezer',
    image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80',
  },
];

export const partnerMarkets: PartnerMarket[] = [
  { number: '01', name: 'Casa Santa Luzia', type: 'Mercado Gourmet', area: 'Jardins · SP' },
  { number: '02', name: 'Master Supermercados', type: 'Supermercado', area: 'São Paulo · SP' },
  { number: '03', name: 'Empório Singular', type: 'Empório Artesanal', area: 'São Paulo · SP' },
  { number: '04', name: 'Veg Sim Moema', type: 'Empório Vegano', area: 'Moema · SP' },
  { number: '05', name: 'Veg Sim Mooca', type: 'Empório Vegano', area: 'Mooca · SP' },
  { number: '06', name: 'Chef Congelados', type: 'Saudáveis & Congelados', area: 'São Paulo · SP' },
  { number: '07', name: 'Mercado Veg', type: 'Mercado Plant-Based', area: 'São Paulo · SP' },
  { number: '08', name: 'V Marché', type: 'Mercado & Empório', area: 'São Paulo · SP' },
];

export const marqueeItems = [
  '100% SEM GLÚTEN',
  'ZERO LACTOSE',
  'CONGELADOS ARTESANAIS',
  'OPÇÕES VEGANAS',
  'PRONTOS EM MINUTOS EM CASA',
  '8 EMPÓRIOS EM SÃO PAULO',
  'PEDIDOS DIRETOS NO WHATSAPP',
  'ATACADO PARA MERCADOS',
];
