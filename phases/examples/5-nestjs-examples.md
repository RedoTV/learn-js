# Фаза 5 — NestJS: примеры и задания

Темы: модульность, DI, guards, interceptors, pipes, integration с ORM, background jobs.

1) Архитектура модулей

- Пример: `UsersModule`, `AuthModule`, `TasksModule` и их взаимодействие.

Упражнение: спроектировать `AuthModule` с JWT и провайдерами для UserService.

2) Guards / Pipes / Interceptors

- Пример: Guard для проверки JWT, Pipe для валидации DTO, Interceptor для логирования времени выполнения.

Упражнение: реализовать Guard и протестировать его через e2e-тест.

3) Интеграция с ORM (Prisma/TypeORM)

- Пример: модуль базы данных, миграции и использование провайдера `PrismaService`.

Упражнение: создать сущность `task`, миграцию и сервис с CRUD методами.

4) Background jobs и кэширование

- Примеры: интеграция BullMQ для очередей и Redis для кеша.

---

Deliverables:

- `phases/examples/5-nestjs-examples.md`
- `phases/answers/5-nestjs-answers.md`
