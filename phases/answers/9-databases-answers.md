# Фаза 9 — Databases & Redis: решения и подсказки

Короткие рекомендации:

- Для простых CRUD используйте Prisma — он прост в миграциях и типах.
- Индексы добавляйте под конкретные запросы: измерьте сначала, затем индексируйте.
- Redis cache-aside: при запросе сначала читать кеш, если miss — читать БД и записать кеш с TTL.

Пример cache-aside псевдокода:

```js
const key = `products:${id}`;
let data = await redis.get(key);
if (!data) {
  data = await db.getProduct(id);
  await redis.set(key, JSON.stringify(data), 'EX', 60);
}
```
