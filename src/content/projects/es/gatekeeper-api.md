---
lang: es
projectSlug: gatekeeper-api
title: Gatekeeper Auth & Rate Limiter
summary: Servicio ligero de autenticación JWT, rotación de refresh tokens y limitación de tráfico distribuida para microservicios.
category: backend
year: '2025'
featured: false
order: 3
status: production
metrics: '99.98% uptime en producción'
stack:
  - TypeScript
  - Fastify
  - Redis
  - PostgreSQL
  - Docker
repoUrl: https://github.com/tu-usuario/gatekeeper-api
---

## Contexto y desafío

Centralizar la autenticación y la protección contra abusos de múltiples APIs sin añadir sobrecarga perceptible en cada petición entrante.

## Solución implementada

Microservicio stateless con verificación criptográfica rápida, lista de revocación en Redis con TTL automático y algoritmo sliding-window para rate limiting por IP y por API key.
