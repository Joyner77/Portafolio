---
lang: es
projectSlug: envcheck-cli
title: EnvCheck CLI
summary: Herramienta de línea de comandos para validar variables de entorno contra esquemas Zod antes de compilar o desplegar.
category: tools
year: "2024"
featured: false
order: 4
status: open-source
metrics: "1.2k+ descargas mensuales"
stack:
  - TypeScript
  - Node.js
  - Zod
repoUrl: https://github.com/tu-usuario/envcheck-cli
---

## Contexto y desafío

Evitar fallos silenciosos en producción provocados por variables `.env` faltantes o mal formateadas entre entornos locales y CI/CD.

## Solución implementada

CLI con cero dependencias pesadas que inspecciona `.env.example`, valida tipos y formatos en milisegundos, y genera reportes claros en terminal o salida JSON para pipelines.
