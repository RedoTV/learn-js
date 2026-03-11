# Фаза 4 — Express & Fastify: примеры и задания

Развёрнутые темы: middleware, request lifecycle, validation (Joi/zod/ajv), Fastify схемы, hooks и плагины, performance сравнения.

1) Express — middleware и error handling

- Пример: последовательность middleware, error-first handlers, и централизованный обработчик ошибок.

Упражнение: реализовать middleware для логирования и для проверки заголовка `X-Request-Id`.

2) Валидация входящих данных

- Пример с `zod`/`joi` на Express: написать middleware-валидатор.

Упражнение: валидировать payload для `POST /users`.

3) Fastify — схемы и сериализация

- Пример: регистрировать схемы через `fastify.addSchema` и использовать `reply.send` с сериализацией.

Упражнение: переписать критический маршрут из Express на Fastify и замерить производительность (ab или autocannon).

4) Plugins и декомпозиция

- Пример: создать плагин для авторизации и подключать его как `fastify.register(require('./auth'))`.

5) Тестирование API

- Используйте `supertest` с Express или `light-my-request` с Fastify для unit-тестов.

---

Deliverables:

- `phases/examples/4-express-fastify-examples.md`
- `phases/answers/4-express-fastify-answers.md`
