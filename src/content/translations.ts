export type Language = 'pt' | 'en' | 'es';

export interface TranslationDictionary {
  nav: {
    inicio: string;
    sobre: string;
    servicos: string;
    projetos: string;
    blog: string;
    contato: string;
    localizacao: string;
    idioma: string;
    atendimento: string;
  };
  hero: {
    title1: string;
    title2: string;
    subtitle: string;
    bottomText: string;
    ctaButton: string;
    projectsButton: string;
    locationLine: string;
  };
  about: {
    tag: string;
    title: string;
    period: string;
  };
  services: {
    tag: string;
    title: string;
    subtitle: string;
    whatWeBuildTitle: string;
    whatWeBuildSubtitle: string;
    technicalHighlights: string;
    backCard: string;
    estimatedTime: string;
    requestQuote: string;
    items: {
      landingPages: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
      sitesApps: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
      ecommerce: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
      agendamento: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
      integracoes: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
      performance: {
        title: string;
        desc: string;
        tagline: string;
        fullDesc: string;
        highlights: string[];
        deliverables: string[];
        timeRange: string;
      };
    };
    differentialsTag: string;
    differentialsTitle: string;
    differentialsSubtitle: string;
    differentials: Array<{ num: string; title: string; desc: string }>;
  };
  techStack: {
    title: string;
  };
  impact: {
    tag: string;
    descriptionBold: string;
    descriptionFade: string;
    stats: {
      projects: string;
      clients: string;
      years: string;
      satisfaction: string;
    };
  };
  portfolio: {
    tag: string;
    title: string;
    viewAll: string;
    categories: {
      todos: string;
      experienciaWeb: string;
      siteInstitucional: string;
      landingPage: string;
      interfacesSaas: string;
      identidadeVisual: string;
      ecommerce: string;
    };
    verCase: string;
    ctaProcessText: string;
    ctaButtonText: string;
    liveProject: string;
    sourceCode: string;
    scanning: string;
    projects: Array<{
      id: string;
      title: string;
      category: string;
      categoryKey: string;
      description: string;
      image: string;
      liveUrl?: string;
      githubUrl?: string;
      tags: string[];
    }>;
  };
  testimonials: {
    tag: string;
    title: string;
    titleHighlight: string;
    items: Array<{
      badge: string;
      text: string;
      role: string;
    }>;
  };
  faq: {
    tag: string;
    title: string;
    questions: Array<{
      q: string;
      a: string;
    }>;
  };
  blog: {
    tag: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    buttonText: string;
    searchPlaceholder: string;
    noResults: string;
    posts: Array<{
      slug: string;
      date: string;
      title: string;
      excerpt: string;
      image: string;
      category?: string;
    }>;
  };
  contactPage: {
    tag: string;
    title: string;
    subtitle: string;
    formTab: string;
    whatsappTab: string;
    response24h: string;
    response5min: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    typeLabel: string;
    projectTypes: string[];
    budgetLabel: string;
    budgetRanges: string[];
    timelineLabel: string;
    timelineRanges: string[];
    refLabel: string;
    refPlaceholder: string;
    descLabel: string;
    descPlaceholder: string;
    submitButton: string;
    processing: string;
    successTitle: string;
    successDesc: string;
    sendAnother: string;
    whatsappTitle: string;
    whatsappSubtitle: string;
    whatsappBenefits: string[];
    chatWhatsAppButton: string;
  };
  projectsPage: {
    tag: string;
    title: string;
    subtitle: string;
    scanning: string;
  };
  sobrePage: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    manifestoTag: string;
    manifestoP1: string;
    manifestoHighlight: string;
    manifestoP2: string;
    ctaButton: string;
    sysMonitor: string;
    latency: string;
    uptime: string;
    ttfb: string;
    errors: string;
    throughput: string;
    pillarsTag: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: Array<{
      tag: string;
      num: string;
      title: string;
      desc: string;
    }>;
    detailTag: string;
    detailTitle: string;
    detailSubtitle: string;
    detailCards: Array<{
      title: string;
      desc: string;
    }>;
    coreStackTag: string;
    coreStackTitle: string;
    coreStackSubtitle: string;
    hireTag: string;
    hireTitle: string;
    hireSubtitle: string;
    hireModels: Array<{
      title: string;
      desc: string;
    }>;
  };
  footer: {
    tagline: string;
    contactTitle: string;
    allRightsReserved: string;
    privacy: string;
    terms: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  pt: {
    nav: {
      inicio: 'Início',
      sobre: 'Sobre',
      servicos: 'Serviços',
      projetos: 'Projetos',
      blog: 'Blog',
      contato: 'Contato',
      localizacao: 'Localização',
      idioma: 'Idioma',
      atendimento: 'Brasil · Atendimento Remoto',
    },
    hero: {
      title1: 'Engenharia Web',
      title2: 'e Software Sob Medida.',
      subtitle: 'ESTÚDIO DE ENGENHARIA WEB & SOFTWARE',
      bottomText: 'Sites, sistemas web e software sob medida — rápidos, confiáveis e feitos para escalar.',
      ctaButton: 'Iniciar Projeto',
      projectsButton: 'Ver Projetos',
      locationLine: 'BASEADO NO BRASIL / ATENDENDO GLOBALMENTE',
    },
    about: {
      tag: 'Sobre Nós',
      title: 'Desenvolvemos sites e sistemas que unem design moderno, estratégia de conversão e tecnologia sólida, transformando ideias em soluções digitais que funcionam.',
      period: '2021–Presente',
    },
    services: {
      tag: 'O QUE FAZEMOS',
      title: 'LANDING PAGES · SITES · E-COMMERCE · AGENDAMENTO · INTEGRAÇÕES · PERFORMANCE',
      subtitle: 'Sites e sistemas planejados para gerar resultados reais. Do código ao deploy, cada decisão técnica é tomada para maximizar performance e conversão.',
      whatWeBuildTitle: 'O que desenvolvemos',
      whatWeBuildSubtitle: 'Do site institucional ao sistema sob medida, com engenharia limpa e foco em resultado.',
      technicalHighlights: 'Destaques Técnicos',
      backCard: 'Voltar ↺',
      estimatedTime: 'Prazo estimado',
      requestQuote: 'Solicitar orçamento',
      items: {
        landingPages: {
          title: 'Landing Pages',
          desc: 'Páginas únicas otimizadas pra captar leads ou vender direto, com design persuasivo e estratégias de conversão.',
          tagline: 'Converte visitantes em clientes em segundos.',
          fullDesc: 'Páginas únicas de alta performance projetadas para uma missão só: converter. Combinamos copywriting persuasivo, hierarquia visual calculada e testes A/B contínuos para que cada elemento da página trabalhe ativamente a favor da sua taxa de conversão.',
          highlights: [
            'Design orientado a conversão',
            'Testes A/B estruturados',
            'Integração com pixel e CRM',
            'Mobile-first obrigatório',
            'Carregamento sub-segundo',
          ],
          deliverables: ['Protótipo interativo', 'Deploy em produção', 'Setup de rastreamento', 'Relatório de performance'],
          timeRange: '7–14 dias úteis',
        },
        sitesApps: {
          title: 'Sites & Apps',
          desc: 'Sites institucionais e aplicações web sob medida, com identidade forte e navegação fluida.',
          tagline: 'Presença digital que representa o nível da sua marca.',
          fullDesc: 'Desenvolvemos sites institucionais, portais e aplicações web sob medida, com foco em identidade visual sólida, experiência rápida no celular e facilidade para evoluir o projeto conforme sua empresa cresce.',
          highlights: [
            'Carregamento instantâneo',
            'Arquitetura moderna e segura',
            'Design System personalizado',
            'Painel opcional para edição',
            'SEO técnico avançado',
          ],
          deliverables: ['UI/UX completo', 'Código-fonte', 'Documentação técnica', 'Deploy + CDN'],
          timeRange: '15–25 dias úteis',
        },
        ecommerce: {
          title: 'E-commerce',
          desc: 'Plataformas de venda robustas com integração de pagamentos, carrinho inteligente e gestão simples.',
          tagline: 'Plataformas de venda que escalam com seu negócio.',
          fullDesc: 'Lojas virtuais robustas com checkout otimizado, integração nativa de pagamentos, gestão de estoque e carrinho inteligente com recuperação de abandono. Construídas para maximizar o valor médio do pedido e minimizar a fricção no funil de compra.',
          highlights: [
            'Checkout otimizado',
            'Pagamentos: Stripe, MercadoPago',
            'Recuperação de carrinho',
            'Painel de gestão',
            'Analytics de vendas',
          ],
          deliverables: ['Loja completa', 'Painel admin', 'Integração de pagamentos', 'Treinamento da equipe'],
          timeRange: '20–40 dias úteis',
        },
        agendamento: {
          title: 'Sistemas de Agendamento',
          desc: 'Sistemas personalizados para serviços com calendários automáticos e notificações inteligentes.',
          tagline: 'Transforme reservas em receita recorrente automática.',
          fullDesc: 'Sistemas de agendamento sob medida para clínicas, academias, estúdios e serviços de qualquer segmento. Calendários em tempo real, confirmações automáticas por WhatsApp ou e-mail, e um painel centralizado que elimina o trabalho manual.',
          highlights: [
            'Calendário em tempo real',
            'Notificações WhatsApp/Email',
            'Pagamento antecipado opcional',
            'Regras de cancelamento',
            'Dashboard de métricas',
          ],
          deliverables: ['Sistema completo', 'Integração WhatsApp', 'Painel de controle', 'Treinamento'],
          timeRange: '14–30 dias',
        },
        integracoes: {
          title: 'Integrações & APIs',
          desc: 'Conexão com CRMs, e-mail marketing, pixels de anúncios e APIs para fluxos 100% automáticos.',
          tagline: 'Conecte seu ecossistema digital em um fluxo só.',
          fullDesc: 'Conectamos CRM, WhatsApp, meios de pagamento, ERPs e ferramentas de marketing em fluxos automáticos que eliminam tarefas manuais e centralizam os dados da sua operação.',
          highlights: [
            'CRM: HubSpot, RD Station',
            'E-mail: ActiveCampaign, Klaviyo',
            'Pixels: Meta, Google, TikTok',
            'Automações em tempo real',
            'Automação via APIs REST',
          ],
          deliverables: ['Mapeamento de dados', 'Conectores ativos', 'Logs de auditoria', 'Documentação da API'],
          timeRange: '7–21 dias',
        },
        performance: {
          title: 'Performance & SEO',
          desc: 'Velocidade no celular, otimização para o Google e métricas claras para gerar mais visitas e vendas.',
          tagline: 'Velocidade e visibilidade que geram tráfego previsível.',
          fullDesc: 'Auditoria completa de velocidade, SEO estrutural e experiência mobile. Identificamos e corrigimos gargalos que travam seu posicionamento no Google e fazem você perder clientes.',
          highlights: [
            'Auditoria de velocidade mobile',
            'SEO técnico avançado',
            'Otimização de imagens e fontes',
            'Schema markup estruturado',
            'Analytics e monitoramento',
          ],
          deliverables: ['Auditoria completa', 'Código otimizado', 'Score 90+ PageSpeed', 'Relatório comparativo'],
          timeRange: '5–14 dias',
        },
      },
      differentialsTag: 'Por que a Web Lunar',
      differentialsTitle: 'Diferenciais técnicos',
      differentialsSubtitle: 'O que nos separa de agências e freelancers do mercado convencional.',
      differentials: [
        {
          num: '01',
          title: 'Código de produção, não templates',
          desc: 'Nenhum projeto usa page builders ou construtores visuais genéricos. Cada linha de código é escrita à mão, garantindo performance máxima e controle total da base.',
        },
        {
          num: '02',
          title: 'Arquitetura escalável desde o dia 1',
          desc: 'Projetamos sistemas para aguentar crescimento. Estruturas desacopladas, tipagem end-to-end e infraestrutura documentada e auditável.',
        },
        {
          num: '03',
          title: 'Foco em resultados mensuráveis',
          desc: 'Não entregamos apenas sites bonitos. Cada projeto tem KPIs definidos e métricas rastreadas para medir impacto real no negócio.',
        },
        {
          num: '04',
          title: 'Prazos que se cumprem',
          desc: 'Trabalhamos com escopo fechado e cronogramas realistas. Cada entrega passa por revisão técnica antes de ir ao ar.',
        },
      ],
    },
    techStack: {
      title: 'INFRAESTRUTURA & PADRÃO DE ARQUITETURA',
    },
    impact: {
      tag: 'AQUI VOCÊ ENCONTRA',
      descriptionBold: 'Desenvolvimento full stack especializado em criar sites e sistemas que geram resultados reais: mais leads, mais vendas, mais reservas. Unimos as tecnologias mais modernas e design estratégico',
      descriptionFade: ' para transformar ideias em soluções digitais funcionais, rápidas e otimizadas: do wireframe ao deploy em produção.',
      stats: {
        projects: 'Projetos entregues',
        clients: 'Clientes atendidos',
        years: 'Anos de experiência',
        satisfaction: 'Taxa de satisfação',
      },
    },
    portfolio: {
      tag: 'Nosso Trabalho',
      title: 'Nosso trabalho',
      viewAll: 'Ver todos',
      categories: {
        todos: 'Todos',
        experienciaWeb: 'Experiência Web',
        siteInstitucional: 'Site Institucional',
        landingPage: 'Landing Page',
        interfacesSaas: 'Interfaces SaaS',
        identidadeVisual: 'Identidade Visual',
        ecommerce: 'E-commerce',
      },
      verCase: 'Ver Case',
      ctaProcessText: 'Quer ver o processo criativo por trás de cada projeto? Cada case inclui estratégia, wireframes e resultados reais.',
      ctaButtonText: 'Iniciar um Projeto',
      liveProject: 'Projeto Online',
      sourceCode: 'Código Fonte',
      scanning: 'Escaneando portfólio...',
      projects: [
        {
          id: 'sinapro',
          title: 'Sinapro/SC',
          category: 'Portal Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Portal institucional e ecossistema de serviços para o Sindicato das Agências de Propaganda de Santa Catarina.',
          image: '/printsinapro.webp',
          liveUrl: 'https://sinaprosc.com.br/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'snews',
          title: 'SNEWS',
          category: 'Site Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Website institucional de alta performance e internacionalizado para a líder em soluções tecnológicas de broadcast.',
          image: '/printsnews.webp',
          liveUrl: 'https://snews.tv',
          tags: ['Carregamento instantâneo', 'TypeScript', 'next-intl (i18n)'],
        },
        {
          id: 'volk',
          title: 'VOLK Presenter',
          category: 'Experiência Web',
          categoryKey: 'experienciaWeb',
          description: 'Experiência web imersiva com animações fluidas para a plataforma de gráficos e interatividade em tempo real.',
          image: '/printvolk.webp',
          liveUrl: 'https://volkpresenter.tv/pt',
          tags: ['Next.js 15', 'GSAP', 'Framer Motion'],
        },
        {
          id: 'capi',
          title: 'CAPI Digital',
          category: 'Site Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Site institucional e plataforma de apresentação para o cérebro operacional de produção de conteúdo assistido por IA.',
          image: '/printcapi.webp',
          liveUrl: 'https://capi.digital/pt',
          tags: ['Next.js', 'AI Integration', 'Tailwind CSS'],
        },
        {
          id: 'adansonea',
          title: 'Adansonea',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Landing page e plataforma institucional para consultoria boutique global de liderança e gestão de pessoas.',
          image: '/printadansonea.webp',
          liveUrl: 'https://www.adansonea.com/',
          tags: ['WordPress', 'Elementor Pro', 'Plugins Otimizados'],
        },
        {
          id: 'acp',
          title: 'ACP Tax Advisory',
          category: 'Site Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Website institucional e plataforma de serviços fiscais para consultoria norte-americana de planejamento tributário.',
          image: '/printacp.webp',
          liveUrl: 'https://acptaxadvisory.com/',
          tags: ['WordPress', 'Elementor Pro', 'AIOSEO'],
        },
        {
          id: 'osa',
          title: 'ÔSA Branding Studio',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Landing page e plataforma de apresentação para estúdio europeu especializado em branding e design conceitual.',
          image: '/printosa.webp',
          liveUrl: 'https://osabrandingstudio.com/homenew/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'quizsaas',
          title: 'QuizSaaS',
          category: 'Interfaces SaaS',
          categoryKey: 'interfacesSaas',
          description: 'Interface interativa de alta conversão para quiz comportamental e análise de percepção psicológica em SaaS.',
          image: '/quizsaas.png',
          tags: ['React', 'Next.js', 'Tailwind CSS', 'UX/UI SaaS'],
        },
        {
          id: 'aura-atelier',
          title: 'AURA Atelier',
          category: 'Identidade Visual',
          categoryKey: 'identidadeVisual',
          description: 'Sistema completo de identidade visual, direção de arte e design de embalagens para marca de alta perfumaria e cosméticos.',
          image: '/case-aura-brand.svg',
          tags: ['Branding', 'Identidade Visual', 'Brandbook', 'Packaging Design'],
        },
        {
          id: 'kronos-store',
          title: 'KRONOS Store',
          category: 'E-commerce',
          categoryKey: 'ecommerce',
          description: 'Loja virtual de alta conversão com checkout em 1 clique e vitrine interativa para relojoaria de precisão.',
          image: '/case-kronos-ecommerce.svg',
          tags: ['Next.js Commerce', 'Shopify Headless', 'Checkout Pix', 'UX/UI'],
        },
      ],
    },
    testimonials: {
      tag: 'Depoimentos',
      title: 'O QUE DIZEM SOBRE NÓS',
      titleHighlight: 'SOBRE NÓS',
      items: [
        {
          badge: 'DESENVOLVIMENTO WEB',
          text: 'A Web Lunar foi a responsável pelo front-end de um site que fizemos juntos. Eles implementaram o design com fidelidade, ajustaram o que precisava e o resultado ficou muito bem feito. É fácil trabalhar com a equipe e o prazo foi cumprido direitinho.',
          role: 'Front End UI / UX Developer',
        },
        {
          badge: 'INTEGRAÇÃO DE SISTEMAS',
          text: 'Contratamos a Web Lunar para desenvolver uma integração com nosso sistema de pagamentos e a equipe entregou tudo funcionando certinho. Tiraram dúvidas rápido, testaram bem e deixaram a documentação organizada. Trabalho sólido e sem dor de cabeça.',
          role: 'Tech Lead / Gestor de Projeto',
        },
        {
          badge: 'PARCERIA ESTRATÉGICA',
          text: 'Tive a oportunidade de acompanhar a Web Lunar e, desde o começo, sempre foi perceptível o grande potencial da equipe em resolver problemas complexos. É um time extremamente disposto, participativo e que entrega demandas com agilidade.',
          role: 'Coordenador de Marketing e Conteúdo',
        },
      ],
    },
    faq: {
      tag: 'FAQ',
      title: 'Perguntas frequentes',
      questions: [
        {
          q: 'A Web Lunar trabalha com clientes de outros estados ou países?',
          a: 'Sim! Atendemos clientes de todo o Brasil e também internacionalmente. Todo o processo é feito de forma 100% remota: reuniões por vídeo, entregas via plataformas colaborativas e comunicação ágil pelo WhatsApp ou Slack.',
        },
        {
          q: 'Com que tipo de cliente vocês costumam trabalhar?',
          a: 'Trabalhamos com empreendedores, startups e PMEs que precisam de presença digital estratégica. Se você quer um site que converte, não só um site bonito, provavelmente temos sinergia.',
        },
        {
          q: 'Qual é o prazo médio de entrega de um projeto?',
          a: 'Depende do escopo: landing pages ficam prontas em 7 a 14 dias úteis, sites institucionais completos em 15 a 25 dias úteis (3 a 5 semanas), e e-commerces ou sistemas web em 20 a 40 dias úteis (4 a 8 semanas). O prazo exato é definido no briefing inicial.',
        },
        {
          q: 'Meu site será fácil de atualizar ou feito sob medida?',
          a: 'Entregamos exatamente o que o seu negócio precisa: se a sua equipe precisa publicar textos e páginas com autonomia no dia a dia, estruturamos um painel administrativo simples e intuitivo. Se o foco é velocidade máxima, exclusividade visual e escala, construímos uma arquitetura sob medida.',
        },
        {
          q: 'Como funciona o processo depois que fecho o projeto?',
          a: 'Após o contrato, fazemos o briefing detalhado, apresentamos a proposta visual, refinamos juntos e entregamos com todas as instruções de uso. Após o go-live, oferecemos suporte para ajustes e estabilidade.',
        },
      ],
    },
    blog: {
      tag: 'ARTIGOS',
      title: 'Design & desenvolvimento',
      titleHighlight: 'DESENVOLVIMENTO',
      subtitle: 'Artigos, guias e pensamentos sobre engenharia de software de alta performance, design visual e estratégias de conversão.',
      buttonText: 'Ver todos',
      searchPlaceholder: 'Pesquisar artigos...',
      noResults: 'Nenhum artigo encontrado para a sua busca.',
      posts: [
        {
          slug: 'site-lento-encarece-google-ads',
          date: '17 de Dezembro, 2026',
          category: 'Tráfego & Conversão',
          title: 'Site Lento Encarece o Google Ads: Como a Velocidade Reduz o Custo por Clique',
          excerpt: 'Entenda por que páginas demoradas derrubam o Índice de Qualidade no Google Ads, aumentam o custo por clique e desperdiçam verba de campanha no celular.',
          image: '/printvolk.webp',
        },
        {
          slug: 'como-aparecer-no-chatgpt-perplexity-google-ai-overviews-geo',
          date: '21 de Novembro, 2026',
          category: 'GEO & IA Search',
          title: 'Como Fazer Sua Empresa Aparecer no ChatGPT, Perplexity e Google AI Overviews (Guia de GEO em 2026)',
          excerpt: 'Guia prático de GEO baseado no Google Search Central e em estudos de citabilidade: como estruturar seu site e sua marca para ser recomendado por IAs.',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
        },
        {
          slug: 'seo-programatico-o-que-e-como-escalar-paginas-no-google',
          date: '28 de Outubro, 2026',
          category: 'SEO & Tecnologia',
          title: 'O Que É SEO Programático e Como Escalar Centenas de Páginas no Google em 2026',
          excerpt: 'Entenda como grandes marcas usam SEO programático com dados dinâmicos para dominar buscas de cauda longa no Google, multiplicar leads orgânicos e como aplicar no seu negócio.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
        {
          slug: 'velocidade-do-site-e-vendas-por-que-site-lento-perde-dinheiro',
          date: '24 de Outubro, 2026',
          category: 'Performance & Vendas',
          title: 'Velocidade do Site e Vendas: Por Que Cada Segundo a Mais Faz Sua Empresa Perder Clientes',
          excerpt: 'Descubra como os Core Web Vitals e a velocidade de carregamento impactam diretamente o faturamento da sua empresa e por que páginas que abrem abaixo de 1 segundo convertem até o dobro.',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80',
        },
        {
          slug: 'landing-page-que-vende-guia-pratico',
          date: '19 de Outubro, 2026',
          category: 'Conversão & Vendas',
          title: 'Landing Page que Vende: O Guia Prático para Transformar Cliques em Clientes em 2026',
          excerpt: 'Por que tantas páginas bonitas não vendem nada? Conheça os 5 elementos indispensáveis de uma landing page de alta conversão para atrair contatos qualificados no WhatsApp todos os dias.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'como-escolher-empresa-de-criacao-de-sites',
          date: '15 de Outubro, 2026',
          category: 'Guia de Contratação',
          title: 'Como Contratar uma Empresa de Criação de Sites em 2026 (Sem Cair em Ciladas)',
          excerpt: 'Vai contratar uma agência ou desenvolvedor de sites? Veja os 5 critérios essenciais para escolher uma empresa de criação de sites que entrega prazo, SEO e vendas.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
        },
        {
          slug: 'como-aparecer-no-google-com-site-novo',
          date: '15 de Outubro, 2026',
          category: 'SEO & Google',
          title: 'Como Aparecer na Primeira Página do Google com um Site Novo em 2026',
          excerpt: 'Criou um site mas ninguém encontra sua empresa nas buscas? Veja o passo a passo prático de SEO para indexar rápido e atrair clientes prontos para comprar.',
          image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?w=600&q=80',
        },
        {
          slug: 'site-com-ia-vs-wordpress-qual-ranqueia-melhor',
          date: '28 de Setembro, 2026',
          category: 'SEO & Tecnologia',
          title: 'Site com IA vs WordPress: Qual Ranqueia Melhor no Google em 2026?',
          excerpt: 'A análise definitiva sobre como o algoritmo do Google realmente avalia sites criados por inteligência artificial versus o ecossistema tradicional do WordPress.',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80',
        },
        {
          slug: 'quanto-custa-criar-um-site-profissional',
          date: '20 de Setembro, 2026',
          category: 'Preços & Estratégia',
          title: 'Quanto Custa Criar um Site Profissional em 2026? [Tabela de Preços e Prazos]',
          excerpt: 'Descubra os valores reais para desenvolvimento de landing pages, sites institucionais e sistemas sob medida em 2026, sem surpresas no orçamento.',
          image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
        },
        {
          slug: 'como-planejar-primeiro-site-profissional',
          date: '15 de Outubro, 2026',
          category: 'Planejamento de Site',
          title: 'Como Planejar um Site Profissional em 2026: Guia Passo a Passo (+ Checklist)',
          excerpt: 'Aprenda como planejar um site do zero: o que colocar na página inicial profissional, estrutura de vendas, checklist completo e como atrair clientes no Google.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'landing-page-ou-site-institucional',
          date: '14 de Outubro, 2026',
          category: 'Estratégia & Conversão',
          title: 'Landing Page ou Site Institucional: Diferenças, Preços e Qual Vende Mais em 2026',
          excerpt: 'Explorando os tipos de sites: entenda a diferença prática entre Landing Page e Site Institucional, quanto custa cada um e qual escolher para gerar clientes rápido.',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
        },
        {
          slug: '3-coisas-essenciais-para-passar-confianca',
          date: '02 de Agosto, 2026',
          category: 'Boas Práticas',
          title: '3 coisas essenciais que todo site precisa ter para passar confiança',
          excerpt: 'Design organizado, boa velocidade no celular e botão de WhatsApp visível. O essencial para começar com o pé direito.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
      ],
    },
    contactPage: {
      tag: 'Contato',
      title: 'Vamos iniciar o seu projeto?',
      subtitle: 'Preencha o formulário abaixo ou envie uma mensagem direta para transformar sua ideia em um produto digital de alto impacto.',
      formTab: 'Formulário',
      whatsappTab: 'WhatsApp',
      response24h: 'Resposta em até 24 horas',
      response5min: 'Resposta em até 5 minutos',
      nameLabel: 'Seu Nome',
      namePlaceholder: 'Ex: Lucas Pinheiro',
      emailLabel: 'Seu E-mail',
      emailPlaceholder: 'Ex: contato@weblunar.com.br',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex: Desenvolvimento de novo sistema',
      typeLabel: 'Tipo de Projeto',
      projectTypes: ['Landing Page', 'Site Institucional', 'E-commerce', 'Sistema Web', 'App Mobile', 'Outro'],
      budgetLabel: 'Investimento Estimado',
      budgetRanges: ['A partir de R$ 500', 'R$ 700 - 1.5k', 'R$ 1.5k - 3k', 'R$ 3k - 5k+'],
      timelineLabel: 'Prazo Estimado',
      timelineRanges: ['1 a 2 semanas', 'Até 1 mês', '1 a 3 meses', 'Sem pressa'],
      refLabel: 'Link de Referência / Wireframe (Figma, Drive, etc.)',
      refPlaceholder: 'Ex: https://figma.com/... ou link do Google Drive/PDF',
      descLabel: 'Descrição do Projeto / Demais Detalhes',
      descPlaceholder: 'Fale um pouco sobre a sua demanda, escopo desejado ou requisitos...',
      submitButton: 'Enviar Transmissão',
      processing: 'Processando...',
      successTitle: 'Transmissão Recebida!',
      successDesc: 'Obrigado pelo contato. Analisaremos as informações do seu projeto e entraremos em contato com seu orçamento o mais rápido possível.',
      sendAnother: 'Enviar Outro Orçamento',
      whatsappTitle: 'Converse pelo WhatsApp',
      whatsappSubtitle: 'Prefere um atendimento imediato? Fale agora mesmo com um de nossos engenheiros e designers para detalhar o seu projeto e receber um orçamento rápido.',
      whatsappBenefits: [
        'Resposta rápida em até 5 minutos',
        'Atendimento técnico direto (sem robôs)',
        'Definição de escopo e prazos na hora',
      ],
      chatWhatsAppButton: 'Conversar no WhatsApp',
    },
    projectsPage: {
      tag: 'Nosso Portfólio',
      title: 'Galeria de Projetos',
      subtitle: 'Estudos de caso, plataformas SaaS e soluções digitais sob medida, desenvolvidas com o mais alto rigor técnico e visual.',
      scanning: 'Escaneando portfólio...',
    },
    sobrePage: {
      badge: 'Estúdio de Engenharia Digital',
      title: 'Design Claro.',
      titleHighlight: 'Engenharia Sólida.',
      subtitle: 'Desenvolvemos sites, sistemas web, plataformas SaaS e integrações sob medida para empresas que exigem velocidade, estabilidade e resultado real.',
      manifestoTag: 'Nossa Abordagem',
      manifestoP1: 'Na Web Lunar unimos design claro e engenharia de software para construir sites, sistemas e produtos digitais feitos para ',
      manifestoHighlight: 'crescer com previsibilidade.',
      manifestoP2: 'Templates genéricos travam quando o negócio escala. Trabalhamos com código limpo, performance real no celular e propriedade total entregue ao cliente.',
      ctaButton: 'Solicitar Orçamento',
      sysMonitor: 'SYS MONITOR',
      latency: 'LATENCY',
      uptime: 'UPTIME',
      ttfb: 'TTFB',
      errors: 'ERRORS',
      throughput: 'THROUGHPUT',
      pillarsTag: 'Arquitetura Web Lunar',
      pillarsTitle: 'Como Construímos',
      pillarsSubtitle: 'Quatro princípios aplicados em cada projeto.',
      pillars: [
        {
          tag: 'Architecture',
          num: '01',
          title: 'Arquitetura Modular',
          desc: 'Front-end rápido na borda e back-end isolado para evoluir o sistema sem reescrever do zero.',
        },
        {
          tag: 'Performance',
          num: '02',
          title: 'Performance Real',
          desc: 'Abertura rápida no 5G e navegação fluida em qualquer aparelho, sem travamentos.',
        },
        {
          tag: 'Engineering',
          num: '03',
          title: 'Base Estável e Confiável',
          desc: 'Engenharia rigorosa para reduzir falhas em produção e facilitar novas funcionalidades.',
        },
        {
          tag: 'Quality',
          num: '04',
          title: 'Propriedade e Clareza',
          desc: 'Sem caixas-pretas nem aprisionamento: código documentado, organizado e 100% seu.',
        },
      ],
      detailTag: 'Base Técnica',
      detailTitle: 'Rápido no Celular. Seguro na Base.',
      detailSubtitle: 'Performance, métricas confiáveis e segurança tratados desde a primeira entrega.',
      detailCards: [
        {
          title: 'Métricas sem Peso Extra',
          desc: 'Integração limpa com GA4, Search Console e pixels de conversão sem travar o carregamento.',
        },
        {
          title: 'Leitura Real de Conversão',
          desc: 'Mapas de calor e eventos de funil configurados para medir o que realmente gera clientes.',
        },
        {
          title: 'Segurança por Padrão',
          desc: 'HTTPS, headers de segurança, validação de formulários e APIs protegidas desde o deploy.',
        },
      ],
      coreStackTag: 'Core Stack',
      coreStackTitle: 'Stack Principal',
      coreStackSubtitle: 'Tecnologias consolidadas que escolhemos conforme o objetivo de cada projeto:',
      hireTag: 'Contratação',
      hireTitle: 'Como Trabalhamos',
      hireSubtitle: 'Formatos objetivos com escopo claro e comunicação direta:',
      hireModels: [
        {
          title: 'Escopo Fechado',
          desc: 'Projeto completo com prazo e valor fechados — da arquitetura ao deploy em produção.',
        },
        {
          title: 'Parceria Técnica',
          desc: 'Braço de engenharia para estúdios de design, agências e equipes que precisam escalar entregas.',
        },
        {
          title: 'Evolução Contínua',
          desc: 'Acompanhamento mensal para novas funcionalidades, SEO técnico e manutenção preventiva.',
        },
      ],
    },
    footer: {
      tagline: 'Criando experiências digitais memoráveis e de alta performance.',
      contactTitle: 'Fale Conosco',
      allRightsReserved: 'Todos os direitos reservados.',
      privacy: 'PRIVACIDADE',
      terms: 'TERMOS',
    },
  },
  en: {
    nav: {
      inicio: 'Home',
      sobre: 'About',
      servicos: 'Services',
      projetos: 'Projects',
      blog: 'Blog',
      contato: 'Contact',
      localizacao: 'Location',
      idioma: 'Language',
      atendimento: 'Global · Remote Services',
    },
    hero: {
      title1: 'Web Engineering',
      title2: '& Custom Software.',
      subtitle: 'WEB ENGINEERING & SOFTWARE STUDIO',
      bottomText: 'Custom websites, web systems, and software — fast, reliable, and built to scale.',
      ctaButton: 'Start a Project',
      projectsButton: 'View Projects',
      locationLine: 'BASED IN BRAZIL / SERVING GLOBALLY',
    },
    about: {
      tag: 'About Us',
      title: 'We build websites and digital products that combine modern design, conversion strategy, and rock-solid tech, turning ideas into working digital solutions.',
      period: '2021–Present',
    },
    services: {
      tag: 'WHAT WE DO',
      title: 'LANDING PAGES · WEBSITES · E-COMMERCE · SCHEDULING · INTEGRATIONS · PERFORMANCE',
      subtitle: 'Websites and systems planned to deliver measurable results. From code to deploy, every technical decision is made to maximize performance and conversion.',
      whatWeBuildTitle: 'What we build',
      whatWeBuildSubtitle: 'Six technical specialties engineered for businesses that take results seriously.',
      technicalHighlights: 'Technical Highlights',
      backCard: 'Back ↺',
      estimatedTime: 'Estimated timeline',
      requestQuote: 'Request a quote',
      items: {
        landingPages: {
          title: 'Landing Pages',
          desc: 'High-converting single pages crafted to generate leads or direct sales with persuasive design.',
          tagline: 'Converts visitors into customers within seconds.',
          fullDesc: 'High-performance single pages engineered for one single mission: conversion. We combine persuasive copywriting, computed visual hierarchy, and continuous A/B testing so every element actively works for your conversion rate.',
          highlights: [
            'Conversion-driven UI/UX',
            'Structured A/B testing',
            'Pixel & CRM integration',
            'Strict mobile-first approach',
            'Sub-second load times',
          ],
          deliverables: ['Interactive prototype', 'Production deployment', 'Tracking setup', 'Performance audit'],
          timeRange: '7–14 days',
        },
        sitesApps: {
          title: 'Websites & Apps',
          desc: 'Custom websites and web applications built for visual clarity, speed, and reliability.',
          tagline: 'A digital presence that reflects the true caliber of your brand.',
          fullDesc: 'We build corporate websites, portals, and custom web applications with strong brand identity, fast mobile experience, and a solid foundation to scale as your business grows.',
          highlights: [
            'Carregamento instantâneo',
            'Arquitetura moderna e segura',
            'Custom Design System',
            'Optional editing dashboard',
            'Advanced technical SEO',
          ],
          deliverables: ['Full UI/UX', 'Source code repository', 'Technical docs', 'Deploy + Global CDN'],
          timeRange: '21–45 days',
        },
        ecommerce: {
          title: 'E-commerce',
          desc: 'Robust online store platforms with payment gateways, smart carts, and easy management.',
          tagline: 'Sales platforms engineered to scale with your business.',
          fullDesc: 'Robust e-commerce stores with optimized checkouts, native payment integrations, inventory management, and smart cart abandonment recovery. Designed to maximize average order value and minimize funnel friction.',
          highlights: [
            'High-converting checkout',
            'Payments: Stripe, PayPal, Local gateways',
            'Cart abandonment recovery',
            'Intuitive admin dashboard',
            'Sales analytics & tracking',
          ],
          deliverables: ['Complete store', 'Admin dashboard', 'Payment gateways', 'Team training'],
          timeRange: '30–60 days',
        },
        agendamento: {
          title: 'Booking Systems',
          desc: 'Tailored appointment scheduling systems with automated calendars and smart notifications.',
          tagline: 'Turn appointments into predictable recurring revenue.',
          fullDesc: 'Custom booking systems for clinics, fitness studios, consulting firms, and service providers. Real-time calendar syncing, automated notifications via WhatsApp or Email, and a centralized management dashboard.',
          highlights: [
            'Real-time calendar sync',
            'WhatsApp & Email alerts',
            'Optional upfront payments',
            'Automated cancellation rules',
            'Metrics dashboard',
          ],
          deliverables: ['Complete booking engine', 'WhatsApp notifications', 'Control panel', 'Onboarding guide'],
          timeRange: '14–30 days',
        },
        integracoes: {
          title: 'Integrations & APIs',
          desc: 'Seamless connections with CRMs, email marketing, ad pixels, and custom APIs for automated workflows.',
          tagline: 'Connect your entire digital ecosystem into one automated flow.',
          fullDesc: 'We connect your CRM, WhatsApp, payment gateways, ERPs, and marketing tools into automated workflows that eliminate manual work and keep your business data unified.',
          highlights: [
            'CRM: HubSpot, Salesforce, RD Station',
            'Email: ActiveCampaign, Klaviyo',
            'Ad Pixels: Meta, Google, TikTok',
            'Real-time automations',
            'REST API automation',
          ],
          deliverables: ['Data schema mapping', 'Active connectors', 'Audit logs', 'API documentation'],
          timeRange: '7–21 days',
        },
        performance: {
          title: 'Performance & SEO',
          desc: 'Mobile speed optimization, Google SEO, and clear analytics to drive more traffic and conversions.',
          tagline: 'Speed and discoverability that drive predictable traffic.',
          fullDesc: 'Technical auditing and optimization focused on Core Web Vitals, semantic SEO structure, asset loading performance, and keyword positioning. We systematically eradicate hidden bottlenecks that hurt your rankings.',
          highlights: [
            'Core Web Vitals audit',
            'Advanced technical SEO',
            'Asset & font optimization',
            'Structured Schema markup',
            'Analytics & monitoring',
          ],
          deliverables: ['Full diagnostic report', 'Optimized codebase', '90+ PageSpeed Score', 'Benchmark analytics'],
          timeRange: '5–14 days',
        },
      },
      differentialsTag: 'Why Web Lunar',
      differentialsTitle: 'Technical Advantages',
      differentialsSubtitle: 'What sets us apart from conventional agencies and freelance marketplaces.',
      differentials: [
        {
          num: '01',
          title: 'Production-grade code, zero generic templates',
          desc: 'No visual page builders or bloated themes. Every line of code is handwritten for maximum speed, security, and baseline control.',
        },
        {
          num: '02',
          title: 'Scalable architecture from Day 1',
          desc: 'We engineer systems ready for high growth. Decoupled front-ends, strict end-to-end typing, and fully documented infrastructure.',
        },
        {
          num: '03',
          title: 'Obsession with measurable outcomes',
          desc: 'We do not just ship pretty sites. Every build has clear KPIs and tracking pipelines to gauge true business ROI.',
        },
        {
          num: '04',
          title: 'Deadlines that are strictly respected',
          desc: 'We operate with defined scopes and realistic milestones. Every deliverable undergoes strict QA before going live.',
        },
      ],
    },
    techStack: {
      title: 'TECHNOLOGIES WE USE',
    },
    impact: {
      tag: 'WHAT WE DELIVER',
      descriptionBold: 'Full stack development specialized in building websites and systems that generate real outcomes: more leads, sales, and bookings. We join modern tech with strategic design',
      descriptionFade: ' to transform ideas into fast, functional, and optimized digital solutions: from wireframe to production.',
      stats: {
        projects: 'Projects delivered',
        clients: 'Clients served',
        years: 'Years of experience',
        satisfaction: 'Satisfaction rate',
      },
    },
    portfolio: {
      tag: 'Our Portfolio',
      title: 'Featured Work',
      viewAll: 'View All',
      categories: {
        todos: 'All',
        experienciaWeb: 'Web Experience',
        siteInstitucional: 'Corporate Website',
        landingPage: 'Landing Page',
        interfacesSaas: 'SaaS Interfaces',
        identidadeVisual: 'Visual Identity',
        ecommerce: 'E-commerce',
      },
      verCase: 'View Case',
      ctaProcessText: 'Want to see the strategy behind each project? Every case study includes wireframes, technical scope, and real metrics.',
      ctaButtonText: 'Start a Project',
      liveProject: 'Live Project',
      sourceCode: 'Source Code',
      scanning: 'Scanning portfolio...',
      projects: [
        {
          id: 'sinapro',
          title: 'Sinapro/SC',
          category: 'Institutional Portal',
          categoryKey: 'siteInstitucional',
          description: 'Official institutional portal and service ecosystem for the Advertising Agencies Union of Santa Catarina.',
          image: '/printsinapro.webp',
          liveUrl: 'https://sinaprosc.com.br/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'snews',
          title: 'SNEWS',
          category: 'Corporate Website',
          categoryKey: 'siteInstitucional',
          description: 'High-performance, internationalized corporate platform built for the broadcast technology leader across Latin America.',
          image: '/printsnews.webp',
          liveUrl: 'https://snews.tv',
          tags: ['Carregamento instantâneo', 'TypeScript', 'next-intl (i18n)'],
        },
        {
          id: 'volk',
          title: 'VOLK Presenter',
          category: 'Web Experience',
          categoryKey: 'experienciaWeb',
          description: 'Immersive 60 FPS interactive web showcase for real-time broadcast graphics and studio touchscreen software.',
          image: '/printvolk.webp',
          liveUrl: 'https://volkpresenter.tv/pt',
          tags: ['Next.js 15', 'GSAP', 'Framer Motion'],
        },
        {
          id: 'capi',
          title: 'CAPI Digital',
          category: 'Corporate Website',
          categoryKey: 'siteInstitucional',
          description: 'Institutional website and presentation platform for the AI-assisted editorial content production workspace.',
          image: '/printcapi.webp',
          liveUrl: 'https://capi.digital/pt',
          tags: ['Next.js', 'AI Integration', 'Tailwind CSS'],
        },
        {
          id: 'adansonea',
          title: 'Adansonea',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Refined corporate landing page and institutional portal for an international leadership and executive advisory boutique.',
          image: '/printadansonea.webp',
          liveUrl: 'https://www.adansonea.com/',
          tags: ['WordPress', 'Elementor Pro', 'WPO Optimized'],
        },
        {
          id: 'acp',
          title: 'ACP Tax Advisory',
          category: 'Corporate Website',
          categoryKey: 'siteInstitucional',
          description: 'High-conversion institutional website and client portal for a US-based strategic tax consulting firm.',
          image: '/printacp.webp',
          liveUrl: 'https://acptaxadvisory.com/',
          tags: ['WordPress', 'Elementor Pro', 'AIOSEO'],
        },
        {
          id: 'osa',
          title: 'ÔSA Branding Studio',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Editorial, authorial showcase and conversion landing page for a European strategic brand design studio.',
          image: '/printosa.webp',
          liveUrl: 'https://osabrandingstudio.com/homenew/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'quizsaas',
          title: 'QuizSaaS',
          category: 'SaaS Interfaces',
          categoryKey: 'interfacesSaas',
          description: 'High-converting interactive interface for behavioral assessment and psychological perception in a SaaS platform.',
          image: '/quizsaas.png',
          tags: ['React', 'Next.js', 'Tailwind CSS', 'UX/UI SaaS'],
        },
        {
          id: 'aura-atelier',
          title: 'AURA Atelier',
          category: 'Visual Identity',
          categoryKey: 'identidadeVisual',
          description: 'Complete brand identity system, art direction, and luxury packaging design for a contemporary fragrance and cosmetics house.',
          image: '/case-aura-brand.svg',
          tags: ['Branding', 'Visual Identity', 'Brandbook', 'Packaging Design'],
        },
        {
          id: 'kronos-store',
          title: 'KRONOS Store',
          category: 'E-commerce',
          categoryKey: 'ecommerce',
          description: 'High-conversion headless e-commerce with 1-click checkout and interactive product showcase for precision horology.',
          image: '/case-kronos-ecommerce.svg',
          tags: ['Next.js Commerce', 'Shopify Headless', 'Instant Checkout', 'UX/UI'],
        },
      ],
    },
    testimonials: {
      tag: 'Testimonials',
      title: 'WHAT OUR CLIENTS SAY',
      titleHighlight: 'CLIENTS SAY',
      items: [
        {
          badge: 'WEB DEVELOPMENT',
          text: 'Web Lunar was responsible for the front-end of a website we built together. They executed the design with absolute fidelity, adjusted details quickly, and delivered an exceptional product. Easy to work with and strictly on deadline.',
          role: 'Front End UI / UX Developer',
        },
        {
          badge: 'SYSTEM INTEGRATION',
          text: 'We hired Web Lunar to build a payment gateway integration for our system. The team delivered everything running flawlessly. They answered questions fast, tested thoroughly, and kept documentation clean. Solid work without headaches.',
          role: 'Tech Lead / Project Manager',
        },
        {
          badge: 'STRATEGIC PARTNERSHIP',
          text: 'I have followed Web Lunar since the beginning and their capability to solve complex engineering challenges has always been remarkable. Extremely dedicated, proactive, and fast in executing demands.',
          role: 'Head of Marketing & Content',
        },
      ],
    },
    faq: {
      tag: 'FAQ',
      title: 'Frequently asked questions',
      questions: [
        {
          q: 'Does Web Lunar work with clients globally or in other countries?',
          a: 'Yes! We serve clients across the Americas, Europe, and worldwide. Our entire collaboration is remote: video syncs, collaborative Figma/GitHub reviews, and instant communication via WhatsApp or Slack.',
        },
        {
          q: 'What type of clients do you typically partner with?',
          a: 'We work with ambitious founders, high-growth startups, and established enterprises that need a strategic digital presence. If you want a platform that converts and performs, not just a generic template, we are the right fit.',
        },
        {
          q: 'What is the average turnaround time for a project?',
          a: 'It depends on the scope: landing pages take 7–14 days, corporate websites 3–5 weeks, e-commerce and web applications 4–8 weeks. Exact delivery schedules are established during the initial technical kickoff.',
        },
        {
          q: 'Do you use WordPress or modern frameworks like Next.js?',
          a: 'Both. We build with WordPress when clients require a traditional CMS for internal editing. For projects demanding sub-second speed, custom interactivity, and scalable architecture, we build with React, Next.js, and Node.js.',
        },
        {
          q: 'How does the workflow operate once we kick off?',
          a: 'After agreement, we conduct technical discovery, present visual prototypes, iterate together, build, and deploy. Post-launch, we provide complimentary support to guarantee complete stability.',
        },
      ],
    },
    blog: {
      tag: 'ARTICLES',
      title: 'Design & engineering',
      titleHighlight: 'ENGINEERING',
      subtitle: 'In-depth articles, architectural guides, and thoughts on high-performance software, UI design, and conversion optimization.',
      buttonText: 'View all',
      searchPlaceholder: 'Search articles...',
      noResults: 'No articles found matching your query.',
      posts: [
        {
          slug: 'site-lento-encarece-google-ads',
          date: '17 de Dezembro, 2026',
          category: 'Tráfego & Conversão',
          title: 'Site Lento Encarece o Google Ads: Como a Velocidade Reduz o Custo por Clique',
          excerpt: 'Entenda por que páginas demoradas derrubam o Índice de Qualidade no Google Ads, aumentam o custo por clique e desperdiçam verba de campanha no celular.',
          image: '/printvolk.webp',
        },
        {
          slug: 'como-aparecer-no-chatgpt-perplexity-google-ai-overviews-geo',
          date: 'November 21, 2026',
          category: 'GEO & AI Search',
          title: 'How to Get Your Business Cited in ChatGPT, Perplexity & Google AI Overviews (2026 GEO Guide)',
          excerpt: 'A practical GEO guide grounded in Google Search Central and citability research: how to structure your website and brand to be recommended by AI answer engines.',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
        },
        {
          slug: 'seo-programatico-o-que-e-como-escalar-paginas-no-google',
          date: 'October 28, 2026',
          category: 'SEO & Strategy',
          title: 'What is Programmatic SEO and How to Scale Hundreds of Pages on Google in 2026',
          excerpt: 'Learn how major brands use programmatic SEO with dynamic data sets to dominate long-tail Google searches, multiply organic leads, and apply it to your business.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
        {
          slug: 'velocidade-do-site-e-vendas-por-que-site-lento-perde-dinheiro',
          date: 'October 24, 2026',
          category: 'Performance & Growth',
          title: 'Website Speed and Sales: Why Every Extra Second Causes Your Business to Lose Customers',
          excerpt: 'Discover how Core Web Vitals and load times directly impact your business revenue and why sub-second websites convert up to twice as many clients.',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80',
        },
        {
          slug: 'landing-page-que-vende-guia-pratico',
          date: 'October 19, 2026',
          category: 'Conversion & Growth',
          title: 'High-Converting Landing Pages: The Practical Guide to Turning Clicks into Clients in 2026',
          excerpt: 'Why do so many sleek pages fail to sell anything? Discover the 5 vital components of a high-converting landing page to pull qualified customer inquiries every day.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'como-escolher-empresa-de-criacao-de-sites',
          date: 'October 15, 2026',
          category: 'Hiring Guide',
          title: 'How to Choose a Web Design & Development Agency in 2026 (Without Traps)',
          excerpt: 'Looking to hire a website agency or developer? Check the 5 essential criteria to choose a team that delivers speed, SEO, and real sales.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
        },
        {
          slug: 'como-aparecer-no-google-com-site-novo',
          date: 'October 15, 2026',
          category: 'SEO & Google',
          title: 'How to Rank on the First Page of Google with a New Website in 2026',
          excerpt: 'Launched a website but nobody finds your business on Google? See the practical SEO roadmap to index fast and attract ready-to-buy clients.',
          image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?w=600&q=80',
        },
        {
          slug: 'site-com-ia-vs-wordpress-qual-ranqueia-melhor',
          date: 'September 28, 2026',
          category: 'SEO & Tech',
          title: 'AI Website vs WordPress: Which Ranks Better on Google in 2026?',
          excerpt: 'The definitive analysis on how Google actually evaluates AI-built platforms versus traditional WordPress in 2026.',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80',
        },
        {
          slug: 'quanto-custa-criar-um-site-profissional',
          date: 'September 20, 2026',
          category: 'Pricing & Strategy',
          title: 'How Much Does a Professional Website Cost in 2026? [Price Guide]',
          excerpt: 'Discover real development costs for landing pages, corporate websites, and custom platforms in 2026 with full transparency.',
          image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
        },
        {
          slug: 'como-planejar-primeiro-site-profissional',
          date: 'August 12, 2026',
          category: 'Web Planning',
          title: 'How to plan your first professional website: The beginner’s guide',
          excerpt: 'From core objectives to key content. What you actually need to define before launching your business online.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'landing-page-ou-site-institucional',
          date: 'August 08, 2026',
          category: 'Strategy & Conversion',
          title: 'Landing Page or Full Website: Which one is right for you?',
          excerpt: 'A simple breakdown between a focused sales landing page and a full corporate multi-page website.',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
        },
        {
          slug: '3-coisas-essenciais-para-passar-confianca',
          date: 'August 02, 2026',
          category: 'Best Practices',
          title: '3 essential elements every new website needs to build trust',
          excerpt: 'Clean design, fast mobile loading, and visible contact buttons. The fundamentals to start strong.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
      ],
    },
    contactPage: {
      tag: 'Contact',
      title: 'Let’s start your project',
      subtitle: 'Fill out the form below or send a direct message to turn your idea into a high-impact digital product.',
      formTab: 'Form',
      whatsappTab: 'WhatsApp',
      response24h: 'Reply within 24 hours',
      response5min: 'Reply within 5 minutes',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. John Doe',
      emailLabel: 'Your Email',
      emailPlaceholder: 'e.g. contact@weblunar.com.br',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g. New Web Application Development',
      typeLabel: 'Project Type',
      projectTypes: ['Landing Page', 'Corporate Website', 'E-commerce', 'Web System', 'Mobile App', 'Other'],
      budgetLabel: 'Estimated Investment',
      budgetRanges: ['From $450', '$800 - $1.5k', '$1.5k - $3k', '$3k+'],
      timelineLabel: 'Estimated Timeline',
      timelineRanges: ['1 to 2 weeks', 'Up to 1 month', '1 to 3 months', 'Flexible'],
      refLabel: 'Reference Link / Wireframe (Figma, Drive, etc.)',
      refPlaceholder: 'e.g. https://figma.com/... or Google Drive link',
      descLabel: 'Project Description & Details',
      descPlaceholder: 'Tell us about your requirements, project scope, and goals...',
      submitButton: 'Send Request',
      processing: 'Processing...',
      successTitle: 'Transmission Received!',
      successDesc: 'Thank you for contacting us. We will review your project requirements and get back to you with a proposal promptly.',
      sendAnother: 'Send Another Request',
      whatsappTitle: 'Chat on WhatsApp',
      whatsappSubtitle: 'Prefer instant communication? Speak directly with our lead engineers and designers to discuss your project scope in real time.',
      whatsappBenefits: [
        'Fast response within 5 minutes',
        'Direct technical consultation (no bots)',
        'Instant scope definition and timeline estimates',
      ],
      chatWhatsAppButton: 'Chat on WhatsApp',
    },
    projectsPage: {
      tag: 'Our Portfolio',
      title: 'Project Gallery',
      subtitle: 'Case studies, SaaS platforms, and custom digital solutions engineered with the highest technical and visual standards.',
      scanning: 'Scanning portfolio...',
    },
    sobrePage: {
      badge: 'Operations & Engineering Guidelines',
      title: 'Clear Design.',
      titleHighlight: 'Solid Engineering.',
      subtitle: 'We build custom websites, web systems, SaaS platforms, and integrations for companies that demand speed, reliability, and real business results.',
      manifestoTag: 'The Corporate Manifesto',
      manifestoP1: 'At WEB LUNAR we merge minimalist design with elite software engineering. We build fast, modular systems shielded against traffic surges, ready to ',
      manifestoHighlight: 'convert visits into predictable revenue.',
      manifestoP2: 'In high-stakes markets, technological infrastructure separates scalable growth from collapse. Under severe traffic spikes, generic templates fail. At this level, latency milliseconds destroy conversions and waste ad budgets.',
      ctaButton: 'Request a Quote',
      sysMonitor: 'SYS MONITOR',
      latency: 'LATENCY',
      uptime: 'UPTIME',
      ttfb: 'TTFB',
      errors: 'ERRORS',
      throughput: 'THROUGHPUT',
      pillarsTag: 'Web Lunar Architecture',
      pillarsTitle: 'The Four Pillars',
      pillarsSubtitle: 'Core engineering principles that guide every single line of code we deliver.',
      pillars: [
        {
          tag: 'Architecture',
          num: '01',
          title: 'Decoupled Full-Stack Engineering',
          desc: 'We decouple user interfaces (Front-End) from backend computing. Interfaces execute globally at edge speed while sensitive databases remain isolated and secure.',
        },
        {
          tag: 'Performance',
          num: '02',
          title: 'Sub-Second Speeds (Zero Latency)',
          desc: 'Every script, image, and database query undergoes strict optimization. We use React Server Components to ensure initial rendering takes milliseconds.',
        },
        {
          tag: 'Engineering',
          num: '03',
          title: 'Type-Safe End-to-End & Scalability',
          desc: '100% typed code from database to browser eliminating runtime defects and providing a rock-solid foundation to plug in new modules.',
        },
        {
          tag: 'Quality',
          num: '04',
          title: 'CTO Audit-Ready Codebases',
          desc: 'Clean architecture with zero black boxes or spaghetti code. Fully documented, modular, and ready for strict institutional code audits.',
        },
      ],
      detailTag: 'Detailed Engineering',
      detailTitle: 'Blazing Speed. Impenetrable Security.',
      detailSubtitle: 'Polished design is useless if it buckles under technical load. Our development focuses on complete immunity against latency spikes and data leaks.',
      detailCards: [
        {
          title: 'Advanced Analytics & Private Telemetry',
          desc: 'Implementation of high-speed tracking pipelines that bypass ad-blockers without hurting Core Web Vitals.',
        },
        {
          title: 'Behavioral Data Ecosystems',
          desc: 'Deep integration with heatmaps, session recordings, and event pipelines without dragging heavy third-party scripts.',
        },
        {
          title: 'Data Security & Strict Compliance',
          desc: 'Hardened web applications following the highest cybersecurity standards, form sanitization, and protected API endpoints.',
        },
      ],
      coreStackTag: 'Core Stack',
      coreStackTitle: 'Technical Authority Showcase',
      coreStackSubtitle: 'For agencies and technology leaders who inspect our architecture, we operate strictly on the frontier of global software engineering:',
      hireTag: 'Engagement',
      hireTitle: 'Collaboration Models',
      hireSubtitle: 'We do not operate with informal freelancer workflows. WEB LUNAR establishes structured corporate partnerships to support your business expansion:',
      hireModels: [
        {
          title: 'Fixed-Scope Product Engineering',
          desc: 'End-to-end technical execution from architecture design to final deployment in high-performance cloud environments.',
        },
        {
          title: 'Dedicated Senior Engineering Capacity',
          desc: 'Continuous senior development bandwidth for design agencies and high-growth startups facing tight product launches.',
        },
        {
          title: 'Evolution Retainers & SLA Contracts',
          desc: 'Monthly service level agreements focused on active infrastructure monitoring, conversion rate optimization, and technical enhancements.',
        },
      ],
    },
    footer: {
      tagline: 'Creating memorable, high-performance digital experiences.',
      contactTitle: 'Get in Touch',
      allRightsReserved: 'All rights reserved.',
      privacy: 'PRIVACY',
      terms: 'TERMS',
    },
  },
  es: {
    nav: {
      inicio: 'Inicio',
      sobre: 'Nosotros',
      servicos: 'Servicios',
      projetos: 'Proyectos',
      blog: 'Blog',
      contato: 'Contacto',
      localizacao: 'Ubicación',
      idioma: 'Idioma',
      atendimento: 'Global · Atención Remota',
    },
    hero: {
      title1: 'Software',
      title2: 'a Medida.',
      subtitle: 'ESTUDIO DE INGENIERÍA WEB Y SOFTWARE',
      bottomText: 'Sitios, sistemas web y software a medida — rápidos, confiables y diseñados para escalar.',
      ctaButton: 'Iniciar Proyecto',
      projectsButton: 'Ver Proyectos',
      locationLine: 'CON BASE EN BRASIL / ATENDIENDO GLOBALMENTE',
    },
    about: {
      tag: 'Nosotros',
      title: 'Desarrollamos sitios web y sistemas que combinan diseño moderno, estrategia de conversión y tecnología sólida, transformando ideas en soluciones digitales que funcionan.',
      period: '2021–Presente',
    },
    services: {
      tag: 'LO QUE HACEMOS',
      title: 'LANDING PAGES · SITIOS WEB · E-COMMERCE · RESERVAS · INTEGRACIONES · RENDIMIENTO',
      subtitle: 'Sitios web y sistemas diseñados para generar resultados medibles. Desde el código hasta el despliegue, cada decisión técnica maximiza el rendimiento y la conversión.',
      whatWeBuildTitle: 'Lo que desarrollamos',
      whatWeBuildSubtitle: 'Seis especialidades técnicas construidas para empresas que se toman los resultados en serio.',
      technicalHighlights: 'Aspectos Técnicos',
      backCard: 'Volver ↺',
      estimatedTime: 'Plazo estimado',
      requestQuote: 'Solicitar presupuesto',
      items: {
        landingPages: {
          title: 'Landing Pages',
          desc: 'Páginas de alta conversión diseñadas para captar clientes potenciales o ventas directas con diseño persuasivo.',
          tagline: 'Convierte visitantes en clientes en cuestión de segundos.',
          fullDesc: 'Páginas de alto rendimiento diseñadas para una sola misión: convertir. Combinamos redacción persuasiva, jerarquía visual calculada y pruebas A/B continuas para que cada elemento trabaje activamente a favor de tu tasa de conversión.',
          highlights: [
            'Diseño enfocado a la conversión',
            'Pruebas A/B estructuradas',
            'Integración con píxeles y CRM',
            'Enfoque móvil obligatorio',
            'Carga en menos de un segundo',
          ],
          deliverables: ['Prototipo interactivo', 'Despliegue en producción', 'Configuración de analítica', 'Auditoría técnica'],
          timeRange: '7–14 días',
        },
        sitesApps: {
          title: 'Sitios & Apps',
          desc: 'Sitios institucionales y aplicaciones web a medida con identidad sólida y navegación fluida.',
          tagline: 'Una presencia digital que refleja el verdadero nivel de tu marca.',
          fullDesc: 'Desarrollamos sitios corporativos, portales y aplicaciones web a medida enfocados en identidad visual sólida, velocidad móvil y facilidad para crecer junto a tu negocio.',
          highlights: [
            'Carregamento instantâneo',
            'Arquitetura moderna e segura',
            'Design System personalizado',
            'Painel opcional para edição',
            'SEO técnico avanzado',
          ],
          deliverables: ['Diseño UI/UX completo', 'Código fuente', 'Documentación técnica', 'Despliegue + CDN'],
          timeRange: '21–45 días',
        },
        ecommerce: {
          title: 'E-commerce',
          desc: 'Plataformas de venta sólidas con integración de pagos, carrito inteligente y gestión sencilla.',
          tagline: 'Plataformas de venta diseñadas para escalar con tu negocio.',
          fullDesc: 'Tiendas online robustas con checkout optimizado, integración nativa de pagos, control de stock y carrito inteligente con recuperación de carritos abandonados. Diseñadas para maximizar el valor medio de pedido y reducir la fricción.',
          highlights: [
            'Checkout de alta conversión',
            'Pasarelas de pago integradas',
            'Recuperación de carritos',
            'Panel de administración intuitivo',
            'Analítica de ventas avanzada',
          ],
          deliverables: ['Tienda completa', 'Panel de administración', 'Pasarelas de pago', 'Capacitación del equipo'],
          timeRange: '30–60 días',
        },
        agendamento: {
          title: 'Sistemas de Reservas',
          desc: 'Sistemas de citas personalizados con calendarios automáticos e integraciones inteligentes.',
          tagline: 'Transforma tus citas en ingresos recurrentes y automáticos.',
          fullDesc: 'Sistemas de reservas a medida para clínicas, centros de entrenamiento, consultoras y servicios. Calendarios en tiempo real, confirmaciones automáticas por WhatsApp o Email y un panel centralizado que elimina la gestión manual.',
          highlights: [
            'Calendario en tiempo real',
            'Alertas WhatsApp y Email',
            'Pagos anticipados opcionales',
            'Reglas automáticas de cancelación',
            'Panel de métricas',
          ],
          deliverables: ['Motor de reservas completo', 'Integración WhatsApp', 'Panel de control', 'Guía de uso'],
          timeRange: '14–30 días',
        },
        integracoes: {
          title: 'Integraciones & APIs',
          desc: 'Conexión con CRMs, email marketing, píxeles publicitarios y APIs para flujos 100% automáticos.',
          tagline: 'Conecta todo tu ecosistema digital en un solo flujo automático.',
          fullDesc: 'Conectamos tu CRM, WhatsApp, pasarelas de pago, ERPs y herramientas de marketing en flujos automáticos que eliminan tareas manuales y centralizan tus datos.',
          highlights: [
            'CRM: HubSpot, RD Station',
            'Email: ActiveCampaign, Klaviyo',
            'Píxeles: Meta, Google, TikTok',
            'Automatizaciones en tiempo real',
            'Automatización vía APIs REST',
          ],
          deliverables: ['Mapeo de datos', 'Conectores activos', 'Registros de auditoría', 'Documentación API'],
          timeRange: '7–21 días',
        },
        performance: {
          title: 'Rendimiento & SEO',
          desc: 'Velocidad móvil, optimización para Google y analítica clara para generar más visitas y ventas.',
          tagline: 'Velocidad y visibilidad que generan tráfico predecible.',
          fullDesc: 'Auditoría y optimización técnica centrada en Core Web Vitals, arquitectura semántica, velocidad de carga y posicionamiento de palabras clave. Eliminamos sistemáticamente los cuellos de botella.',
          highlights: [
            'Auditoría de velocidad móvil',
            'SEO técnico avanzado',
            'Optimización de imágenes y fuentes',
            'Estructura Schema markup',
            'Analítica y monitorización',
          ],
          deliverables: ['Informe de diagnóstico', 'Código optimizado', 'Puntuación 90+ PageSpeed', 'Métricas de evolución'],
          timeRange: '5–14 días',
        },
      },
      differentialsTag: 'Por qué Web Lunar',
      differentialsTitle: 'Diferenciales técnicos',
      differentialsSubtitle: 'Lo que nos diferencia de agencias y freelancers convencionales.',
      differentials: [
        {
          num: '01',
          title: 'Código de producción, cero plantillas',
          desc: 'Ningún proyecto utiliza constructores visuales genéricos. Cada línea de código está escrita a medida, garantizando el máximo rendimiento y control total.',
        },
        {
          num: '02',
          title: 'Arquitectura escalable desde el primer día',
          desc: 'Diseñamos sistemas preparados para soportar alto crecimiento. Estructuras desacopladas, tipado estricto e infraestructura documentada.',
        },
        {
          num: '03',
          title: 'Enfoque en resultados medibles',
          desc: 'No solo entregamos sitios atractivos. Cada proyecto tiene métricas definidas para evaluar el impacto real en el negocio.',
        },
        {
          num: '04',
          title: 'Plazos rigurosamente cumplidos',
          desc: 'Trabajamos con alcance cerrado y cronogramas realistas. Cada entrega pasa por control de calidad antes de publicarse.',
        },
      ],
    },
    techStack: {
      title: 'TECNOLOGÍAS QUE UTILIZAMOS',
    },
    impact: {
      tag: 'LO QUE HACEMOS',
      descriptionBold: 'Desarrollo full stack especializado en crear sitios web y sistemas que generan resultados reales: más clientes potenciales, ventas y reservas. Combinamos tecnología moderna y diseño estratégico',
      descriptionFade: ' para transformar ideas en soluciones digitales rápidas, funcionales y optimizadas: desde el wireframe hasta el despliegue.',
      stats: {
        projects: 'Proyectos entregados',
        clients: 'Clientes atendidos',
        years: 'Años de experiencia',
        satisfaction: 'Tasa de satisfacción',
      },
    },
    portfolio: {
      tag: 'Nuestro Trabajo',
      title: 'Proyectos Destacados',
      viewAll: 'Ver todos',
      categories: {
        todos: 'Todos',
        experienciaWeb: 'Experiencia Web',
        siteInstitucional: 'Sitio Institucional',
        landingPage: 'Landing Page',
        interfacesSaas: 'Interfaces SaaS',
        identidadeVisual: 'Identidad Visual',
        ecommerce: 'E-commerce',
      },
      verCase: 'Ver Caso',
      ctaProcessText: '¿Quieres ver la estrategia detrás de cada proyecto? Cada caso de estudio incluye wireframes, alcance técnico y métricas reales.',
      ctaButtonText: 'Iniciar un Proyecto',
      liveProject: 'Proyecto Online',
      sourceCode: 'Código Fuente',
      scanning: 'Escaneando portafolio...',
      projects: [
        {
          id: 'sinapro',
          title: 'Sinapro/SC',
          category: 'Portal Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Portal institucional oficial y ecosistema de servicios para el Sindicato de Agencias de Publicidad de Santa Catarina.',
          image: '/printsinapro.webp',
          liveUrl: 'https://sinaprosc.com.br/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'snews',
          title: 'SNEWS',
          category: 'Sitio Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Sitio institucional internacionalizado y de alto rendimiento para el líder en soluciones tecnológicas de broadcast en América Latina.',
          image: '/printsnews.webp',
          liveUrl: 'https://snews.tv',
          tags: ['Carregamento instantâneo', 'TypeScript', 'next-intl (i18n)'],
        },
        {
          id: 'volk',
          title: 'VOLK Presenter',
          category: 'Experiencia Web',
          categoryKey: 'experienciaWeb',
          description: 'Experiencia web inmersiva a 60 FPS con animaciones fluidas para la plataforma de gráficos en tiempo real.',
          image: '/printvolk.webp',
          liveUrl: 'https://volkpresenter.tv/pt',
          tags: ['Next.js 15', 'GSAP', 'Framer Motion'],
        },
        {
          id: 'capi',
          title: 'CAPI Digital',
          category: 'Sitio Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Sitio institucional y plataforma de presentación para el ecosistema editorial asistido por inteligencia artificial.',
          image: '/printcapi.webp',
          liveUrl: 'https://capi.digital/pt',
          tags: ['Next.js', 'AI Integration', 'Tailwind CSS'],
        },
        {
          id: 'adansonea',
          title: 'Adansonea',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Landing page y presencia corporativa para consultoría boutique internacional de liderazgo y gestión de personas.',
          image: '/printadansonea.webp',
          liveUrl: 'https://www.adansonea.com/',
          tags: ['WordPress', 'Elementor Pro', 'WPO Optimizado'],
        },
        {
          id: 'acp',
          title: 'ACP Tax Advisory',
          category: 'Sitio Institucional',
          categoryKey: 'siteInstitucional',
          description: 'Sitio web institucional de alta conversión para firma estadounidense de asesoría y planificación tributaria.',
          image: '/printacp.webp',
          liveUrl: 'https://acptaxadvisory.com/',
          tags: ['WordPress', 'Elementor Pro', 'AIOSEO'],
        },
        {
          id: 'osa',
          title: 'ÔSA Branding Studio',
          category: 'Landing Page',
          categoryKey: 'landingPage',
          description: 'Landing page conceptual y presencia autoral para estudio europeo especializado en branding y diseño visual.',
          image: '/printosa.webp',
          liveUrl: 'https://osabrandingstudio.com/homenew/',
          tags: ['WordPress', 'Elementor Pro', 'Yoast SEO'],
        },
        {
          id: 'quizsaas',
          title: 'QuizSaaS',
          category: 'Interfaces SaaS',
          categoryKey: 'interfacesSaas',
          description: 'Interfaz interactiva de alta conversión para test conductual y análisis de percepción psicológica en SaaS.',
          image: '/quizsaas.png',
          tags: ['React', 'Next.js', 'Tailwind CSS', 'UX/UI SaaS'],
        },
        {
          id: 'aura-atelier',
          title: 'AURA Atelier',
          category: 'Identidad Visual',
          categoryKey: 'identidadeVisual',
          description: 'Sistema completo de identidad visual, dirección de arte y diseño de empaques para marca de alta perfumería y cosmética.',
          image: '/case-aura-brand.svg',
          tags: ['Branding', 'Identidad Visual', 'Brandbook', 'Packaging Design'],
        },
        {
          id: 'kronos-store',
          title: 'KRONOS Store',
          category: 'E-commerce',
          categoryKey: 'ecommerce',
          description: 'Tienda online de alta conversión con checkout en 1 clic y vitrina interactiva para relojería de precisión.',
          image: '/case-kronos-ecommerce.svg',
          tags: ['Next.js Commerce', 'Shopify Headless', 'Checkout Instantáneo', 'UX/UI'],
        },
      ],
    },
    testimonials: {
      tag: 'Testimonios',
      title: 'LO QUE DICEN SOBRE NOSOTROS',
      titleHighlight: 'NOSOTROS',
      items: [
        {
          badge: 'DESARROLLO WEB',
          text: 'Web Lunar fue responsable del desarrollo front-end de un sitio que hicimos juntos. Implementaron el diseño con absoluta fidelidad, ajustaron los detalles rápidamente y el resultado fue impecable. Muy fácil trabajar con ellos y cumplieron los plazos estrictamente.',
          role: 'Front End UI / UX Developer',
        },
        {
          badge: 'INTEGRACIÓN DE SISTEMAS',
          text: 'Contratamos a Web Lunar para integrar una pasarela de pagos en nuestro sistema. El equipo entregó todo funcionando a la perfección. Respondieron dudas rápido, probaron bien y dejaron la documentación organizada. Trabajo sólido sin dolores de cabeza.',
          role: 'Tech Lead / Director de Proyecto',
        },
        {
          badge: 'ALIANZA ESTRATÉGICA',
          text: 'He seguido a Web Lunar desde sus inicios y su capacidad para resolver desafíos técnicos complejos siempre ha sido sobresaliente. Es un equipo sumamente dedicado, proactivo y rápido en las entregas.',
          role: 'Director de Marketing y Contenidos',
        },
      ],
    },
    faq: {
      tag: 'FAQ',
      title: 'Preguntas frecuentes',
      questions: [
        {
          q: '¿Web Lunar trabaja con clientes de otros países o ciudades?',
          a: '¡Sí! Atendemos clientes en toda América Latina, Europa y Estados Unidos. Todo el proceso es remoto: reuniones por videollamada, revisiones en Figma/GitHub y comunicación ágil por WhatsApp o Slack.',
        },
        {
          q: '¿Con qué tipo de clientes suelen trabajar?',
          a: 'Trabajamos con emprendedores, startups y empresas consolidadas que necesitan presencia digital estratégica. Si buscas una plataforma que convierta y funcione a alta velocidad, somos el socio ideal.',
        },
        {
          q: '¿Cuál es el tiempo promedio de entrega de un proyecto?',
          a: 'Depende del alcance: las landing pages están listas en 7–14 días, sitios corporativos en 3–5 semanas, y tiendas e-commerce o sistemas en 4–8 semanas. El cronograma exacto se define en el kickoff inicial.',
        },
        {
          q: '¿Utilizan WordPress o tecnologías modernas como Next.js?',
          a: 'Ambos. Desarrollamos con WordPress para proyectos que requieren un gestor de contenidos tradicional. Para proyectos que exigen máxima velocidad, escalabilidad y animaciones fluidas, construimos con React, Next.js y Node.js.',
        },
        {
          q: '¿Cómo es el proceso una vez que cerramos el proyecto?',
          a: 'Tras la contratación, realizamos el relevamiento técnico, presentamos la propuesta visual, iteramos juntos y entregamos el despliegue final con soporte posventa para garantizar estabilidad.',
        },
      ],
    },
    blog: {
      tag: 'ARTÍCULOS',
      title: 'Diseño & ingeniería',
      titleHighlight: 'INGENIERÍA',
      subtitle: 'Artículos, guías técnicas y reflexiones sobre software de alto rendimiento, diseño de interfaces y estrategias de conversión.',
      buttonText: 'Ver todos',
      searchPlaceholder: 'Buscar artículos...',
      noResults: 'No se encontraron artículos para tu búsqueda.',
      posts: [
        {
          slug: 'site-lento-encarece-google-ads',
          date: '17 de Dezembro, 2026',
          category: 'Tráfego & Conversão',
          title: 'Site Lento Encarece o Google Ads: Como a Velocidade Reduz o Custo por Clique',
          excerpt: 'Entenda por que páginas demoradas derrubam o Índice de Qualidade no Google Ads, aumentam o custo por clique e desperdiçam verba de campanha no celular.',
          image: '/printvolk.webp',
        },
        {
          slug: 'como-aparecer-no-chatgpt-perplexity-google-ai-overviews-geo',
          date: '21 de Noviembre, 2026',
          category: 'GEO e IA Search',
          title: 'Cómo Hacer Que Tu Empresa Aparezca en ChatGPT, Perplexity y Google AI Overviews (Guía GEO 2026)',
          excerpt: 'Guía práctica de GEO basada en Google Search Central y estudios de citabilidad para posicionar tu sitio y tu marca en ChatGPT, Perplexity y Google AI Overviews.',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80',
        },
        {
          slug: 'seo-programatico-o-que-e-como-escalar-paginas-no-google',
          date: '28 de Octubre, 2026',
          category: 'SEO y Estrategia',
          title: 'Qué es el SEO Programático y Cómo Escalar Cientos de Páginas en Google en 2026',
          excerpt: 'Descubre cómo grandes marcas utilizan el SEO programático con datos dinámicos para dominar búsquedas de cola larga en Google, multiplicar prospectos y cómo aplicarlo a tu negocio.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
        {
          slug: 'velocidade-do-site-e-vendas-por-que-site-lento-perde-dinheiro',
          date: '24 de Octubre, 2026',
          category: 'Rendimiento y Ventas',
          title: 'Velocidad del Sitio y Ventas: Por Qué Cada Segundo Extra Hace Perder Clientes a Tu Empresa',
          excerpt: 'Descubre cómo las Core Web Vitals y la velocidad de carga impactan directamente en la facturación de tu empresa y por qué las páginas que abren en menos de 1 segundo duplican ventas.',
          image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80',
        },
        {
          slug: 'landing-page-que-vende-guia-pratico',
          date: '19 de Octubre, 2026',
          category: 'Conversión y Ventas',
          title: 'Landing Pages que Venden: La Guía Práctica para Convertir Clics en Clientes en 2026',
          excerpt: '¿Por qué tantas páginas atractivas no consiguen clientes? Descubre los 5 elementos esenciales de una landing page de alta conversión para generar solicitudes por WhatsApp todos los días.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'como-escolher-empresa-de-criacao-de-sites',
          date: '15 de Octubre, 2026',
          category: 'Guía de Contratación',
          title: 'Cómo Contratar una Empresa de Creación de Sitios Web en 2026 (Sin Trampas)',
          excerpt: '¿Vas a contratar una agencia de sitios web? Conoce los 5 criterios esenciales para elegir un equipo que entregue velocidad, SEO y ventas.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
        },
        {
          slug: 'como-aparecer-no-google-com-site-novo',
          date: '15 de Octubre, 2026',
          category: 'SEO y Google',
          title: 'Cómo Aparecer en la Primera Página de Google con un Sitio Web Nuevo en 2026',
          excerpt: '¿Creaste un sitio web pero nadie encuentra tu empresa en Google? Mira el paso a paso práctico de SEO para indexar rápido y atraer clientes.',
          image: 'https://images.unsplash.com/photo-1572177812156-58036aae439c?w=600&q=80',
        },
        {
          slug: 'site-com-ia-vs-wordpress-qual-ranqueia-melhor',
          date: '28 de Septiembre, 2026',
          category: 'SEO y Tecnología',
          title: 'Sitio Web con IA vs WordPress: ¿Cuál Posiciona Mejor en Google en 2026?',
          excerpt: 'El análisis definitivo sobre cómo evalúa el algoritmo de Google las plataformas creadas con inteligencia artificial frente a WordPress en 2026.',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80',
        },
        {
          slug: 'quanto-custa-criar-um-site-profissional',
          date: '20 de Septiembre, 2026',
          category: 'Precios y Estrategia',
          title: '¿Cuánto Cuesta Crear un Sitio Web Profesional en 2026? [Guía de Precios]',
          excerpt: 'Conoce los valores reales de desarrollo de landing pages, sitios corporativos y plataformas web a medida en 2026 sin costes ocultos.',
          image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
        },
        {
          slug: 'como-planejar-primeiro-site-profissional',
          date: '12 de Agosto, 2026',
          category: 'Planificación Web',
          title: 'Cómo planificar tu primer sitio web profesional: Guía básica',
          excerpt: 'Del objetivo principal al contenido clave. Lo que necesitas definir antes de lanzar tu negocio en internet.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        },
        {
          slug: 'landing-page-ou-site-institucional',
          date: '08 de Agosto, 2026',
          category: 'Estrategia y Conversión',
          title: '¿Landing Page o Sitio Web Completo? Cuál elegir',
          excerpt: 'Conoce la diferencia fundamental entre una página enfocada en ventas y un sitio institucional con varias páginas.',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
        },
        {
          slug: '3-coisas-essenciais-para-passar-confianca',
          date: '02 de Agosto, 2026',
          category: 'Buenas Prácticas',
          title: '3 elementos clave que todo sitio web nuevo necesita para generar confianza',
          excerpt: 'Diseño ordenado, carga rápida en móviles y botón de WhatsApp visible. Lo básico para empezar con éxito.',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        },
      ],
    },
    contactPage: {
      tag: 'Contacto',
      title: 'Comencemos tu proyecto',
      subtitle: 'Completa el formulario a continuación o envía un mensaje directo para transformar tu idea en un producto digital de alto impacto.',
      formTab: 'Formulario',
      whatsappTab: 'WhatsApp',
      response24h: 'Respuesta en menos de 24 horas',
      response5min: 'Respuesta en menos de 5 minutos',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej: Carlos Mendoza',
      emailLabel: 'Tu Correo',
      emailPlaceholder: 'Ej: contacto@weblunar.com.br',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Ej: Desarrollo de nuevo sistema web',
      typeLabel: 'Tipo de Proyecto',
      projectTypes: ['Landing Page', 'Sitio Institucional', 'E-commerce', 'Sistema Web', 'App Móvil', 'Otro'],
      budgetLabel: 'Presupuesto Estimado',
      budgetRanges: ['A partir de $450', '$800 - $1.5k', '$1.5k - $3k', '$3k+'],
      timelineLabel: 'Plazo Estimado',
      timelineRanges: ['1 a 2 semanas', 'Hasta 1 mes', '1 a 3 meses', 'Flexible'],
      refLabel: 'Enlace de Referencia / Wireframe (Figma, Drive, etc.)',
      refPlaceholder: 'Ej: https://figma.com/... o enlace de Google Drive',
      descLabel: 'Descripción del Proyecto / Detalles',
      descPlaceholder: 'Cuéntanos sobre tus requerimientos, alcance y objetivos...',
      submitButton: 'Enviar Mensaje',
      processing: 'Procesando...',
      successTitle: '¡Transmisión Recibida!',
      successDesc: 'Gracias por ponerte en contacto. Analizaremos los requerimientos de tu proyecto y nos comunicaremos con una propuesta a la brevedad.',
      sendAnother: 'Enviar Otra Solicitud',
      whatsappTitle: 'Chatea por WhatsApp',
      whatsappSubtitle: '¿Prefieres atención inmediata? Habla directamente con nuestros ingenieros y diseñadores para definir el alcance de tu proyecto en tiempo real.',
      whatsappBenefits: [
        'Respuesta rápida en menos de 5 minutos',
        'Atención técnica directa (sin bots)',
        'Definición de alcance y plazos al instante',
      ],
      chatWhatsAppButton: 'Conversar por WhatsApp',
    },
    projectsPage: {
      tag: 'Nuestro Portafolio',
      title: 'Galería de Proyectos',
      subtitle: 'Casos de estudio, plataformas SaaS y soluciones digitales a medida, desarrolladas con los más altos estándares técnicos y visuales.',
      scanning: 'Escaneando portafolio...',
    },
    sobrePage: {
      badge: 'Operaciones y Directrices de Ingeniería',
      title: 'Diseño Claro.',
      titleHighlight: 'Ingeniería Sólida.',
      subtitle: 'Desarrollamos sitios web, sistemas a medida, plataformas SaaS e integraciones para empresas que exigen velocidad, estabilidad y resultados reales.',
      manifestoTag: 'El Manifiesto Corporativo',
      manifestoP1: 'En WEB LUNAR unimos diseño minimalista e ingeniería de software de élite. Desarrollamos sistemas rápidos, modulares y blindados contra picos de tráfico, listos para ',
      manifestoHighlight: 'convertir visitas en facturación predecible.',
      manifestoP2: 'En mercados de alta competencia, la infraestructura tecnológica divide la escala del colapso. Bajo picos severos de tráfico, las plantillas genéricas fallan. En este nivel, milisegundos de latencia destruyen conversiones.',
      ctaButton: 'Solicitar Presupuesto',
      sysMonitor: 'SYS MONITOR',
      latency: 'LATENCY',
      uptime: 'UPTIME',
      ttfb: 'TTFB',
      errors: 'ERRORS',
      throughput: 'THROUGHPUT',
      pillarsTag: 'Arquitectura Web Lunar',
      pillarsTitle: 'Los Cuatro Pilares',
      pillarsSubtitle: 'Principios de ingeniería que rigen cada línea de código que entregamos.',
      pillars: [
        {
          tag: 'Architecture',
          num: '01',
          title: 'Ingeniería Full-Stack Desacoplada',
          desc: 'Separamos la interfaz visual (Front-End) del procesamiento (Back-End). La interfaz corre globalmente en redes ultrarrápidas y los datos sensibles se mantienen aislados y seguros.',
        },
        {
          tag: 'Performance',
          num: '02',
          title: 'Rendimiento Sub-Segundo (Cero Latencia)',
          desc: 'Cada imagen, recurso y consulta se optimiza para que la página abra rápido en cualquier celular.',
        },
        {
          tag: 'Engineering',
          num: '03',
          title: 'Tipado Seguro End-to-End & Escalabilidad',
          desc: 'Código 100% tipado de extremo a extremo que elimina fallos en tiempo de ejecución y permite acoplar nuevos módulos con total estabilidad.',
        },
        {
          tag: 'Quality',
          num: '04',
          title: 'Código Listo para Auditorías de CTOs',
          desc: 'Arquitectura limpia, sin cajas negras ni código confuso. Entregamos infraestructura documentada y lista para auditorías institucionales.',
        },
      ],
      detailTag: 'Ingeniería de Detalle',
      detailTitle: 'Velocidad Brutal. Seguridad Inviolable.',
      detailSubtitle: 'Las interfaces atractivas no sirven de nada si fallan bajo estrés técnico. Nuestro desarrollo garantiza inmunidad contra cuellos de botella y fugas de datos.',
      detailCards: [
        {
          title: 'Analítica Avanzada & Telemetría Privada',
          desc: 'Implementación de rastreadores optimizados que eluden bloqueadores de anuncios sin comprometer la velocidad de carga.',
        },
        {
          title: 'Ecosistemas de Datos de Comportamiento',
          desc: 'Integración profunda con mapas de calor y grabación de sesiones sin sobrecargar el sitio con scripts pesados de terceros.',
        },
        {
          title: 'Seguridad de Datos y Cumplimiento Normativo',
          desc: 'Estructuras desarrolladas con las mejores prácticas de ciberseguridad, validación estricta de formularios y APIs protegidas.',
        },
      ],
      coreStackTag: 'Core Stack',
      coreStackTitle: 'Mural de Autoridad Técnica',
      coreStackSubtitle: 'Para agencias y líderes tecnológicos que inspeccionan nuestra infraestructura, operamos en la vanguardia del software global:',
      hireTag: 'Contratación',
      hireTitle: 'Modelos de Colaboración',
      hireSubtitle: 'No operamos con el formato informal del mercado tradicional de freelancers. WEB LUNAR establece alianzas corporativas estructuradas:',
      hireModels: [
        {
          title: 'Desarrollo de Alcance Cerrado',
          desc: 'Ingeniería de extremo a extremo, desde el diseño de la arquitectura técnica hasta el despliegue final en producción.',
        },
        {
          title: 'Outsourcing y Capacidad Senior Dedicada',
          desc: 'Asignación continua de capacidad técnica senior para agencias de diseño y startups con lanzamientos de alta demanda.',
        },
        {
          title: 'Contratos de Evolución y SLA',
          desc: 'Acuerdos de nivel de servicio mensuales centrados en monitorización activa, optimización de conversión y mejoras de infraestructura.',
        },
      ],
    },
    footer: {
      tagline: 'Creando experiencias digitales memorables y de alto rendimiento.',
      contactTitle: 'Contáctanos',
      allRightsReserved: 'Todos los derechos reservados.',
      privacy: 'PRIVACIDAD',
      terms: 'TÉRMINOS',
    },
  },
};
