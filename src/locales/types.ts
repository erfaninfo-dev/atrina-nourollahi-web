export type Locale = "fa" | "ku" | "en";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  features: string[];
  icon: "megaphone" | "video" | "target" | "pen" | "palette" | "globe";
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  sector?: string;
  current?: boolean;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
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
    about: string;
    experience: string;
    skills: string;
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
    educationTitle: string;
    education: EducationItem[];
    strengthsTitle: string;
    strengths: string[];
    badgeTitle: string;
    badgeSubtitle: string;
    cta: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    sectorLabel: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
    softwareTitle: string;
    software: string[];
    softSkillsTitle: string;
    softSkills: string[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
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
