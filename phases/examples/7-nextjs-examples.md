# Фаза 7 — Next.js Fullstack: примеры и задания

Темы: App Router vs Pages, data fetching (SSR/SSG/ISR), API routes, middleware, authentication, deployment.

1) App Router vs Pages

- Объяснение различий, сценарии использования, примеры `getServerSideProps` (Pages) и `fetch`/`use` в App Router.

Упражнение: реализовать страницу со списком задач, которая использует SSR в Pages и аналог на App Router.

2) API routes и edge functions

- Пример: `pages/api/tasks.ts` и `app/api/tasks/route.ts` (App Router) — как обрабатывать body и заголовки.

Упражнение: создать API route, который принимает POST и сохраняет в in-memory store (для локального теста).

3) Authentication

- Примеры: cookie-based session, JWT, NextAuth integration.

Упражнение: подключить NextAuth с провайдером credentials и настроить защиту страницы `/dashboard`.

4) Data fetching patterns и кеширование

- Разбор: client-side fetch, Server Components, caching (revalidate), SWR/React Query.

Упражнение: реализовать incremental static regeneration (ISR) для страницы продуктов.

5) Deployment (Vercel / Docker)

- Короткий walkthrough по деплою на Vercel и рекомендациям для Docker.

---

Deliverables:

- `phases/answers/7-nextjs-answers.md` с подсказками и проверками.
