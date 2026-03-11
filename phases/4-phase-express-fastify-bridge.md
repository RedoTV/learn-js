# Фаза 4. Express или Fastify как мост к NestJS

## Статус

Planned

## Контекст

Эта фаза нужна не ради карьеры на Express любой ценой, а как мост между чистым Node.js и NestJS. Тебе нужно увидеть, какие задачи framework берет на себя и почему архитектурный слой становится удобнее.

## Цель фазы

Научиться строить модульный HTTP API на популярном серверном фреймворке и понимать middleware-подход, валидацию, маршрутизацию и организацию прикладного кода.

## Формат выполнения

Рекомендуемая длительность: 5-7 дней.

## Definition of Done для всей фазы

1. Ты понимаешь middleware pipeline.
2. Ты умеешь строить CRUD API на Express или Fastify.
3. Ты понимаешь, что потом унаследует или переосмыслит NestJS.

## Проект фазы

Название: User Directory API

Идея: взять ту же базовую предметную область, но уже реализовать ее через Express или Fastify, чтобы увидеть, какие части серверной рутины фреймворк снимает с тебя.

## Что именно реализовать

Сущность: `User`

Поля:

1. `id`
2. `email`
3. `name`
4. `role`
5. `isActive`

Маршруты:

1. `GET /health`
2. `GET /users`
3. `GET /users/:id`
4. `POST /users`
5. `PATCH /users/:id`
6. `DELETE /users/:id`

Функционал:

1. Фильтрация по `role`.
2. Фильтрация по `isActive`.
3. Базовая пагинация через `page` и `pageSize`.

## Что обязательно потрогать руками

1. `app.use` или эквивалент middleware pipeline.
2. `req.params`, `req.query`, `req.body`.
3. Error middleware.
4. Validation middleware или schema validation.
5. Разделение `routes`, `controllers`, `services`.

## Задача 1. Собрать CRUD API

### Название

Реализовать CRUD API на Express или Fastify.

### Что конкретно реализовать

1. Создать приложение с модулями `users` и `health`.
2. Реализовать CRUD для одной сущности.
3. Поддержать JSON body, query filtering и pagination basics.
4. Добавить статус-коды и единый формат ответа.
5. Выделить `userService` и `userController` или близкий по смыслу слой.

### Acceptance Criteria

1. API работает как минимальный прикладной сервис.
2. Структура не разваливается после добавления новых маршрутов.

## Задача 2. Middleware и validation

### Название

Понять конвейер запроса и встроить валидацию.

### Что конкретно реализовать

1. Добавить middleware для логирования.
2. Добавить middleware для обработки ошибок.
3. Добавить валидацию входящих данных.
4. Вернуть понятные ошибки валидации.
5. Отдельно показать, как middleware прерывает запрос до контроллера.

### Acceptance Criteria

1. Ты видишь последовательность прохождения запроса.
2. Ошибки обрабатываются централизованно.

## Задача 3. Конфигурация и modular structure

### Название

Организовать приложение как основу для перехода в NestJS.

### Что конкретно реализовать

1. Выделить controllers/routes, services, validators, config.
2. Использовать env-конфиг.
3. Подготовить структуру, которую потом можно сравнить с NestJS modules/providers.
4. Зафиксировать, где потом появятся DTO, guards и dependency injection.

### Acceptance Criteria

1. Ты понимаешь, что такое service layer до DI контейнера NestJS.
2. Код уже выглядит как backend, а не как скрипт.

## Deliverables

1. Мини-проект в `projects/backend/express-fastify-api`.
2. Notes с выводом: что framework упрощает по сравнению с чистым Node.js.

## Следующий этап

После завершения этой фазы переходи к [phases/5-phase-nestjs-backend.md](phases/5-phase-nestjs-backend.md).
