export interface Product {
  id: string;
  name: string;
  category: 'pizzas' | 'focaccias';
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
  { id: 'pizzas', label: 'Pizzas Funcionais' },
  { id: 'focaccias', label: 'Focaccias Puglieses' },
  { id: 'vegano', label: '100% Vegano' },
] as const;

export const products: Product[] = [
  {
    id: 'pizza-mediterranea',
    name: 'Pizza Mediterrânea',
    category: 'pizzas',
    categoryLabel: 'Pizza Funcional',
    vegan: true,
    featured: true,
    badge: 'Maturação 24h',
    shortPitch: 'Combinação aromática e equilibrada com vegetais grelhados e toque mediterrâneo.',
    description:
      'Massa artesanal funcional com mix exclusivo de farinhas sem glúten, purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio. Coberta com molho de tomate italiano, cogumelos salteados, berinjela grelhada, azeitonas pretas, tomilho fresco e queijo vegetal cremoso.',
    highlights: ['Cabotiá & cúrcuma', 'Cogumelos & berinjela', 'Fonte de fibras'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá e cúrcuma',
      'Mix de farinha de arroz, fécula de batata e polvilhos doce e azedo',
      'Psyllium e quinoa',
      'Molho de tomate italiano',
      'Cogumelos salteados e berinjela grelhada',
      'Azeitonas pretas e tomilho fresco',
      'Queijo vegetal cremoso',
      'Azeite de oliva extravirgem e óleo de coco',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar as bordas.',
    weight: '370g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-calabresa',
    name: 'Pizza de Calabresa',
    category: 'pizzas',
    categoryLabel: 'Pizza Funcional',
    vegan: false,
    badge: 'Clássico leve',
    shortPitch: 'O clássico favorito reinventado em uma versão leve, crocante e funcional.',
    description:
      'Nossa tradicional massa artesanal com mix de farinhas funcionais, purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio, finalizada com molho de tomate italiano natural, fatias selecionadas de linguiça calabresa, orégano, ervas finas e queijo vegetal.',
    highlights: ['Linguiça calabresa', 'Queijo vegetal', 'Zero lactose e caseína'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Mix de farinha de arroz, fécula de batata e polvilhos',
      'Molho de tomate italiano natural',
      'Fatias selecionadas de linguiça calabresa',
      'Queijo vegetal',
      'Orégano, ervas finas e azeite extravirgem',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar as bordas.',
    weight: '290g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-tomate-cereja-azeitona',
    name: 'Pizza Tomate-Cereja e Azeitona',
    category: 'pizzas',
    categoryLabel: 'Pizza Funcional',
    vegan: true,
    badge: 'Leve & vibrante',
    shortPitch: 'Frescor, leveza e suculência em uma receita clássica e vibrante.',
    description:
      'Massa artesanal com mix de farinhas funcionais, purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio, finalizada com molho de tomate italiano, tomates-cereja doces e suculentos, azeitonas selecionadas, manjericão fresco e queijo vegetal cremoso.',
    highlights: ['Tomate-cereja doce', 'Manjericão fresco', 'Baixo índice glicêmico'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Molho de tomate italiano',
      'Tomates-cereja doces e suculentos',
      'Azeitonas selecionadas',
      'Manjericão fresco',
      'Queijo vegetal cremoso',
      'Azeite de oliva extravirgem',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar as bordas.',
    weight: '290g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-quatro-queijos',
    name: 'Pizza de Quatro Queijos',
    category: 'pizzas',
    categoryLabel: 'Pizza Funcional',
    vegan: true,
    badge: '4 Queijos Vegetais',
    shortPitch: 'Cremosidade marcante com blend exclusivo de quatro queijos 100% vegetais.',
    description:
      'Massa artesanal funcional com purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio, coberta com molho de tomate italiano, mix de quatro queijos vegetais (mussarela, cream cheese, parmesão e queijo azul) e orégano.',
    highlights: ['4 queijos vegetais', 'Zero lactose e caseína', 'Fonte de fibras'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Molho de tomate italiano',
      'Mussarela vegetal e cream cheese vegetal',
      'Parmesão vegetal e queijo azul vegetal',
      'Orégano e azeite de oliva extravirgem',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até gratinar e dourar as bordas.',
    weight: '330g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-alho-poro',
    name: 'Pizza de Alho-Poró',
    category: 'pizzas',
    categoryLabel: 'Pizza Funcional',
    vegan: true,
    badge: 'Toque gourmet',
    shortPitch: 'Receita gourmet sofisticada com contraste suave e levemente adocicado.',
    description:
      'Massa artesanal com mix de farinhas funcionais, purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio, coberta com molho de tomate italiano, alho-poró fresco orgânico, pimenta biquinho aromática e queijo vegetal.',
    highlights: ['Alho-poró orgânico', 'Pimenta biquinho', 'Queijo vegetal'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Molho de tomate italiano',
      'Alho-poró fresco orgânico',
      'Pimenta biquinho aromática',
      'Queijo vegetal cremoso',
      'Azeite de oliva extravirgem',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar as bordas.',
    weight: '330g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pizza-banana-canela',
    name: 'Pizza Banana com Canela Funcional',
    category: 'pizzas',
    categoryLabel: 'Pizza Doce Funcional',
    vegan: true,
    badge: 'Sobremesa funcional',
    shortPitch: 'A sobremesa perfeita: doce na medida certa, reconfortante e sem culpa.',
    description:
      'Massa artesanal com mix de farinhas funcionais, purê de abóbora cabotiá, psyllium e cúrcuma maturada por 24h a frio, generosamente coberta com leite condensado vegano de coco, fatias de banana orgânica e toque final de canela aromática.',
    highlights: ['Leite condensado de coco', 'Banana orgânica', 'Canela aromática'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Leite condensado vegano à base de coco',
      'Fatias de banana orgânica',
      'Açúcar demerara',
      'Canela aromática',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar as bordas.',
    weight: '290g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'base-pre-pizza',
    name: 'Base Pré-Pizza com Molho de Tomate',
    category: 'pizzas',
    categoryLabel: 'Pré-Pizza Funcional',
    vegan: true,
    badge: '2 Discos',
    shortPitch: 'Praticidade artesanal para você criar suas próprias combinações em minutos.',
    description:
      '2 discos funcionais moldados à mão com purê de abóbora cabotiá, cúrcuma e psyllium, maturados por 24h a frio, pré-assados e já cobertos com molho de tomate italiano temperado e manjericão. Basta adicionar sua cobertura favorita e levar ao forno.',
    highlights: ['2 discos moldados à mão', 'Molho italiano incluso', 'Baixo índice glicêmico'],
    ingredients: [
      'Massa funcional de purê de abóbora cabotiá, cúrcuma e psyllium',
      'Farinha de arroz, fécula de batata e polvilhos doce e azedo',
      'Molho de tomate italiano temperado',
      'Manjericão, orégano e azeite de oliva extravirgem',
    ],
    howToServe: 'Adicione sua cobertura favorita e leve ao forno pré-aquecido a 200°C por 8 a 12 minutos.',
    weight: '450g · 2 discos congelados',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'focaccia-tomate-cereja-alecrim',
    name: 'Focaccia de Tomate-Cereja, Azeitonas e Alecrim',
    category: 'focaccias',
    categoryLabel: 'Focaccia Pugliese',
    vegan: true,
    badge: 'Fermentação 24h',
    shortPitch: 'Tradição italiana macia por dentro, dourada por fora e perfumada com ervas frescas.',
    description:
      'Focaccia Pugliese artesanal de fermentação natural a frio por 24h, elaborada com mix de farinhas funcionais misturadas com purê de batata-doce in natura e farinha de grão-de-bico. Finalizada com tomates-cereja, azeitonas selecionadas, folhas de alecrim fresco, azeite extravirgem e flor de sal.',
    highlights: ['Batata-doce & grão-de-bico', 'Alecrim & flor de sal', 'Baixo índice glicêmico'],
    ingredients: [
      'Purê de batata-doce in natura',
      'Farinha de grão-de-bico e farinha de arroz',
      'Fécula de batata, polvilho doce e psyllium',
      'Fermentação natural a frio por 24h',
      'Tomates-cereja e azeitonas selecionadas',
      'Folhas de alecrim fresco, azeite extravirgem e flor de sal',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar levemente.',
    weight: '450g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'focaccia-cebola-roxa-alecrim',
    name: 'Focaccia de Cebola Roxa, Azeitonas e Alecrim',
    category: 'focaccias',
    categoryLabel: 'Focaccia Pugliese',
    vegan: true,
    badge: 'Fermentação 24h',
    shortPitch: 'Sabor intenso e rústico com cebola roxa caramelizada e toque de flor de sal.',
    description:
      'Focaccia Pugliese artesanal de fermentação natural a frio por 24h, elaborada com mix de farinhas funcionais misturadas com purê de batata-doce in natura e farinha de grão-de-bico. Coberta com cebola roxa refogada, azeitonas pretas, alecrim fresco, orégano, azeite de oliva extravirgem e flor de sal.',
    highlights: ['Batata-doce & grão-de-bico', 'Cebola roxa refogada', 'Fonte de fibras'],
    ingredients: [
      'Purê de batata-doce in natura',
      'Farinha de grão-de-bico e farinha de arroz',
      'Fécula de batata, polvilho doce e psyllium',
      'Fermentação natural a frio por 24h',
      'Cebola roxa refogada e azeitonas pretas',
      'Alecrim fresco, orégano, azeite extravirgem e flor de sal',
    ],
    howToServe: 'Aqueça em forno pré-aquecido a 200°C por 8 a 12 minutos até dourar levemente.',
    weight: '450g · Congelada',
    storage: 'Embalada a vácuo · Validade de 90 dias no freezer',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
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
  'FERMENTAÇÃO NATURAL 24H A FRIO',
  '100% SEM GLÚTEN',
  'ZERO LACTOSE E CASEÍNA',
  'BASE ABÓBORA CABOTIÁ & CÚRCUMA',
  'FOCACCIA DE BATATA-DOCE & GRÃO-DE-BICO',
  'AMPLA LINHA VEGANA',
  'EMBALADO A VÁCUO · 90 DIAS NO FREEZER',
  '8 EMPÓRIOS EM SÃO PAULO',
];
