import {
  siAstro,
  siBootstrap,
  siCloudflare,
  siCss,
  siDocker,
  siExpo,
  siExpress,
  siFastify,
  siFigma,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siGraphql,
  siHtml5,
  siJavascript,
  siLaravel,
  siLighthouse,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRedis,
  siRust,
  siSocketdotio,
  siSqlite,
  siSvelte,
  siTailwindcss,
  siTypescript,
  siVitest,
  siVuedotjs,
  siZod,
  type SimpleIcon,
} from 'simple-icons';

export interface SkillIconData {
  path: string;
  color: string;
  viewBox?: string;
}

const DARK_HEX_FALLBACK = '#E4E4E7';
const DARK_HEXES = new Set(['000000', '010101', '0A0A0A', '181717', '1C2024']);

function fromSimpleIcon(icon: SimpleIcon, overrideColor?: string): SkillIconData {
  const hex = icon.hex.toUpperCase();
  const color = overrideColor ?? (DARK_HEXES.has(hex) ? DARK_HEX_FALLBACK : `#${hex}`);
  return {
    path: icon.path,
    color,
    viewBox: '0 0 24 24',
  };
}

// Custom crisp 24x24 glyphs for conceptual skills without a single brand icon
const CUSTOM_ICONS: Record<string, SkillIconData> = {
  'ci/cd': {
    path: 'M12 2a3 3 0 0 0-3 3c0 1.3.84 2.4 2 2.82V10H8a3 3 0 0 0-3 3v3.18A3 3 0 0 0 3 19a3 3 0 0 0 3 3 3 3 0 0 0 3-3c0-1.3-.84-2.4-2-2.82V13a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3.18A3 3 0 0 0 15 19a3 3 0 0 0 3 3 3 3 0 0 0 3-3c0-1.3-.84-2.4-2-2.82V13a3 3 0 0 0-3-3h-3V7.82A3 3 0 0 0 15 5a3 3 0 0 0-3-3Z',
    color: '#34D399',
  },
  'seo técnico': {
    path: 'M10.5 3a7.5 7.5 0 1 0 4.65 13.38l4.24 4.24a1 1 0 0 0 1.42-1.42l-4.24-4.24A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z',
    color: '#38BDF8',
  },
  default: {
    path: 'M8.7 16.3 4.4 12l4.3-4.3-1.4-1.4L1.6 12l5.7 5.7 1.4-1.4Zm6.6 0 4.3-4.3-4.3-4.3 1.4-1.4L22.4 12l-5.7 5.7-1.4-1.4Z',
    color: '#34D399',
  },
};

const SKILL_ICON_MAP: Record<string, SkillIconData> = {
  typescript: fromSimpleIcon(siTypescript),
  javascript: fromSimpleIcon(siJavascript),
  'react 19': fromSimpleIcon(siReact),
  'react native': fromSimpleIcon(siReact),
  react: fromSimpleIcon(siReact),
  expo: fromSimpleIcon(siExpo),
  bootstrap: fromSimpleIcon(siBootstrap),
  astro: fromSimpleIcon(siAstro),
  'next.js': fromSimpleIcon(siNextdotjs),
  nextjs: fromSimpleIcon(siNextdotjs),
  vue: fromSimpleIcon(siVuedotjs),
  svelte: fromSimpleIcon(siSvelte),
  'tailwind css': fromSimpleIcon(siTailwindcss),
  tailwindcss: fromSimpleIcon(siTailwindcss),
  'html5 / css3': fromSimpleIcon(siHtml5),
  html5: fromSimpleIcon(siHtml5),
  css3: fromSimpleIcon(siCss),
  'node.js': fromSimpleIcon(siNodedotjs),
  nodejs: fromSimpleIcon(siNodedotjs),
  'express / fastify': fromSimpleIcon(siFastify),
  express: fromSimpleIcon(siExpress),
  fastify: fromSimpleIcon(siFastify),
  'rest & graphql': fromSimpleIcon(siGraphql),
  graphql: fromSimpleIcon(siGraphql),
  python: fromSimpleIcon(siPython),
  websockets: fromSimpleIcon(siSocketdotio),
  zod: fromSimpleIcon(siZod),
  postgresql: fromSimpleIcon(siPostgresql),
  mysql: fromSimpleIcon(siMysql),
  redis: fromSimpleIcon(siRedis),
  mongodb: fromSimpleIcon(siMongodb),
  sqlite: fromSimpleIcon(siSqlite),
  docker: fromSimpleIcon(siDocker),
  'github actions': fromSimpleIcon(siGithubactions),
  'linux / nginx': fromSimpleIcon(siLinux),
  linux: fromSimpleIcon(siLinux),
  nginx: fromSimpleIcon(siNginx),
  cloudflare: fromSimpleIcon(siCloudflare),
  'cloudflare workers': fromSimpleIcon(siCloudflare),
  git: fromSimpleIcon(siGit),
  github: fromSimpleIcon(siGithub),
  postman: fromSimpleIcon(siPostman),
  laravel: fromSimpleIcon(siLaravel),
  'vitest / playwright': fromSimpleIcon(siVitest),
  vitest: fromSimpleIcon(siVitest),
  figma: fromSimpleIcon(siFigma),
  'ci/cd': CUSTOM_ICONS['ci/cd'],
  'web performance': fromSimpleIcon(siLighthouse),
  'seo técnico': CUSTOM_ICONS['seo técnico'],
  'php / laravel': fromSimpleIcon(siLaravel),
  php: fromSimpleIcon(siPhp),
  go: fromSimpleIcon(siGo),
  rust: fromSimpleIcon(siRust),
};

export function getSkillIcon(skillName: string): SkillIconData {
  const normalized = skillName.trim().toLowerCase();
  return SKILL_ICON_MAP[normalized] ?? CUSTOM_ICONS.default;
}
