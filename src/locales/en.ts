import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Atrina Nourollahi | Bespoke Modern Web Design & Development",
    description:
      "Minimal, ultra-fast, and conversion-focused web design for businesses, e-commerce stores, landing pages, portfolios, and custom web apps by Atrina Nourollahi.",
  },
  brand: {
    name: "Atrina Nourollahi",
    role: "Web Designer & Developer",
    shortName: "Atrina",
  },
  nav: {
    home: "Home",
    services: "Services",
    portfolio: "Portfolio",
    process: "Process",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    cta: "Start a Project",
  },
  hero: {
    badge: "Independent Web Designer",
    titleLine1: "Clean, Fast &",
    titleHighlight: "Thoughtful Websites",
    titleLine2: "Built for Real Businesses",
    subtitle:
      "I’m Atrina Nourollahi. Whether you need a corporate website, an online store, a campaign landing page, or a personal portfolio, I design and build custom websites that look refined and work effortlessly on every screen.",
    primaryCta: "Start a Conversation",
    secondaryCta: "Selected Works",
    availability: "Currently booking projects for this month",
    mockupTitle: "Atrina Nourollahi",
    mockupSubtitle: "Web Design & Front-End Development",
    mockupBadge: "Bespoke Design",
    mockupSpeed: "Fast Loading",
    mockupSeo: "Clean SEO",
    mockupResponsive: "Fully Responsive",
    metrics: [
      { value: "40+", label: "Websites Designed & Launched" },
      { value: "100%", label: "Mobile & Tablet Friendly" },
      { value: "4 Yrs", label: "Focused Web Design Experience" },
      { value: "Direct", label: "Hands-On Support After Launch" },
    ],
  },
  services: {
    eyebrow: "Web Design Services",
    title: "Tailored Websites Built for Every Business Goal",
    subtitle:
      "Every brand deserves a distinct digital presence. Each project is custom-designed with clean code, refined aesthetics, and measurable business impact.",
    items: [
      {
        id: "corporate",
        title: "Corporate & Business Websites",
        description:
          "Present your company, services, and credibility with an authoritative, modern design engineered to win high-value clients.",
        tag: "Business Ready",
        features: ["Custom Brand-Aligned UI", "Effortless Content Management", "Enterprise SEO Structure"],
        icon: "building",
      },
      {
        id: "ecommerce",
        title: "E-Commerce & Online Stores",
        description:
          "Fast, frictionless online stores with intuitive product discovery, smooth checkout flows, and seamless payment integration.",
        tag: "Sales Focused",
        features: ["High-Converting Checkout", "Payment & Inventory Ready", "Smart Search & Filters"],
        icon: "shopping",
      },
      {
        id: "landing",
        title: "High-Converting Landing Pages",
        description:
          "Purpose-built campaign and product launch pages designed with persuasive hierarchy to maximize leads and ROI.",
        tag: "Max Conversion",
        features: ["Conversion-First Layout", "Instant Page Loads", "Smart Lead Capture Forms"],
        icon: "sparkles",
      },
      {
        id: "personal",
        title: "Personal & Portfolio Websites",
        description:
          "Minimal, refined digital showcases for executives, doctors, architects, educators, and creators building a memorable personal brand.",
        tag: "Personal Brand",
        features: ["Editorial Bio & Credentials", "Interactive Work Showcase", "Online Booking Integration"],
        icon: "user",
      },
      {
        id: "webapp",
        title: "Custom Web Applications",
        description:
          "Scalable web apps, client portals, and dashboards engineered with Next.js and TypeScript tailored to your exact workflow.",
        tag: "Modern Stack",
        features: ["Scalable Architecture", "Secure Authentication", "Seamless API Integrations"],
        icon: "layers",
      },
      {
        id: "redesign",
        title: "UI/UX Redesign & SEO Optimization",
        description:
          "Transform outdated or slow websites into sleek, responsive, search-engine-friendly experiences that outperform competitors.",
        tag: "Growth Upgrade",
        features: ["Core Web Vitals Boost", "Modern Minimal Redesign", "Technical SEO Overhaul"],
        icon: "gauge",
      },
    ],
  },
  about: {
    eyebrow: "Meet the Founder & Designer",
    title: "Atrina Nourollahi — Crafting Digital Presence That Lasts",
    lead: "I believe a great website is far more than code and visuals—it’s the flagship of your brand’s credibility and your strongest growth engine.",
    body: "Every website I create begins with understanding your business goals, translating them into a clean, bespoke minimal interface, and engineering it with modern Next.js architecture for effortless speed, responsiveness, and search visibility.",
    quote: "Intentional minimalism, blazing speed, and refined detail—my three non-negotiables in every build.",
    highlights: [
      "100% custom-crafted UI/UX tailored to your brand—never generic templates",
      "Direct, transparent collaboration from initial discovery to final launch",
      "Built mobile-first with Core Web Vitals performance and technical SEO",
    ],
    badgeTitle: "Founder-Led Studio",
    badgeSubtitle: "Next.js • UI/UX • SEO",
    cta: "Book a Consultation with Atrina",
  },
  portfolio: {
    eyebrow: "Selected Works",
    title: "Crafted Projects & Digital Experiences",
    subtitle:
      "A curated selection of websites combining minimal white-and-violet elegance, smooth UX, and modern engineering.",
    filters: {
      all: "All Projects",
      ecommerce: "E-Commerce",
      corporate: "Corporate",
      landing: "Landing Page",
      personal: "Personal",
    },
    viewDetails: "View Case Study",
    modal: {
      client: "Client",
      year: "Year",
      overview: "Project Overview",
      keyFeatures: "Key Highlights",
      techStack: "Tech Stack",
      livePreview: "Request Live Demo",
      orderSimilar: "Order Similar Project",
      close: "Close",
    },
    items: [
      {
        id: "velora-store",
        title: "Velora Luxury Online Store",
        category: "ecommerce",
        categoryLabel: "E-Commerce",
        shortDesc: "Minimalist fragrance & accessories store with instant filtering and effortless checkout.",
        fullDesc:
          "Designed and built a refined e-commerce storefront focused on editorial product presentation, slide-over cart UX, and a streamlined two-step checkout.",
        client: "Velora Studio",
        year: "2025",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        highlights: [
          "64% increase in checkout completion rate",
          "0.8s mobile load time with optimized assets",
          "Custom product cards & interactive zoom gallery",
        ],
        accentFrom: "#7C3AED",
        accentTo: "#C084FC",
        previewUrl: "#contact",
        metrics: [
          { label: "Sales Lift", value: "+64%" },
          { label: "Speed Score", value: "99" },
        ],
      },
      {
        id: "avand-arch",
        title: "Avand Architecture Studio",
        category: "corporate",
        categoryLabel: "Corporate",
        shortDesc: "Bilingual corporate platform showcasing architectural and interior design masterpieces.",
        fullDesc:
          "A fully bilingual (FA/EN) studio website with editorial typography, filterable project archives, and fluid scroll interactions.",
        client: "Avand Architects",
        year: "2025",
        tech: ["Next.js", "i18n", "Tailwind CSS", "Technical SEO"],
        highlights: [
          "Seamless RTL Persian & LTR English experience",
          "Curated architectural portfolio with smart categories",
          "Custom project consultation intake flow",
        ],
        accentFrom: "#6D28D9",
        accentTo: "#818CF8",
        previewUrl: "#contact",
        metrics: [
          { label: "Lead Growth", value: "3.2x" },
          { label: "SEO Score", value: "100" },
        ],
      },
      {
        id: "nova-saas",
        title: "Nova FinTech Launch Page",
        category: "landing",
        categoryLabel: "Landing Page",
        shortDesc: "High-converting product landing page for a modern personal finance web app.",
        fullDesc:
          "Built a crisp, persuasive landing page with interactive pricing comparisons, micro-animations, and frictionless onboarding CTAs.",
        client: "Nova FinTech",
        year: "2026",
        tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
        highlights: [
          "11.4% visitor-to-signup conversion rate",
          "Pixel-perfect across mobile, tablet, and desktop",
          "Analytics & campaign attribution ready",
        ],
        accentFrom: "#9333EA",
        accentTo: "#A855F7",
        previewUrl: "#contact",
        metrics: [
          { label: "Conversion", value: "11.4%" },
          { label: "Load Time", value: "0.6s" },
        ],
      },
      {
        id: "dr-sara-clinic",
        title: "Dr. Sara Rad Personal Clinic",
        category: "personal",
        categoryLabel: "Personal",
        shortDesc: "Calm, minimal personal website with specialist bio, articles, and online booking.",
        fullDesc:
          "Crafted a serene personal brand website featuring effortless mobile appointment booking, SEO-optimized medical articles, and clear service guides.",
        client: "Dr. Rad Clinic",
        year: "2026",
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Booking UI"],
        highlights: [
          "70% reduction in repetitive phone bookings",
          "Page-one Google rankings for 5 specialty keywords",
          "Accessible, intuitive UI for all age groups",
        ],
        accentFrom: "#7E22CE",
        accentTo: "#DDD6FE",
        previewUrl: "#contact",
        metrics: [
          { label: "Bookings", value: "240+" },
          { label: "Rating", value: "4.9/5" },
        ],
      },
    ],
  },
  advantages: {
    eyebrow: "Why Choose Atrina?",
    title: "Craftsmanship That Goes Beyond Visuals",
    subtitle:
      "Every website is engineered as a fast, scalable business asset designed to earn trust and drive consistent growth.",
    items: [
      {
        title: "100% Responsive Everywhere",
        description:
          "Flawless layouts across smartphones, tablets, laptops, and ultrawide screens—built mobile-first from day one.",
        icon: "smartphone",
      },
      {
        title: "Ultra-Fast Next.js Performance",
        description:
          "Modern static and server rendering for instant page loads and top green Core Web Vitals scores.",
        icon: "zap",
      },
      {
        title: "Technical SEO Foundation",
        description:
          "Clean semantic HTML, structured metadata, fast rendering, and crawlable architecture built for Google rankings.",
        icon: "search",
      },
      {
        title: "Bespoke Minimal UI/UX",
        description:
          "Zero generic templates—clean visual hierarchy, generous whitespace, and a signature aesthetic tailored to your brand.",
        icon: "palette",
      },
      {
        title: "Clean, Scalable Codebase",
        description:
          "Modular TypeScript components that make future updates, features, and integrations effortless.",
        icon: "code",
      },
      {
        title: "Reliable Post-Launch Support",
        description:
          "From launch walkthroughs to ongoing technical care, you have a dedicated partner long after going live.",
        icon: "shield",
      },
    ],
  },
  process: {
    eyebrow: "How We Work",
    title: "From Vision to Launch in 4 Clear Steps",
    subtitle:
      "A transparent, structured workflow so you always know what’s happening and what comes next.",
    steps: [
      {
        step: "01",
        title: "Discovery & Strategy",
        description:
          "We define your goals, audience, required features, and a clear timeline with transparent pricing.",
        duration: "1–2 Days",
      },
      {
        step: "02",
        title: "UI/UX Design",
        description:
          "Crafting the visual direction, layout wireframes, and interactive preview for your approval before development.",
        duration: "3–5 Days",
      },
      {
        step: "03",
        title: "Development & Optimization",
        description:
          "Building with Next.js & Tailwind CSS, perfecting responsive details, animations, speed, and technical SEO.",
        duration: "5–10 Days",
      },
      {
        step: "04",
        title: "Testing, Launch & Support",
        description:
          "Cross-device QA, domain & hosting setup, handover walkthrough, and dedicated post-launch support.",
        duration: "Go Live",
      },
    ],
  },
  pricing: {
    eyebrow: "Packages & Pricing",
    title: "Transparent Plans for Every Stage of Growth",
    subtitle:
      "Choose a package that fits your needs, or request a tailored quote for custom web applications and features.",
    note: "Flexible milestone payments and full feature customization are available on every plan.",
    tiers: [
      {
        id: "starter",
        name: "Starter / Landing Page",
        subtitle: "Ideal for personal brands, service showcases, and ad campaigns",
        price: "$390",
        unit: "starting from",
        features: [
          "Bespoke minimal single-page or up to 3 pages",
          "100% responsive across mobile & desktop",
          "Contact form + WhatsApp / Telegram integration",
          "Speed optimization & foundational SEO",
          "Fast 5–7 business days turnaround",
          "1 month complimentary technical support",
        ],
        cta: "Choose Starter",
        serviceValue: "landing",
      },
      {
        id: "business",
        name: "Business / Corporate",
        subtitle: "Best choice for companies, studios, clinics, and growing brands",
        price: "$790",
        unit: "starting from",
        popular: true,
        badge: "Most Popular",
        features: [
          "Custom-designed website up to 10 pages",
          "Optional bilingual support (FA & EN)",
          "Portfolio, blog & advanced inquiry forms",
          "Built with Next.js for 95+ speed scores",
          "Full technical SEO + Google Search Console setup",
          "3 months technical support & handover guide",
        ],
        cta: "Order Business Plan",
        serviceValue: "corporate",
      },
      {
        id: "pro",
        name: "E-Commerce / Custom Pro",
        subtitle: "Built for full-featured online stores and custom web applications",
        price: "Custom",
        unit: "tailored quote",
        features: [
          "Complete online store with cart & payment gateway",
          "Admin dashboard for products, orders & customers",
          "Smart filtering, search & discount codes",
          "Bespoke UI/UX & fluid Framer Motion interactions",
          "High security, backups & scalable architecture",
          "6 months priority technical support",
        ],
        cta: "Request Custom Quote",
        serviceValue: "ecommerce",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Testimonials",
    title: "Trusted by Founders, Studios & Professionals",
    subtitle: "What clients say about working with Atrina Nourollahi.",
    items: [
      {
        name: "Pouya Karimi",
        role: "CEO, Avand Architecture",
        project: "Bilingual Corporate Website",
        quote:
          "Atrina’s eye for minimal design and technical precision is unmatched. Our new bilingual website looks extraordinary and more than tripled our inbound client inquiries.",
        rating: 5,
        initials: "PK",
      },
      {
        name: "Negin Sharifi",
        role: "Founder, Velora Studio",
        project: "Custom E-Commerce Store",
        quote:
          "Our old store was slow and caused cart abandonment. Since launching our new Next.js storefront with Atrina, the shopping experience feels effortless and sales surged immediately.",
        rating: 5,
        initials: "NS",
      },
      {
        name: "Dr. Sara Rad",
        role: "Dermatologist & Clinic Director",
        project: "Personal Website & Booking",
        quote:
          "Professional communication, on-time delivery, and genuinely caring support. Patients love how easy it is to book on mobile, and the site reflects the exact calm elegance of our clinic.",
        rating: 5,
        initials: "SR",
      },
    ],
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    title: "Everything You Need to Know",
    subtitle: "Have a specific question about your project? Reach out anytime via the form below.",
    items: [
      {
        question: "How long does it take to design and launch a website?",
        answer:
          "Landing pages and personal websites typically take 5–10 business days, corporate websites around 2 weeks, and e-commerce or custom web apps 3–5 weeks. You receive a clear schedule before we begin.",
      },
      {
        question: "Will my website look great on mobile and tablet devices?",
        answer:
          "Absolutely. Every website is designed mobile-first and carefully tested across phones, tablets, laptops, and large monitors for a crisp, responsive experience.",
      },
      {
        question: "Can you build a bilingual (Persian & English) website?",
        answer:
          "Yes! Just like this website, I build seamless bilingual and multilingual websites with proper RTL/LTR layouts, dedicated typography, and localized SEO for each language.",
      },
      {
        question: "Do you help with domain, hosting, and deployment?",
        answer:
          "Yes—I guide you through choosing a domain and fast hosting/cloud deployment (such as Vercel or VPS) and handle full setup including SSL security.",
      },
      {
        question: "Are your websites optimized for Google SEO?",
        answer:
          "Yes. Every site includes clean semantic HTML, fast Core Web Vitals performance, proper meta tags, OpenGraph data, sitemaps, and SEO-friendly URLs from launch day.",
      },
      {
        question: "What happens after the website is launched?",
        answer:
          "Every package includes complimentary post-launch support and a walkthrough so you feel confident managing your site. I’m also available for ongoing updates and future feature expansions.",
      },
    ],
  },
  contact: {
    eyebrow: "Start Your Project",
    title: "Ready to Build Your Next Website?",
    subtitle:
      "Tell me about your vision and goals. I’ll get back to you within 24 hours with a free consultation and clear proposal.",
    form: {
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Alex Morgan",
      contactLabel: "Email or Phone Number",
      contactPlaceholder: "e.g., alex@company.com or +98 912...",
      serviceLabel: "Website Type",
      servicePlaceholder: "Select website type...",
      budgetLabel: "Estimated Budget",
      budgetPlaceholder: "Select budget range...",
      messageLabel: "Project Details",
      messagePlaceholder:
        "Share a bit about your business, key features you need, or websites you admire...",
      submit: "Send Inquiry & Request Consultation",
      submitting: "Sending...",
      successTitle: "Your inquiry has been received!",
      successDesc:
        "Thank you for reaching out. I’ve received your project details and will contact you shortly to schedule your free consultation.",
      sendAnother: "Send Another Inquiry",
      requiredError: "Please fill in your name, contact info, and website type.",
      serviceOptions: [
        { value: "corporate", label: "Corporate & Business Website" },
        { value: "ecommerce", label: "E-Commerce / Online Store" },
        { value: "landing", label: "High-Converting Landing Page" },
        { value: "personal", label: "Personal & Portfolio Website" },
        { value: "webapp", label: "Custom Web Application" },
        { value: "redesign", label: "UI/UX Redesign & SEO Optimization" },
      ],
      budgetOptions: [
        { value: "under-15", label: "$350 – $600" },
        { value: "15-30", label: "$600 – $1,200" },
        { value: "30-60", label: "$1,200 – $2,500" },
        { value: "custom", label: "Custom / Need an Estimate" },
      ],
    },
    direct: {
      title: "Direct Contact",
      subtitle: "Prefer a quick chat? Reach out directly on your favorite platform.",
      responseTime: "Average response time: under 2 hours on business days",
      channels: [
        {
          id: "whatsapp",
          label: "WhatsApp",
          value: "+98 912 000 0000",
          href: "https://wa.me/989120000000",
        },
        {
          id: "telegram",
          label: "Telegram",
          value: "@atrina_web",
          href: "https://t.me/atrina_web",
        },
        {
          id: "instagram",
          label: "Instagram",
          value: "@atrina.nourollahi",
          href: "https://instagram.com/atrina.nourollahi",
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "Atrina Nourollahi",
          href: "https://linkedin.com",
        },
        {
          id: "email",
          label: "Email",
          value: "hello@atrinanourollahi.com",
          href: "mailto:hello@atrinanourollahi.com",
        },
      ],
    },
  },
  footer: {
    summary:
      "Independent web design and development for businesses, online stores, and personal brands.",
    quickLinksTitle: "Navigation",
    servicesTitle: "Services",
    connectTitle: "Connect",
    rights: "© 2026 Atrina Nourollahi. All rights reserved.",
    craftedWith: "Independent Web Design Studio",
  },
};
