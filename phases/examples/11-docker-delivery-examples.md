# Фаза 11 — Docker & Delivery: примеры и задания

Темы: Dockerfile для Node.js, multi-stage builds, docker-compose для dev, CI deployment, image size optimizations.

1) Dockerfile базовый

- Пример multi-stage для Node.js приложения: билд в stage, запуск в slim-образе.

2) docker-compose для dev

- Пример: сервис app, postgres, redis, volume для локального кода и миграций.

3) CI/CD tips

- Пример GitHub Actions workflow для сборки образа и пуша в registry.

Упражнение: создать `Dockerfile` для сервиса Task Hub и `docker-compose.yml` для локальной разработки.

---

Deliverables:

- `phases/answers/11-docker-delivery-answers.md`
