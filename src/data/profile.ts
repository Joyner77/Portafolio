import type { Locale } from '../i18n/ui';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ExperienceItem {
  period: LocalizedText;
  role: LocalizedText;
  company: string;
  companyUrl?: string;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: {
    es: string[];
    en: string[];
  };
  stack: string[];
}

export interface SkillGroup {
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'x' | 'website';
  label: string;
  handle: string;
  url: string;
}

/**
 * EDITAR AQUÍ: Configura tu información personal, experiencia, stack y enlaces.
 * Todo el portafolio lee sus datos desde este archivo y desde `src/content/projects/`.
 */
export const PROFILE = {
  // Identidad básica
  name: 'Joyner Castellanos',
  monogram: 'JC',
  handle: '@joyner77',
  email: 'hola@tudominio.com',
  cvUrl: '', // Ejemplo: '/cv.pdf' (coloca el archivo en public/cv.pdf y se mostrará el botón)

  // Estado de disponibilidad
  availability: {
    isAvailable: true,
    label: {
      es: 'Disponible para nuevos proyectos',
      en: 'Available for new projects',
    },
  },

  // Hero principal
  hero: {
    role: {
      es: 'Ingeniero de Software Full-Stack',
      en: 'Full-Stack Software Engineer',
    },
    headline: {
      es: 'Diseño y construyo productos web rápidos, escalables y bien estructurados.',
      en: 'I design and engineer fast, scalable, and thoughtfully structured web products.',
    },
    summary: {
      es: 'Especializado en arquitecturas modernas con TypeScript, React, Astro y servicios backend confiables. Transformo ideas complejas en interfaces claras y código mantenible.',
      en: 'Focused on modern architectures with TypeScript, React, Astro, and reliable backend services. Turning complex problems into clear interfaces and maintainable code.',
    },
  },

  // Sección Sobre mí
  about: {
    paragraphs: {
      es: [
        'Combino criterio de diseño técnico con fundamentos sólidos de ingeniería para crear aplicaciones que se sienten rápidas desde el primer milisegundo.',
        'Me interesa especialmente la arquitectura frontend, el rendimiento web, el diseño de APIs limpias y la automatización de flujos de trabajo que permiten a los equipos iterar con confianza.',
      ],
      en: [
        'I combine technical product judgment with solid engineering fundamentals to build applications that feel fast from the very first millisecond.',
        'I care deeply about frontend architecture, web performance, clean API design, and workflow automation that lets teams ship with confidence.',
      ],
    },
    facts: [
      {
        label: { es: 'Ubicación', en: 'Location' },
        value: { es: 'Remoto / Tu Ciudad', en: 'Remote / Your City' },
      },
      {
        label: { es: 'Enfoque', en: 'Focus' },
        value: { es: 'Web Apps, APIs & DX', en: 'Web Apps, APIs & DX' },
      },
      {
        label: { es: 'Idiomas', en: 'Languages' },
        value: { es: 'Español (Nativo), Inglés (B2/C1)', en: 'Spanish (Native), English (Fluent)' },
      },
      {
        label: { es: 'Experiencia', en: 'Experience' },
        value: { es: '4+ años construyendo software', en: '4+ years shipping software' },
      },
    ],
  },

  // Sección Experiencia / Trayectoria
  experience: [
    {
      period: { es: '2024 — Presente', en: '2024 — Present' },
      role: { es: 'Senior Frontend / Full-Stack Developer', en: 'Senior Frontend / Full-Stack Developer' },
      company: 'Acme Tech Studio',
      companyUrl: 'https://example.com',
      location: { es: 'Remoto', en: 'Remote' },
      summary: {
        es: 'Liderazgo técnico de la plataforma web principal y arquitectura del sistema de diseño compartido entre múltiples productos.',
        en: 'Technical lead for the core web platform and shared design system architecture across multiple products.',
      },
      highlights: {
        es: [
          'Reduje el tiempo de carga inicial en un 42% migrando vistas estáticas a Astro y optimizando la hidratación parcial.',
          'Diseñé una librería de componentes accesibles con TypeScript y Tailwind CSS utilizada por 4 equipos.',
          'Integré pruebas automatizadas y pipelines CI/CD que redujeron regresiones en producción.',
        ],
        en: [
          'Cut initial load time by 42% by migrating static views to Astro with partial hydration.',
          'Architected an accessible TypeScript + Tailwind CSS component library adopted by 4 product teams.',
          'Established automated testing and CI/CD pipelines to prevent production regressions.',
        ],
      },
      stack: ['TypeScript', 'React', 'Astro', 'Node.js', 'PostgreSQL'],
    },
    {
      period: { es: '2022 — 2024', en: '2022 — 2024' },
      role: { es: 'Full-Stack Developer', en: 'Full-Stack Developer' },
      company: 'Nova Digital Labs',
      location: { es: 'Híbrido', en: 'Hybrid' },
      summary: {
        es: 'Desarrollo de aplicaciones SaaS B2B, paneles analíticos en tiempo real e integraciones con pasarelas de pago.',
        en: 'Built B2B SaaS applications, real-time analytics dashboards, and payment gateway integrations.',
      },
      highlights: {
        es: [
          'Implementé APIs REST y GraphQL con autenticación basada en roles y caché en Redis.',
          'Creé dashboards interactivos capaces de renderizar decenas de miles de registros sin pérdida de fluidez.',
        ],
        en: [
          'Built REST and GraphQL APIs with role-based access control and Redis caching.',
          'Delivered interactive dashboards handling tens of thousands of records smoothly.',
        ],
      },
      stack: ['React', 'Next.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
      period: { es: '2020 — 2022', en: '2020 — 2022' },
      role: { es: 'Frontend Developer', en: 'Frontend Developer' },
      company: 'Freelance & Consultoría',
      location: { es: 'Remoto', en: 'Remote' },
      summary: {
        es: 'Diseño y desarrollo de sitios web corporativos, tiendas en línea y herramientas internas a medida para clientes internacionales.',
        en: 'Designed and developed custom marketing sites, e-commerce storefronts, and internal tools for international clients.',
      },
      highlights: {
        es: [
          'Entregué más de 10 proyectos web con puntuaciones superiores a 95 en Lighthouse Performance y SEO.',
        ],
        en: [
          'Shipped 10+ client web projects scoring 95+ across Lighthouse Performance and SEO audits.',
        ],
      },
      stack: ['JavaScript', 'TypeScript', 'Tailwind CSS', 'PHP / Laravel', 'MySQL'],
    },
  ] satisfies ExperienceItem[],

  // Sección Stack / Habilidades
  skillGroups: [
    {
      title: { es: 'Frontend & UI', en: 'Frontend & UI' },
      description: {
        es: 'Interfaces rápidas, accesibles y con tipado estricto.',
        en: 'Fast, accessible, and strictly typed user interfaces.',
      },
      items: ['TypeScript', 'React 19', 'Astro', 'Next.js', 'Tailwind CSS', 'HTML5 / CSS3'],
    },
    {
      title: { es: 'Backend & APIs', en: 'Backend & APIs' },
      description: {
        es: 'Servicios resilientes, autenticación y lógica de negocio limpia.',
        en: 'Resilient services, authentication, and clean domain logic.',
      },
      items: ['Node.js', 'Express / Fastify', 'REST & GraphQL', 'Python', 'WebSockets', 'Zod'],
    },
    {
      title: { es: 'Datos & Infraestructura', en: 'Data & Infrastructure' },
      description: {
        es: 'Persistencia confiable, contenedores y despliegue continuo.',
        en: 'Reliable persistence, containers, and continuous deployment.',
      },
      items: ['PostgreSQL', 'MySQL', 'Redis', 'Docker', 'GitHub Actions', 'Linux / Nginx'],
    },
    {
      title: { es: 'Calidad & Flujo', en: 'Quality & Workflow' },
      description: {
        es: 'Pruebas, observabilidad y herramientas para entregar sin fricción.',
        en: 'Testing, observability, and tooling for frictionless delivery.',
      },
      items: ['Git', 'Vitest / Playwright', 'Figma', 'CI/CD', 'Web Performance', 'SEO Técnico'],
    },
  ] satisfies SkillGroup[],

  // Redes sociales
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/Joyner77',
      url: 'https://github.com/Joyner77',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/tu-usuario',
      url: 'https://linkedin.com/',
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@tu_usuario',
      url: 'https://x.com/',
    },
  ] satisfies SocialLink[],
};

export function pickText(text: LocalizedText, lang: Locale): string {
  return text[lang];
}
