export type HighlightIconName =
  | 'calendar'
  | 'sparkles'
  | 'receipt'
  | 'star'
  | 'instagram'
  | 'info';

export type ServiceIconName =
  | 'heart'
  | 'sparkles'
  | 'crown'
  | 'palette'
  | 'brush'
  | 'eye'
  | 'home'
  | 'mirror'
  | 'flower'
  | 'gem';

export type ServiceCategoryKey =
  | 'Todos'
  | 'Maquiagens'
  | 'Penteados'
  | 'Manicure'
  | 'Pedicure'
  | 'Atendimento';

export interface HighlightLinkItem {
  id: string;
  title: string;
  description: string;
  href?: string;
  external?: boolean;
  icon: HighlightIconName;
  unavailableMessage?: string;
}

export interface FeedbackItem {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  icon: ServiceIconName;
  pricePrefix?: string;
  priceLabel: string;
  duration?: string;
  whatsappMessage: string;
}

export interface ServiceCategoryGroup {
  category: Exclude<ServiceCategoryKey, 'Todos'>;
  items: ServiceItem[];
}

export interface ProductionItem {
  id: string;
  imageUrl: string;
  alt: string;
  href: string;
  objectPosition?: 'top' | 'center';
}

export interface ImportantNoticeItem {
  number: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  profile: {
    name: string;
    subtitle: string;
    photoUrl: string;
    photoAlt: string;
    copyrightOwner: string;
  };
  contact: {
    whatsappDisplay: string;
    whatsappUrl: string;
    instagramUrl: string;
    instagramHandle: string;
    primaryCtaTitle: string;
    primaryCtaSubtitle: string;
    primaryWhatsappUrl: string;
  };
  categories: string[];
  highlights: HighlightLinkItem[];
  feedbacksSection: {
    titlePrefix: string;
    titleAccent: string;
    viewAllLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyCtaLabel: string;
    items: FeedbackItem[];
  };
  servicesSection: {
    titlePrefix: string;
    titleAccent: string;
    footerCtaLabel: string;
    filterTabs: ServiceCategoryKey[];
    groups: ServiceCategoryGroup[];
  };
  productionsSection: {
    titlePrefix: string;
    titleAccent: string;
    viewAllLabel: string;
    cardCaption: string;
    items: ProductionItem[];
  };
  noticesSection: {
    titlePrefix: string;
    titleAccent: string;
    items: ImportantNoticeItem[];
  };
  floatingButton: {
    ariaLabel: string;
    href: string;
  };
}

const WHATSAPP_BASE_URL = 'https://wa.me/558699968868';
const INSTAGRAM_URL = 'https://www.instagram.com/studiogabrielles/';

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const siteConfig: SiteConfig = {
  profile: {
    name: 'Studio Gabrielles',
    subtitle: 'especialista em maquiagem e penteado com atendimento em estúdio e a domicílio',
    photoUrl: '/assets/aistudio/foto_perfil_0de98b85.png',
    photoAlt: 'Equipe Studio Gabrielles — Beleza e Estilo',
    copyrightOwner: 'Studio Gabrielles',
  },

  contact: {
    whatsappDisplay: '+55 86 99968-8688',
    whatsappUrl: WHATSAPP_BASE_URL,
    instagramUrl: INSTAGRAM_URL,
    instagramHandle: '@studiogabrielles',
    primaryCtaTitle: 'Agendar meu horário',
    primaryCtaSubtitle: 'Atendimento pelo WhatsApp',
    primaryWhatsappUrl:
      'https://wa.me/558699968868?text=Ol%C3%A1%2C%20Gabrielle!%20Gostaria%20de%20saber%20mais%20sobre%20seus%20servi%C3%A7os%20de%20maquiagem%20e%20penteado.',
  },

  // Mantido vazio para seguir fielmente o layout sem botões horizontais no cabeçalho
  categories: [],

  highlights: [
    {
      id: 'producoes',
      title: 'Minhas produções',
      description: 'Confira os trabalhos realizados',
      href: '#producoes',
      icon: 'sparkles',
    },
    {
      id: 'servicos',
      title: 'Serviços e consulta',
      description: 'Maquiagem, penteados e modalidades',
      href: '#servicos',
      icon: 'receipt',
    },
    {
      id: 'feedbacks',
      title: 'Feedbacks',
      description: 'Veja depoimentos e relatos de clientes',
      href: '#feedbacks',
      icon: 'star',
    },
    {
      id: 'instagram',
      title: 'Instagram oficial',
      description: 'Acompanhe novidades e bastidores',
      href: INSTAGRAM_URL,
      external: true,
      icon: 'instagram',
    },
    {
      id: 'avisos-importantes',
      title: 'Avisos importantes',
      description: 'Orientações de agendamento e atendimento',
      href: '#avisos-importantes',
      icon: 'info',
    },
  ],

  feedbacksSection: {
    titlePrefix: 'Feedback das ',
    titleAccent: 'Clientes',
    viewAllLabel: 'Ver todos',
    emptyTitle: 'Depoimentos reais no Instagram',
    emptyDescription:
      'Este espaço está pronto para receber prints reais de feedbacks das clientes. Enquanto isso, acompanhe o perfil oficial @studiogabrielles.',
    emptyCtaLabel: 'Abrir Instagram',
    // Adicione apenas imagens reais de feedbacks fornecidas pela profissional
    items: [],
  },

  servicesSection: {
    titlePrefix: 'Nossos ',
    titleAccent: 'serviços',
    footerCtaLabel: 'Clique para agendar',
    filterTabs: ['Todos', 'Maquiagens', 'Penteados', 'Manicure', 'Pedicure', 'Atendimento'],
    groups: [
      {
        category: 'Maquiagens',
        items: [
          {
            id: 'maquiagem-social',
            name: 'Maquiagem social',
            icon: 'sparkles',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre maquiagem social.',
          },
          {
            id: 'maquiagem-eventos',
            name: 'Maquiagem para eventos',
            icon: 'eye',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre maquiagem para eventos.',
          },
          {
            id: 'producao-personalizada',
            name: 'Produção personalizada',
            icon: 'palette',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre produção de beleza personalizada.',
          },
        ],
      },
      {
        category: 'Penteados',
        items: [
          {
            id: 'penteado-social',
            name: 'Penteado social',
            icon: 'crown',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre penteado social.',
          },
          {
            id: 'penteado-eventos',
            name: 'Penteado para eventos',
            icon: 'brush',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre penteado para eventos.',
          },
          {
            id: 'producao-combinada',
            name: 'Maquiagem e penteado',
            icon: 'heart',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre produção combinada de maquiagem e penteado.',
          },
        ],
      },
      {
        category: 'Manicure',
        items: [
          {
            id: 'manicure-tradicional',
            name: 'Manicure tradicional',
            icon: 'flower',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre manicure tradicional.',
          },
          {
            id: 'alongamento-unhas',
            name: 'Alongamento de unhas',
            icon: 'gem',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre alongamento de unhas.',
          },
          {
            id: 'francesinha-decoracao',
            name: 'Francesinha e decoração',
            icon: 'sparkles',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre francesinha e decoração de unhas.',
          },
        ],
      },
      {
        category: 'Pedicure',
        items: [
          {
            id: 'pedicure-tradicional',
            name: 'Pedicure tradicional',
            icon: 'flower',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre pedicure tradicional.',
          },
          {
            id: 'manicure-pedicure-combo',
            name: 'Manicure e pedicure',
            icon: 'heart',
            pricePrefix: 'Valores',
            priceLabel: 'Sob consulta',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de informações e valores sobre manicure e pedicure.',
          },
        ],
      },
      {
        category: 'Atendimento',
        items: [
          {
            id: 'atendimento-studio',
            name: 'Atendimento em Studio',
            icon: 'mirror',
            pricePrefix: 'Modalidade',
            priceLabel: 'Consultar',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de consultar o atendimento em studio.',
          },
          {
            id: 'atendimento-domicilio',
            name: 'Atendimento a Domicílio',
            icon: 'home',
            pricePrefix: 'Modalidade',
            priceLabel: 'Consultar',
            whatsappMessage:
              'Olá, Gabrielle! Gostaria de consultar o atendimento a domicílio.',
          },
        ],
      },
    ],
  },

  productionsSection: {
    titlePrefix: 'Minhas ',
    titleAccent: 'produções',
    viewAllLabel: 'Ver todos',
    cardCaption: 'Ver no Instagram',
    items: [
      {
        id: 'prod-04',
        imageUrl: '/assets/aistudio/destaque_04_9ff72c14.jpeg',
        alt: 'Transformação de maquiagem — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-02',
        imageUrl: '/assets/aistudio/destaque_02_75aacd5a.jpeg',
        alt: 'Alinhamento e finalização capilar — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-03',
        imageUrl: '/assets/aistudio/destaque_03_72305ef1.jpeg',
        alt: 'Alongamento de unhas com francesinha delicada e brilho prata',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-01',
        imageUrl: '/assets/aistudio/destaque_01_db14e407.jpeg',
        alt: 'Maquiagem suave iluminada em tons rosados — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-05',
        imageUrl: '/assets/aistudio/destaque_05_e6387ab8.jpeg',
        alt: 'Ondas modeladas em cabelo com mechas iluminadas',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-06',
        imageUrl: '/assets/aistudio/destaque_06_56fc8782.png',
        alt: 'Maquiagem glow em tons rosados com ondas definidas — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'top',
      },
      {
        id: 'prod-07',
        imageUrl: '/assets/aistudio/destaque_07_042fd18d.jpeg',
        alt: 'Transformação de unhas com francesinha — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
      {
        id: 'prod-08',
        imageUrl: '/assets/aistudio/destaque_08_614613cf.jpeg',
        alt: 'Produção completa de maquiagem e cabelo ondulado — antes e depois',
        href: INSTAGRAM_URL,
        objectPosition: 'center',
      },
    ],
  },

  noticesSection: {
    titlePrefix: 'Avisos ',
    titleAccent: 'importantes',
    items: [
      {
        number: '01.',
        title: 'Agendamento',
        description:
          'Consulte a disponibilidade de datas e reserve seu horário diretamente pelo WhatsApp oficial.',
      },
      {
        number: '02.',
        title: 'Sinal de reserva',
        description:
          'Confirme pelo WhatsApp as condições de reserva do seu atendimento antes do fechamento do horário.',
      },
      {
        number: '03.',
        title: 'Acompanhantes',
        description:
          'Para orientações sobre organização do espaço e acompanhantes, consulte no momento do agendamento.',
      },
      {
        number: '04.',
        title: 'Horário de atendimento',
        description:
          'Os atendimentos em estúdio e a domicílio são realizados mediante horário previamente agendado.',
      },
      {
        number: '05.',
        title: 'Atrasos e desistência',
        description:
          'Em caso de imprevisto, atraso ou desistência, entre em contato pelo WhatsApp para consultar as orientações.',
      },
    ],
  },

  floatingButton: {
    ariaLabel: 'Conversar com Studio Gabrielles no WhatsApp',
    href: WHATSAPP_BASE_URL,
  },
};
