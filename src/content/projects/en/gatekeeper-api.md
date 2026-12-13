---
lang: en
projectSlug: gatekeeper-api
title: Gatekeeper Auth & Rate Limiter
summary: Lightweight JWT authentication service with refresh-token rotation and distributed rate limiting for microservices.
category: backend
year: '2025'
featured: false
order: 3
status: production
metrics: '99.98% production uptime'
stack:
  - TypeScript
  - Fastify
  - Redis
  - PostgreSQL
  - Docker
repoUrl: https://github.com/tu-usuario/gatekeeper-api
---

## Context & Challenge

Centralize authentication and abuse protection across multiple downstream APIs without adding noticeable latency to incoming requests.

## Implemented Solution

Built a stateless service with fast cryptographic verification, Redis-backed token revocation lists with automatic TTL, and sliding-window rate limiting per IP and API key.
