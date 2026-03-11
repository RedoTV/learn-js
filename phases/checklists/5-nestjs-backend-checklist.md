# Фаза 5. NestJS Backend checklist

1. Создай проект `projects/backend/nest-api`.
2. Подними модули `auth`, `users`, `health`, `config`.
3. Настрой global validation pipe.
4. Сделай `POST /auth/register`.
5. Сделай `POST /auth/login`.
6. Сделай JWT auth.
7. Добавь guard для защищенных маршрутов.
8. Сделай CRUD для users.
9. Добавь DTO для create и update.
10. Подключи PostgreSQL.
11. Выбери Prisma, TypeORM или Drizzle.
12. Создай миграции.
13. Добавь Redis.
14. Кэшируй `GET /users/:id`.
15. После `PATCH /users/:id` сбрасывай кэш.
16. Подключи Swagger.
17. Сделай хотя бы пару тестов на auth и users.
18. Убедись, что контроллеры не раздуты бизнес-логикой.
