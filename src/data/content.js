import abacaxiPng from '../assets/bottles/abacaxi-hortela.png'
import maracujaPng from '../assets/bottles/maracuja.png'
import happinessPng from '../assets/bottles/happiness.png'
import abacaxiJpg from '../assets/bottles/Abacaxi.jpeg'
import maracujaJpg from '../assets/bottles/Maracuja2.jpeg'
import happinessJpg from '../assets/bottles/Pitaya.jpeg'

export const PRODUCTS = [
  {
    id: 'abacaxi',
    name: 'Abacaxi & Hortelã',
    tagline: 'Refrescância Tropical & Digestão Leve',
    subtitle: 'Pineapple & Garden Mint',
    description: 'Kombucha artesanal com abacaxi maduro prensado a frio e folhas frescas de hortelã orgânica.',
    shortDesc: 'Refrescante, digestivo e aromático.',
    volume: '300 mL',
    price: 16.9,
    rating: 4.9,
    reviewsCount: 142,
    ambient: '#BEB6A2',
    ink: '#2E2712',
    accent: '#8C7E0C',
    badge: 'Mais Refrescante',
    image: abacaxiPng,
    lifestyleImage: abacaxiJpg,
    calories: '32 kcal',
    sugar: '3.1g (residual fermentado)',
    ingredients: ['Água mineralizada', 'Camellia sinensis orgânica', 'Cultura viva de Kombucha (SCOBY)', 'Abacaxi pérola prensado a frio', 'Hortelã fresca orgânica'],
    tastingNotes: {
      acidity: 75,
      sweetness: 45,
      fizz: 85,
      freshness: 95,
    },
    harmonization: ['Saladas cítricas', 'Poke havaiano', 'Peixes grelhados', 'Brunch de domingo'],
    benefits: ['Auxilia na digestão pesada', 'Efeito refrescante e hidratante', 'Rico em vitamina C e bromelina'],
  },
  {
    id: 'maracuja',
    name: 'Maracujá da Caatinga',
    tagline: 'Calmaria Cítrica & Equilíbrio Sensorial',
    subtitle: 'Wild Passion Fruit',
    description: 'Kombucha vibrante com polpa aromática de maracujá da caatinga, equilibrando acidez nobre e relaxamento.',
    shortDesc: 'Intenso, cítrico e relaxante natural.',
    volume: '300 mL',
    price: 16.9,
    rating: 5.0,
    reviewsCount: 218,
    ambient: '#D89A50',
    ink: '#3A2008',
    accent: '#A85E00',
    badge: 'Favorito do Público',
    image: maracujaPng,
    lifestyleImage: maracujaJpg,
    calories: '34 kcal',
    sugar: '3.4g (residual fermentado)',
    ingredients: ['Água mineralizada', 'Chá preto orgânico e Chá verde nobre', 'SCOBY ativo Quintessência', 'Polpa pura de maracujá agroecológico'],
    tastingNotes: {
      acidity: 90,
      sweetness: 50,
      fizz: 80,
      freshness: 88,
    },
    harmonization: ['Queijos artesanais', 'Ceviches', 'Sobremesas com chocolate amargo', 'Aperitivo ao entardecer'],
    benefits: ['Passiflora natural para alívio do estresse', 'Poderoso antioxidante', 'Estimula o foco sereno'],
  },
  {
    id: 'happiness',
    name: 'Happiness (Pitaya & Canela)',
    tagline: 'Vitalidade Radiante & Edição Especial',
    subtitle: 'Dragonfruit, Apple & Ceylon Cinnamon',
    description: 'Kombucha de cor magenta hipnotizante com pitaya vermelha, maçã caramelizada e um toque místico de canela do Ceilão.',
    shortDesc: 'Exótico, antioxidante e especiado.',
    volume: '300 mL',
    price: 18.9,
    rating: 4.95,
    reviewsCount: 189,
    ambient: '#7A2E44',
    ink: '#FDF2F5',
    accent: '#F23D82',
    badge: 'Edição Especial',
    image: happinessPng,
    lifestyleImage: happinessJpg,
    calories: '35 kcal',
    sugar: '3.5g (residual fermentado)',
    ingredients: ['Água mineral pura', 'Infusão de chás biodinâmicos', 'SCOBY ancestral', 'Pitaya vermelha orgânica', 'Maçã gala prensada', 'Canela do Ceilão'],
    tastingNotes: {
      acidity: 65,
      sweetness: 60,
      fizz: 82,
      freshness: 85,
    },
    harmonization: ['Tábua de queijos e castanhas', 'Risotos', 'Doces à base de frutas vermelhas', 'Brinde festivo'],
    benefits: ['Altíssima concentração de antocianinas', 'Ação termogênica suave da canela', 'Booster de imunidade celular'],
  },
]

export const KITS = [
  {
    id: 'kit-degustacao',
    title: 'Trio Degustação',
    subtitle: 'Conheça o universo Quintessência',
    bottlesCount: 3,
    price: 49.9,
    originalPrice: 54.7,
    discountBadge: 'Economize 10%',
    popular: false,
    image: abacaxiPng,
    description: '1 garrafa de cada sabor (Abacaxi & Hortelã, Maracujá e Happiness). Ideal para sua primeira experiência.',
    features: [
      '3 garrafas de 300ml',
      '1x Abacaxi & Hortelã',
      '1x Maracujá da Caatinga',
      '1x Happiness Especial',
      'Embalagem térmica reciclável',
    ],
  },
  {
    id: 'pack-essencial',
    title: 'Pack Essencial 6 Unidades',
    subtitle: 'O equilíbrio perfeito para sua rotina semanal',
    bottlesCount: 6,
    price: 89.9,
    originalPrice: 105.4,
    discountBadge: 'Mais Vendido • 15% OFF',
    popular: true,
    image: maracujaPng,
    description: '2 garrafas de cada sabor exclusivo. Perfeito para manter a microbiota saudável todos os dias.',
    features: [
      '6 garrafas de 300ml (2 de cada)',
      'Frete reduzido para capitais',
      'Guia impresso de harmonização',
      'Caixa reforçada e refrigerável',
      'Garantia de frescor viva',
    ],
  },
  {
    id: 'caixa-vitalidade',
    title: 'Caixa Vitalidade 12 Unidades',
    subtitle: 'Máxima imunidade & saúde prolongada',
    bottlesCount: 12,
    price: 169.9,
    originalPrice: 210.8,
    discountBadge: 'Frete Grátis • 20% OFF',
    popular: false,
    image: happinessPng,
    description: '4 garrafas de cada sabor. O melhor custo-benefício para quem não abre mão do seu ritual diário.',
    features: [
      '12 garrafas de 300ml (4 de cada)',
      'Frete Grátis para todo o Brasil',
      'Brinde: Copo de Vidro Quintessência',
      'Cupom de 15% na próxima compra',
      'Embalagem 100% sustentável',
    ],
  },
]

export const BENEFITS = [
  {
    icon: 'Sparkles',
    title: 'Microbiota & Probióticos Vivos',
    subtitle: 'Saúde começa no intestino',
    desc: 'Mais de 1 bilhão de micro-organismos benéficos ativos em cada garrafa, restabelecendo a barreira intestinal e fortalecendo a imunidade.',
    gradient: 'from-amber-500/20 to-yellow-600/10',
    color: '#8C7E0C',
  },
  {
    icon: 'Zap',
    title: 'Energia Limpa & Foco Mental',
    subtitle: 'Sem picos ou quedas bruscas',
    desc: 'A sinergia entre L-teanina, antioxidantes e microdoses de cafeína do chá nobre proporciona clareza mental e vitalidade equilibrada o dia todo.',
    gradient: 'from-orange-500/20 to-amber-600/10',
    color: '#A85E00',
  },
  {
    icon: 'ShieldCheck',
    title: 'Desintoxicação Celular Real',
    subtitle: 'Ácidos orgânicos bioativos',
    desc: 'Rico em ácidos glucurônico e acético que auxiliam o fígado a filtrar toxinas naturalmente, reduzindo a retenção e o estresse oxidativo.',
    gradient: 'from-rose-500/20 to-pink-600/10',
    color: '#F23D82',
  },
  {
    icon: 'Leaf',
    title: '100% Puro, Cru & Não Pasteurizado',
    subtitle: 'Sem atalhos industriais',
    desc: 'Nunca aquecido ou pasteurizado. Sem conservantes químicos, sem corantes e sem aromas idênticos aos naturais. Somente natureza viva.',
    gradient: 'from-emerald-500/20 to-teal-600/10',
    color: '#2D8A4E',
  },
  {
    icon: 'Flame',
    title: 'Digestão Leve e Confortável',
    subtitle: 'Enzimas digestivas ativas',
    desc: 'As enzimas naturalmente formadas durante as 3 semanas de fermentação aliviam a sensação de estufamento e otimizam a absorção de nutrientes.',
    gradient: 'from-lime-500/20 to-emerald-600/10',
    color: '#65A30D',
  },
  {
    icon: 'HeartHandshake',
    title: 'Agroecologia & Comércio Justo',
    subtitle: 'Do produtor local à sua mesa',
    desc: 'Frutas colhidas no ponto ótimo por famílias de pequenos agricultores orgânicos do Brasil, respeitando os ciclos da terra.',
    gradient: 'from-sky-500/20 to-indigo-600/10',
    color: '#0284C7',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Seleção de Chás Nobres',
    subtitle: 'A Base Sagrada',
    desc: 'Iniciamos com uma infusão meticulosa de folhas orgânicas de Camellia Sinensis (chá verde e preto) e água purificada por tripla osmose.',
    tag: 'Folhas Orgânicas',
  },
  {
    step: '02',
    title: 'Primeira Fermentação com SCOBY',
    subtitle: 'A Dança dos Probióticos',
    desc: 'Nossa colônia ancestral viva transforma os açúcares naturais em ácidos orgânicos benéficos, vitaminas do complexo B e enzimas ativas ao longo de 21 dias.',
    tag: '21 Dias de Maturação',
  },
  {
    step: '03',
    title: 'Infusão a Frio de Frutas & Botânicos',
    subtitle: 'Sabor Autêntico',
    desc: 'Adicionamos frutas reais prensadas a frio e ervas frescas para uma segunda fermentação natural que gera as borbulhas finas e efervescentes.',
    tag: 'Prensagem a Frio',
  },
  {
    step: '04',
    title: 'Envasamento Vivo & Manutenção a Frio',
    subtitle: 'Vida Preservada',
    desc: 'Envasamos em garrafas de vidro âmbar e mantemos sob refrigeração contínua, sem pasteurização, para que cada gota chegue viva à sua taça.',
    tag: 'Zero Pasteurização',
  },
]

export const COMPARISONS = [
  {
    feature: 'Microbiota & Probióticos Vivos',
    quintessencia: 'Sim (+1 Bilhão ativos)',
    refrigerante: 'Não (Zero)',
    kombuchaIndustrial: 'Pasteurizado (Mortos)',
  },
  {
    feature: 'Açúcares e Adoçantes Artificiais',
    quintessencia: 'Zero adicionado no final (~3g residual)',
    refrigerante: 'Altíssimo (35g+ de xarope de milho)',
    kombuchaIndustrial: 'Usa sucralose ou stevia residual',
  },
  {
    feature: 'Frutas e Especiarias',
    quintessencia: '100% Fruta Real Prensada a Frio',
    refrigerante: 'Aromatizantes artificiais',
    kombuchaIndustrial: 'Aromas idênticos ao natural',
  },
  {
    feature: 'Origem dos Ingredientes',
    quintessencia: 'Agroecológicos & Produtores Locais',
    refrigerante: 'Sintéticos de laboratório',
    kombuchaIndustrial: 'Concentrados importados',
  },
  {
    feature: 'Gaseificação',
    quintessencia: '100% Natural da Fermentação',
    refrigerante: 'CO2 injetado artificialmente',
    kombuchaIndustrial: 'CO2 industrial forçado',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dra. Camila Vasconcellos',
    role: 'Médica Nutróloga Funcional',
    location: 'São Paulo, SP',
    quote: 'Indico a Quintessência para todos os meus pacientes que buscam recuperar a integridade da barreira intestinal. A qualidade da fermentação não pasteurizada é incomparável.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    favorite: 'Abacaxi & Hortelã',
  },
  {
    id: 2,
    name: 'Chef Rodrigo Mendes',
    role: 'Restaurante Manacá (Gastronomia Botânica)',
    location: 'Rio de Janeiro, RJ',
    quote: 'O equilíbrio entre acidez e efervescência da Quintessência permite harmonizações gastronômicas fantásticas. O de Maracujá é uma obra de arte na mesa.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&auto=format&fit=crop&q=80',
    favorite: 'Maracujá da Caatinga',
  },
  {
    id: 3,
    name: 'Juliana Paes Becker',
    role: 'Instrutora de Yoga & Sommelier de Chás',
    location: 'Florianópolis, SC',
    quote: 'O sabor Happiness com pitaya e canela virou meu ritual sagrado pós-prática. Dá uma sensação indescritível de bem-estar e vitalidade limpa.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    favorite: 'Happiness',
  },
  {
    id: 4,
    name: 'Marcelo Brandão',
    role: 'Triatleta Amador & Designer',
    location: 'Belo Horizonte, MG',
    quote: 'Substituí a cerveja e refrigerantes pelo Pack Essencial da Quintessência nos finais de semana. Minha recuperação muscular e digestão melhoraram 100%.',
    rating: 5,
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    favorite: 'Pack Essencial 6x',
  },
]

export const FAQS = [
  {
    question: 'O que é Kombucha e por que a Quintessência é diferente?',
    answer: 'Kombucha é uma bebida milenar milagrosamente fermentada a partir de chá nobre, açúcar orgânico e uma cultura simbiótica de leveduras e bactérias benéficas (SCOBY). A Quintessência se diferencia por ser 100% crua (não pasteurizada), maturada por 21 dias lentos e saborizada apenas com frutas reais prensadas a frio, preservando todos os probióticos vivos.',
  },
  {
    question: 'A Quintessência precisa ficar sempre na geladeira?',
    answer: 'Sim! Por ser uma kombucha viva e não pasteurizada, ela deve ser mantida refrigerada entre 2°C e 7°C. O frio mantém as bactérias boas em estado dormente. Se deixada em temperatura ambiente prolongada, a fermentação continua, aumentando a pressão de gás e a acidez.',
  },
  {
    question: 'A bebida contém álcool ou açúcar?',
    answer: 'O açúcar utilizado no início é o alimento do SCOBY e quase 90% dele é transformado em ácidos orgânicos benéficos. O residual é de apenas ~3g por porção (menos que meia maçã). O teor alcoólico residual proveniente da fermentação natural é ínfimo (< 0,5%), classificado por lei como bebida não alcoólica.',
  },
  {
    question: 'Como funciona o envio refrigerado para a minha cidade?',
    answer: 'Nossos pedidos são despachados em embalagens térmicas sustentáveis desenvolvidas para manter a cadeia de frio durante o transporte rápido. Garantimos que sua kombucha chegue perfeita e fresca na sua porta.',
  },
  {
    question: 'Qual a quantidade recomendada para beber por dia?',
    answer: 'Recomendamos começar com meia garrafa (150 ml) ao dia para que seu corpo se adapte aos probióticos vivos e, em seguida, consumir uma garrafa inteira (300 ml) diariamente, de preferência em jejum pela manhã ou logo após as refeições principais para otimizar a digestão.',
  },
  {
    question: 'Gestantes ou lactantes podem consumir?',
    answer: 'Por ser uma bebida não pasteurizada com pequena presença de cafeína do chá e ácidos orgânicos ativos, sempre recomendamos consultar o seu médico obstetra ou nutricionista antes de incluir na rotina.',
  },
]

export const STORE_LOCATIONS = [
  {
    city: 'São Paulo',
    state: 'SP',
    places: [
      { name: 'Empório Orgânico Jardins', address: 'Rua Oscar Freire, 1024 - Jardins', type: 'Empório Gourmet' },
      { name: 'Casa Natural Pinheiros', address: 'Rua dos Pinheiros, 450 - Pinheiros', type: 'Mercado Saudável' },
      { name: 'Café Botânico Itaim', address: 'Rua Amauri, 210 - Itaim Bibi', type: 'Café & Brunch' },
    ],
  },
  {
    city: 'Rio de Janeiro',
    state: 'RJ',
    places: [
      { name: 'BioMercado Leblon', address: 'Av. Ataulfo de Paiva, 880 - Leblon', type: 'Mercado Orgânico' },
      { name: 'Ipanema Green Store', address: 'Rua Visconde de Pirajá, 330 - Ipanema', type: 'Empório Natural' },
      { name: 'Espaço Vital Botafogo', address: 'Rua Voluntários da Pátria, 190 - Botafogo', type: 'Bistrô & Empório' },
    ],
  },
  {
    city: 'Curitiba',
    state: 'PR',
    places: [
      { name: 'Mercado Municipal de Curitiba (Box 42)', address: 'Av. Sete de Setembro, 1865 - Centro', type: 'Box Oficial' },
      { name: 'Armazém da Terra Batel', address: 'Av. Batel, 1550 - Batel', type: 'Empório Artesanal' },
    ],
  },
  {
    city: 'Belo Horizonte',
    state: 'MG',
    places: [
      { name: 'Quintal Saudável Savassi', address: 'Rua Fernandes Tourinho, 360 - Savassi', type: 'Empório Natural' },
      { name: 'Empório da Serra', address: 'Rua do Ouro, 780 - Serra', type: 'Café & Produtos Vivos' },
    ],
  },
]

export const BRAND_STATS = [
  { number: '100%', label: 'Orgânico & Agroecológico', detail: 'Certificação de pureza' },
  { number: '21', label: 'Dias de Maturação Lenta', detail: 'Sem aceleradores' },
  { number: '+1B', label: 'Probióticos Vivos / Garrafa', detail: 'Microbiota equilibrada' },
  { number: '0%', label: 'Conservantes ou Aromas', detail: '100% fruta real' },
]
