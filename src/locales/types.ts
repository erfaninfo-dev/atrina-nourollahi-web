export type Locale = "fa" | "en";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  features: string[];
  icon: "building" | "shopping" | "sparkles" | "user" | "layers" | "gauge";
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "ecommerce" | "corporate" | "landing" | "personal";
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  client: string;
  year: string;
  tech: string[];
  highlights: string[];
  accentFrom: string;
  accentTo: string;
  previewUrl: string;
  metrics: { label: string; value: string }[];
}

export interface AdvantageItem {
  title: string;
  description: string;
  icon: "smartphone" | "zap" | "search" | "palette" | "code" | "shield";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  popular?: boolean;
  badge?: string;
  features: string[];
  cta: string;
  serviceValue: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  project: string;
  quote: string;
  rating: number;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    role: string;
    shortName: string;
  };
  nav: {
    home: string;
    services: string;
    portfolio: string;
    process: string;
    pricing: string;
    faq: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    availability: string;
    mockupTitle: string;
    mockupSubtitle: string;
    mockupBadge: string;
    mockupSpeed: string;
    mockupSeo: string;
    mockupResponsive: string;
    metrics: {
      value: string;
      label: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    quote: string;
    highlights: string[];
    badgeTitle: string;
    badgeSubtitle: string;
    cta: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      ecommerce: string;
      corporate: string;
      landing: string;
      personal: string;
    };
    viewDetails: string;
    modal: {
      client: string;
      year: string;
      overview: string;
      keyFeatures: string;
      techStack: string;
      livePreview: string;
      orderSimilar: string;
      close: string;
    };
    items: PortfolioItem[];
  };
  advantages: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: AdvantageItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    tiers: PricingTier[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      budgetLabel: string;
      budgetPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successDesc: string;
      sendAnother: string;
      requiredError: string;
      serviceOptions: { value: string; label: string }[];
      budgetOptions: { value: string; label: string }[];
    };
    direct: {
      title: string;
      subtitle: string;
      responseTime: string;
      channels: {
        id: string;
        label: string;
        value: string;
        href: string;
      }[];
    };
  };
  footer: {
    summary: string;
    quickLinksTitle: string;
    servicesTitle: string;
    connectTitle: string;
    rights: string;
    craftedWith: string;
  };
}
