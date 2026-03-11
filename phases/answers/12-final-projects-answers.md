# Фаза 12 — Шаблон спецификации и чеклист сдачи финального проекта

Ниже — минимальная структура спецификации проекта и подробный чеклист для самопроверки перед сдачей.

---

## 1. Обзор проекта
- Project Title: 
- Short Description: (1-2 предложения описания цели проекта)
- Target Users / Audience:

## 2. Цели и критерии приёма (Goals & Acceptance Criteria)
- Primary Goal (MVP):
- Success Metrics (KPIs):
- Acceptance Criteria (конкретные, проверяемые пункты):
  - Feature X works end-to-end (пример: создание задачи и отображение в списке)
  - Auth protects private routes
  - CI проходит и тесты зелёные

## 3. Технический стек
- Frontend: (например, Next.js / React / Vite)
- Backend: (например, NestJS / Express / Fastify)
- Database: (Postgres / MySQL / SQLite)
- Cache / Jobs: (Redis, BullMQ)
- ORM / DB toolkit: (Prisma / TypeORM / Knex)
- Dev tooling: Node.js, TypeScript, ESLint, Prettier, Husky
- Deployment: Docker Compose / Dockerfile(s), CI (GitHub Actions / GitLab CI)

## 4. MVP-функции (фичи)
- Пользовательская регистрация и аутентификация (JWT / session)
- CRUD для основной сущности (задачи / продукты / метрики)
- Пагинация + фильтрация списка
- Кеширование чтения (cache-aside) для списков
- Background job (уведомления / обработка очереди)
- Basic tests: unit + integration

## 5. Архитектура и компоненты
- Схема high-level архитектуры (описать или приложить диаграмму).
- API boundary: frontend ↔ backend (REST/GraphQL), events (queue/pubsub).

## 6. API-спецификация (пример)
- Auth
  - POST /api/auth/register — регистрация
  - POST /api/auth/login — логин, возвращает токен
- Tasks
  - GET /api/tasks?page=&pageSize=&q= — список задач
  - POST /api/tasks — создать задачу
  - GET /api/tasks/:id — получить задачу
  - PUT /api/tasks/:id — обновить задачу
  - DELETE /api/tasks/:id — удалить задачу

Для каждого endpoint укажите: входные поля, пример запроса/ответа, и код ошибки.

## 7. База данных — схема (пример)
- Таблица `users`:
  - id PK, email unique, passwordHash, createdAt, updatedAt
- Таблица `tasks`:
  - id PK, userId FK -> users.id, title, description, status, dueDate, createdAt, updatedAt

Добавьте индексы, ограничения целостности и миграции.

## 8. Безопасность и аутентификация
- Способы хранения секретов и токенов (env, vault)
- Защита от SQL injection/XSS (ORM + валидация)
- Rate limiting / brute-force protections

## 9. Тестовый план
- Unit tests: покрыть ключевые утилиты и бизнес-логику
- Integration tests: интеграция с БД (использовать тестовую базу или sqlite in-memory)
- E2E tests: основные user flows (create, read, update, delete)
- Coverage target: минимум 70% (на выбор)

## 10. CI / CD
- Workflow steps:
  1. Install deps
  2. Lint (eslint)
  3. Type-check (tsc --noEmit)
  4. Run tests
  5. Build
  6. Optional: publish docker images / deploy

## 11. Docker / локальный запуск
- Provide `Dockerfile` for backend and frontend and a `docker-compose.yml` for local dev.
- Example `docker-compose` services: db (postgres), redis, api, web.

## 12. Инструкции по сдаче (Submission)
- Добавьте в репозиторий README с разделами: Overview, Run locally, Run tests, Env vars, Migrations.
- Укажите шаги: как запустить сервисы через `docker compose up --build` и как выполнить миграции и seed.

---

## Контрольный список перед сдачей (Checklist)
- [ ] Спецификация проекта (`spec.md`) в корне проекта или `docs/`
- [ ] README с шагами запуска и примерами запросов
- [ ] Dockerfile(s) и `docker-compose.yml` для локального запуска
- [ ] CI workflow (`.github/workflows/ci.yml` или эквивалент)
- [ ] Миграции и seed-скрипты (если нужны)
- [ ] Unit и integration тесты, которые проходят локально
- [ ] Postman/Insomnia collection или curl-скрипты для smoke tests
- [ ] Наличие sample data / заполняемого seed-а
- [ ] Код форматирован и lint пройден (`npm run lint` → no errors)
- [ ] Минимальные e2e сценарии проходят (опционально)
- [ ] Скриншоты/Wireframes MVP (если есть)
- [ ] Чеклист принятия (Acceptance Criteria) отмечен по каждому пункту

---

## Полезные шаблоны (копировать):

### Minimal `spec.md` header

- Title: PROJECT NAME
- Author: YOUR NAME
- Date: YYYY-MM-DD
- Status: draft / final

### Quick run commands (README snippet)

```
# dev
docker compose up --build

# run backend tests
pnpm --filter ./backend test

# run migrations
pnpm --filter ./backend prisma migrate deploy
```

---

Если хотите, могу: 1) автоматически сгенерировать `docker-compose.yml` и простые `Dockerfile` для выбранного стека; 2) scaffold-нуть starter репозитории для варианта проекта (Next + Nest + Postgres + Redis). Скажите, какой следующий шаг предпочитаете.
# Фаза 12 — Финальные проекты: шаблоны спецификаций и оценки

Пример спецификации для Fullstack Task Hub (MVP):

- Features:
  - User auth (JWT)
  - Tasks CRUD with pagination
  - Task assignment to users
  - Caching for GET /tasks
  - Background job sending reminder emails (mock)

- Acceptance Criteria:
  - API: все эндпоинты имеют тесты (integration)
  - Frontend: список задач, создание/редактирование, auth flow
  - CI: `build`, `lint`, `test` шаги в workflow
  - Docker: `docker-compose up` запускает приложение + DB + Redis

Checklist сдачи проекта:

1. README с архитектурой и командами запуска
2. Тесты покрывают ключевой функционал
3. CI green
4. Docker-compose работает локально
