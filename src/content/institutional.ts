import type {
  DiagnosticPath,
  FeaturedCase,
  FurnitureCategory,
  MethodChapter,
  NavItem,
  ResultMetric,
} from "@/types/institutional";

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: "MÉTODO", href: "#metodo" },
  { label: "CATEGORIAS", href: "#categorias" },
  { label: "RESULTADOS", href: "#resultados" },
  { label: "POLO UBÁ", href: "#polo-uba" },
];

export const HEADER_CTA: NavItem = {
  label: "DIAGNÓSTICO DE CANAL",
  href: "#diagnostico",
};

export const HERO_CONTENT = {
  eyebrow: "INTELIGÊNCIA DE NEGÓCIOS DIGITAL • POLO MOVELEIRO DE UBÁ, MG",
  headlineBefore: "A conexão perfeita entre fabricantes de ",
  headlineHighlight: "móveis incríveis",
  headlineAfter: " e e-commerces relevantes.",
  subtitle:
    "Não entregamos apenas um canal de vendas. Estruturamos catálogo, inteligência de categorias e operação comercial de 12 meses para indústrias moveleiras escalarem no digital.",
  primaryCta: { label: "ESTRUTURAR MINHA INDÚSTRIA", href: "#diagnostico" },
  secondaryCta: { label: "SOU E-COMMERCE PARCEIRO", href: "#canais" },
  imageSrc: "/images/hero-aparador.jpg",
  imageAlt:
    "Aparador contemporâneo em madeira Freijó natural fabricado no Polo Moveleiro de Ubá",
  kpiEyebrow: "CRESCIMENTO ANUAL DE PARCEIRO",
  kpiValue: "+177% YoY",
  kpiScore: "Score Operacional A+",
  curtainText: "Produto bom exige estratégia à altura.",
  curtainCta: { label: "Scroll para explorar ↓", href: "#metodo" },
};

export const METHOD_CONTENT = {
  eyebrow: "O MÉTODO MOVEEIS",
  headlineBefore: "Engenharia comercial para indústrias que ",
  headlineHighlight: "constroem marca",
  headlineAfter: ".",
  subtitle:
    "Quatro capítulos estruturais que transformam capacidade fabril em receita recorrente e posicionamento sólido nos maiores canais do país.",
  previewSubtitle: "ARQUITETURA DE CANAL",
  imageSrc: "/images/method-01-catalogo.jpg",
  imageAlt:
    "Detalhe arquitetônico de marcenaria e guarda-roupa em madeira Freijó",
  chapters: [
    {
      id: "01",
      number: "01",
      title: "Percepção & Catálogo Digital",
      description:
        "No online, a decisão acontece em segundos. Transformamos fichas técnicas passivas em ativos de conversão prontos para vender, não apenas estar disponíveis.",
      imageSrc: "/images/method-01-catalogo.jpg",
      imageAlt:
        "Detalhe arquitetônico de marcenaria e guarda-roupa em madeira Freijó",
    },
    {
      id: "02",
      number: "02",
      title: "Inteligência de Categorias",
      description:
        "Quem entende categorias, cresce mais. Mapeamos demanda real, elasticidade e posicionamento de mix para tirar sua fábrica da guerra cega por preço.",
      imageSrc: "/images/method-02-inteligencia.jpg",
      imageAlt:
        "Ambiente planejado com curadoria de mobiliário e inteligência de mix",
    },
    {
      id: "03",
      number: "03",
      title: "Conexão Comercial Curada",
      description:
        "Mais importante que vender, é saber para quem vender. Conectamos sua indústria aos e-commerces e marketplaces certos para o seu perfil produtivo.",
      imageSrc: "/images/method-03-conexao.jpg",
      imageAlt:
        "Conexão comercial curada entre fábrica moveleira e canais digitais",
    },
    {
      id: "04",
      number: "04",
      title: "Operação & Disciplina de 12 Meses",
      description:
        "Planejamento comercial só gera canal sólido quando cumprido de janeiro a dezembro. Governança contínua de score, SLA e picos como Black Friday.",
      imageSrc: "/images/method-04-operacao.jpg",
      imageAlt:
        "Operação contínua e governança comercial de 12 meses para indústrias",
    },
  ] satisfies MethodChapter[],
};

export const RESULTS_CONTENT = {
  eyebrow: "DADOS QUE DECIDEM",
  headlineBefore: "Quando qualidade fabril e estratégia caminham juntas, ",
  headlineHighlight: "os números respondem.",
  topMetrics: [
    {
      id: "expansao-anual",
      eyebrow: "EXPANSÃO ANUAL",
      badge: "YOY",
      value: "+177%",
      description:
        "Crescimento sobre o ano anterior em indústria moveleira parceira com operação estruturada.",
      showArrow: true,
    },
    {
      id: "receita-digital",
      eyebrow: "RECEITA NO CANAL DIGITAL",
      badge: "EXECUÇÃO CONTÍNUA",
      value: "+89,62%",
      description:
        "Expansão consistente de receita no canal online através de inteligência de dados e execução.",
      showArrow: true,
    },
  ] satisfies ResultMetric[],
  featuredCase: {
    eyebrow: "CASE EM DESTAQUE • POLO UBÁ",
    title: "Case CEL Móveis — Reconhecimento Melhor Score",
    description:
      "Operação validada pela tríade Estratégia • Processo • Operação, sustentando reputação e performance de excelência nos principais marketplaces do Brasil.",
    footerLabel: "Estratégia • Processo • Operação",
    imageSrc: "/images/case-cel-moveis.jpg",
    imageAlt:
      "Sala de jantar contemporânea com mesa em madeira Freijó da CEL Móveis",
  } satisfies FeaturedCase,
  governanceMetric: {
    id: "governanca-12m",
    eyebrow: "GOVERNANÇA COMERCIAL",
    value: "12 Meses",
    description:
      "Ciclo completo de planejamento e acompanhamento comercial junto à diretoria da indústria.",
  } satisfies ResultMetric,
};

export const CATEGORIES_CONTENT = {
  eyebrow: "ESPECIALIZAÇÃO SETORIAL • UBÁ E REGIÃO",
  title: "Categorias Moveleiras",
  badge: "05 VERTICAIS ESTRATÉGICAS",
  categories: [
    {
      id: "guarda-roupas",
      number: "01",
      title: "Guarda-Roupas & Modulados",
      subtitle: "Alta volumetria & giro nacional",
      imageSrc: "/images/cat-01-guarda-roupas.jpg",
      imageAlt: "Guarda-roupa modulado contemporâneo em madeira natural",
    },
    {
      id: "cozinhas",
      number: "02",
      title: "Cozinhas & Armários",
      subtitle: "Inteligência de mix e ticket competitivo",
      imageSrc: "/images/cat-02-cozinhas.jpg",
      imageAlt: "Cozinha modulada contemporânea em madeira natural",
      isDefaultActive: true,
    },
    {
      id: "estofados",
      number: "03",
      title: "Estofados & Poltronas",
      subtitle: "Percepção visual premium & cadastro rico",
      imageSrc: "/images/cat-03-estofados.jpg",
      imageAlt: "Estofados e poltronas contemporâneos em ambiente editorial",
    },
    {
      id: "salas-jantar",
      number: "04",
      title: "Salas de Jantar, Mesas & Cadeiras",
      subtitle: "Curadoria para canais especializados",
      imageSrc: "/images/cat-04-salas-jantar.jpg",
      imageAlt: "Sala de jantar com mesa e cadeiras em madeira Freijó",
    },
    {
      id: "escritorio",
      number: "05",
      title: "Escritório & Mobiliário Funcional",
      subtitle: "Demanda recorrente B2C e B2B",
      imageSrc: "/images/cat-05-escritorio.jpg",
      imageAlt: "Mobiliário funcional para escritório contemporâneo",
    },
  ] satisfies FurnitureCategory[],
};

export const POLO_UBA_CONTENT = {
  quote:
    "“Produto bom não sustenta estratégia ruim. Manter a disciplina estratégica o ano inteiro é o que separa uma boa intenção de um canal digital construído.”",
  attribution:
    "Diretoria Estratégica — moveeis.com • Polo Moveleiro de Ubá, MG",
  ctaLabel: "CONHECER NOSSA TESE COMERCIAL",
  ctaHref: "#diagnostico",
};

export const DIAGNOSTIC_CONTENT = {
  eyebrow: "VAMOS CRESCER JUNTOS",
  paths: [
    {
      eyebrow: "PARA FABRICANTES DE MÓVEIS",
      title:
        "Sua indústria está pronta para vender online ou só está disponível?",
      description:
        "Convidamos diretorias fabris do Polo de Ubá e de todo o Brasil para estruturar o ciclo comercial de 12 meses com inteligência de catálogo e governança.",
      ctaLabel: "SOLICITAR DIAGNÓSTICO DE CATÁLOGO E CANAL",
      ctaHref: "#contato-industria",
      variant: "primary",
    },
    {
      id: "canais",
      eyebrow: "PARA CANAIS & E-COMMERCES",
      title:
        "Acesse fabricantes homologados com operação e score de excelência.",
      description:
        "Conecte sua operação de varejo digital a indústrias com catálogo padronizado, SLA auditado e disciplina de abastecimento durante todo o ano.",
      ctaLabel: "CONECTAR MEU E-COMMERCE",
      ctaHref: "#contato-ecommerce",
      variant: "secondary",
    },
  ] satisfies DiagnosticPath[],
};

export const FOOTER_CONTENT = {
  closingLine: "Made in Ubá. Movido por dados. Construído para escalar.",
  navigationLinks: [
    { label: "Método", href: "#metodo" },
    { label: "Categorias", href: "#categorias" },
    { label: "Resultados", href: "#resultados" },
    { label: "Diagnóstico", href: "#diagnostico" },
  ] satisfies NavItem[],
  institutional: {
    location: "Ubá — Minas Gerais, Polo Moveleiro",
    email: "contato@moveeis.com",
    handle: "@moveeispontocom",
  },
  legalLinks: [
    { label: "Política de Privacidade", href: "#privacidade" },
    { label: "Termos de Uso", href: "#termos" },
  ] satisfies NavItem[],
};
