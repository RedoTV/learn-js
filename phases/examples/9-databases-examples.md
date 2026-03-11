# Фаза 9 — Databases & Redis: примеры и задания

Темы: реляционные vs NoSQL, миграции, индексы, кеширование, transactions, Redis patterns (cache-aside, pub/sub).

1) Миграции и схема

- Пример: Prisma schema и миграция, seed script.

Упражнение: создать миграцию для таблицы `products` и seed с 10 записями.

2) Индексы и производительность

- Примеры: анализ простых запросов, explain план, когда добавлять индекс.

3) Redis patterns

- Примеры: cache-aside, write-through, pub/sub для нотификаций.

Упражнение: реализовать кеширование результата дорогостоящего запроса через Redis (TTL, invalidation).

4) Транзакции и согласованность

- Пример: использовать транзакции для multi-step операций (order + inventory decrement).

---

Deliverables:

- `phases/answers/9-databases-answers.md`
