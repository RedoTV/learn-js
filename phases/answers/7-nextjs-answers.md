# Фаза 7 — Next.js: решения и подсказки

Короткие подсказки к упражнениям:

- SSR vs SSG: SSR выполняется на каждом запросе, SSG генерирует HTML на сборке, ISR обновляет статические страницы по расписанию.
- API routes: проверяйте `Content-Type` и используйте `await req.json()` в App Router `route.ts`.
- NextAuth: используйте серверные колбэки для проверки ролей и защищайте маршруты через middleware.

Примеры curl для проверки API:

```bash
curl -X POST -H "Content-Type: application/json" -d '{"title":"Task"}' http://localhost:3000/api/tasks
curl http://localhost:3000/api/tasks
```
