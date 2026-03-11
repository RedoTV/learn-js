# Фаза 3. Node.js Core checklist

1. Создай проект `projects/backend/node-core-api`.
2. Инициализируй `package.json`.
3. Создай `src/server.js` и подними сервер на `node:http`.
4. Сделай маршрут `GET /health`.
5. Сделай `GET /tasks`.
6. Сделай `GET /tasks/:id`.
7. Сделай `POST /tasks` с чтением JSON body вручную.
8. Сделай `PATCH /tasks/:id`.
9. Сделай `DELETE /tasks/:id`.
10. Вынеси routing в отдельный файл.
11. Вынеси CRUD-логику в `taskService`.
12. Сохраняй задачи во временный `tasks.json`.
13. Используй `path` и `fs/promises`.
14. Подключи `process.env.PORT`.
15. Добавь нормальные ответы ошибок: 400, 404, 500.
16. Добавь README с маршрутами.
17. После этого сам проверь все маршруты руками.
