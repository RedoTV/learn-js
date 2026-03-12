# Шпора 7 — Next.js Fullstack

## Что помнить

- Next.js это fullstack-фреймворк поверх React.
- App Router задаёт структуру приложения через маршруты и layout.
- Server Components хороши для подготовки данных без клиентского интерактива.
- Client Components нужны там, где есть состояние, события и browser APIs.

## Data flow

- Не размазывайте `use client` по всему проекту.
- Решайте, где выгоднее fetch: на сервере или на клиенте.
- Держите отдельный API layer.
- Проектируйте mutation flow целиком: ввод, submit, success, error, обновление UI.

## Самопроверка

1. Почему нельзя всё подряд делать client component?
2. Где должен жить API client?
3. Что происходит после успешной формы?