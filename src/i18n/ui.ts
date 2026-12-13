export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'es';

export const ui = {
  es: {
    meta: {
      titleSuffix: 'Portafolio',
      description:
        'Portafolio de desarrollo de software: proyectos, arquitectura web, experiencia y stack tecnológico.',
    },
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      experience: 'Experiencia',
      stack: 'Stack',
      contact: 'Contacto',
      skipToContent: 'Ir al contenido principal',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Hablemos',
      ctaCv: 'Descargar CV',
      scrollHint: 'Desplaza para explorar',
    },
    about: {
      index: '01',
      label: 'Sobre mí',
      title: 'Ingeniería orientada a producto, claridad y rendimiento.',
      factsTitle: 'Ficha rápida',
    },
    projects: {
      index: '02',
      label: 'Proyectos destacados',
      title: 'Trabajo reciente y casos de estudio.',
      subtitle:
        'Selección de sistemas web, APIs y herramientas diseñadas con foco en mantenibilidad y experiencia de usuario.',
      filters: {
        all: 'Todos',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        backend: 'Backend / APIs',
        tools: 'Herramientas',
      },
      viewCaseStudy: 'Ver caso de estudio',
      liveDemo: 'Demo',
      sourceCode: 'Código',
      empty: 'No hay proyectos en esta categoría todavía.',
      backToProjects: 'Volver a proyectos',
      backToHome: 'Volver al inicio',
      stackUsed: 'Tecnologías utilizadas',
      linksLabel: 'Enlaces del proyecto',
      statusLabels: {
        production: 'En producción',
        'open-source': 'Open Source',
        prototype: 'Prototipo',
      },
    },
    experience: {
      index: '03',
      label: 'Experiencia',
      title: 'Trayectoria profesional.',
      subtitle:
        'Roles recientes construyendo interfaces rápidas, servicios escalables y flujos de entrega confiables.',
    },
    stack: {
      index: '04',
      label: 'Stack y habilidades',
      title: 'Herramientas con las que construyo.',
      subtitle:
        'Tecnologías elegidas por su robustez en producción, tipado fuerte y experiencia de desarrollo.',
    },
    contact: {
      index: '05',
      label: 'Contacto',
      title: '¿Construimos algo juntos?',
      subtitle:
        'Estoy abierto a conversar sobre proyectos, colaboraciones técnicas o nuevas oportunidades.',
      emailButton: 'Enviar correo',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      socialsLabel: 'Encuéntrame en',
    },
    footer: {
      builtWith: 'Construido con Astro, React y Tailwind CSS.',
      rights: 'Todos los derechos reservados.',
    },
    notFound: {
      eyebrow: '404 // No encontrado',
      title: 'Página no encontrada',
      description: 'La ruta que buscas no existe o fue movida.',
      ctaHome: 'Volver al inicio',
    },
  },
  en: {
    meta: {
      titleSuffix: 'Portfolio',
      description:
        'Software engineering portfolio: featured projects, web architecture, experience, and technical stack.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      contact: 'Contact',
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
      ctaCv: 'Download CV',
      scrollHint: 'Scroll to explore',
    },
    about: {
      index: '01',
      label: 'About me',
      title: 'Product-minded engineering built for clarity and speed.',
      factsTitle: 'Quick overview',
    },
    projects: {
      index: '02',
      label: 'Featured projects',
      title: 'Recent work & case studies.',
      subtitle:
        'Selected web systems, APIs, and developer tools built with a focus on maintainability and UX.',
      filters: {
        all: 'All',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        backend: 'Backend / APIs',
        tools: 'Tooling',
      },
      viewCaseStudy: 'Read case study',
      liveDemo: 'Live',
      sourceCode: 'Code',
      empty: 'No projects in this category yet.',
      backToProjects: 'Back to projects',
      backToHome: 'Back to home',
      stackUsed: 'Technologies used',
      linksLabel: 'Project links',
      statusLabels: {
        production: 'Production',
        'open-source': 'Open Source',
        prototype: 'Prototype',
      },
    },
    experience: {
      index: '03',
      label: 'Experience',
      title: 'Career timeline.',
      subtitle:
        'Recent roles shipping fast interfaces, resilient backend services, and reliable delivery pipelines.',
    },
    stack: {
      index: '04',
      label: 'Tech stack & skills',
      title: 'Tools I build with.',
      subtitle:
        'Technologies chosen for production reliability, strong typing, and clean developer ergonomics.',
    },
    contact: {
      index: '05',
      label: 'Contact',
      title: 'Let’s build something together.',
      subtitle:
        'Open to discussing new products, technical collaborations, or engineering opportunities.',
      emailButton: 'Send email',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      socialsLabel: 'Find me on',
    },
    footer: {
      builtWith: 'Built with Astro, React & Tailwind CSS.',
      rights: 'All rights reserved.',
    },
    notFound: {
      eyebrow: '404 // Not Found',
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has been moved.',
      ctaHome: 'Back to home',
    },
  },
} as const;

export function useTranslations(lang: Locale) {
  return ui[lang] ?? ui[defaultLocale];
}

export function getOtherLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}

export function getHomeUrl(lang: Locale): string {
  return lang === 'es' ? '/' : '/en/';
}

export function getProjectUrl(lang: Locale, slug: string): string {
  return lang === 'es' ? `/proyectos/${slug}` : `/en/projects/${slug}`;
}
