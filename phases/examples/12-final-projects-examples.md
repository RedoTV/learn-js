# Фаза 12 — Финальные проекты: идеи, спецификации и задачи

Цель: спроектировать и реализовать финальный проект, который объединяет накопленные знания (fullstack, tests, CI, Docker).

Варианты проектов:

1) Fullstack Task Hub
- Stack: Next.js (frontend), NestJS (backend), PostgreSQL, Redis, Docker
- MVP: CRUD tasks, auth, pagination, caching, background job for notifications

2) E-commerce microservice
- Stack: NestJS + Prisma, PostgreSQL, events (RabbitMQ/BullMQ), payments (mock)
- MVP: products, orders, payments flow, inventory decrement with transaction

3) Real-time dashboard
- Stack: Node.js + websockets, Redis pub/sub, lightweight frontend
- MVP: real-time metrics, auth, aggregation endpoints

Checklist для проекта:

- Spec document (features, API, DB schema)
- Minimal MVP wireframe and Acceptance Criteria
- Tests (unit + integration + e2e)
- CI with build/lint/test steps
- Docker/compose for local run

---

Deliverables:

- `phases/answers/12-final-projects-answers.md` с шаблонами спецификаций и контрольным списком сдачи.
