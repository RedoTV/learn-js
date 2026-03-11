# Фаза 11. Docker и delivery checklist

1. Возьми готовые backend и frontend проекты.
2. Сделай Dockerfile для backend.
3. Сделай Dockerfile для frontend.
4. Используй multistage build там, где это уместно.
5. Подними PostgreSQL и Redis рядом через compose.
6. Собери `docker-compose.yml` или аналогичный compose-файл.
7. Добавь env шаблоны.
8. Добавь healthchecks.
9. Проверь, что среда поднимается одной командой.
10. Добавь минимальный pipeline: build, lint, test.
11. Опиши команды запуска в README.
