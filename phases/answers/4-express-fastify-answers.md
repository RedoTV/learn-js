# Фаза 4 — Express & Fastify: решения и подсказки

1) Middleware logger (Express):

```js
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}
```

2) Validation middleware (zod) — пример:

```js
function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).send(parsed.error);
    req.body = parsed.data;
    next();
  };
}
```

3) Fastify schema example (подсказка):

- Определите `schema` для route и используйте `schema: { body: MyBodySchema }`.

4) Performance: как мерить

- Используйте `autocannon -c 100 -d 10 http://localhost:3000/route` и сравнивайте средние latency и throughput.
