# Фаза 2. TypeScript Core

## Статус

Planned

## Контекст

После JavaScript Core задача этой фазы не просто добавить типы, а перестроить способ написания кода так, чтобы TypeScript стал рабочим инструментом мышления, а не источником конфликтов с компилятором.

## Цель фазы

Научиться проектировать и писать прикладной код на TypeScript с понятной типовой моделью, без `any` по умолчанию и без слепого копирования типов из IDE.

## Формат выполнения

Рекомендуемая длительность: 5-7 дней.

## Definition of Done для всей фазы

1. Ты понимаешь базовую и продвинутую типовую систему TypeScript.
2. Ты умеешь проектировать типы для DTO, функций, конфигов и API-ответов.
3. Ты понимаешь `tsconfig` на прикладном уровне.
4. Ты умеешь читать ошибки TypeScript и исправлять причину, а не подавлять ошибку.

## Проект фазы

Название: Typed Domain Playground

На этой фазе не нужно сразу поднимать большой backend. Лучше сделать маленький, но насыщенный по типам учебный домен. Рекомендуемый сценарий: мини-система заказов.

Сущности проекта:

1. `User`
2. `Product`
3. `Order`
4. `OrderItem`
5. `ApiSuccess`
6. `ApiFailure`

## Что именно строить

Нужно собрать папку `sandbox/phase-2` как маленькое типизированное ядро приложения без UI и без базы. Внутри будут только модели, DTO, типизированные helper-функции и учебный `tsconfig`.

## Ожидаемая структура

```text
sandbox/
	phase-2/
		src/
			models.ts
			dto.ts
			responses.ts
			utils.ts
			guards.ts
			generics.ts
			config.ts
			index.ts
		tsconfig.json
		notes.md
```

## Какие конструкции и API нужно потрогать руками

1. `type UserRole = 'admin' | 'manager' | 'customer'`
2. `interface User`
3. `type CreateOrderDto`
4. `type UpdateOrderDto = Partial<...>`
5. `type OrderSummary = Pick<...>`
6. `type PublicUser = Omit<...>`
7. `type EntitiesMap = Record<string, ...>`
8. `function isApiFailure(value): value is ApiFailure`
9. `function assertNever(value: never): never`
10. `function getEntityById<T extends { id: string }>(...)`
11. `type PaginatedResponse<T>`
12. `type Result<TSuccess, TError>`

## Задача 1. Базовые типы и narrowing

### Название

Отработать базовые типы, unions и сужение типов.

### Что конкретно реализовать

1. Создать набор примеров с `string`, `number`, `boolean`, `null`, `undefined`, arrays, tuples.
2. Реализовать `union` и `type narrowing` через `typeof`, `in`, `instanceof`.
3. Показать хотя бы 3 сценария, где без narrowing код небезопасен.
4. Реализовать функцию `formatValue(value: string | number | Date): string`.
5. Реализовать функцию `handleResponse(response: ApiSuccess | ApiFailure)`.

### Что именно должно получиться

1. В коде должен быть хотя бы один кейс, где IDE показывает ошибку до narrowing.
2. Должен быть кейс через discriminated union, например `status: 'success' | 'error'`.

### Acceptance Criteria

1. Ты понимаешь, как компилятор приходит к безопасному типу в ветках.
2. Ты не используешь `as` там, где можно выразить логику корректно.

## Задача 2. Types, Interfaces, Utility Types

### Название

Научиться моделировать доменные структуры без лишней сложности.

### Что конкретно реализовать

1. Смоделировать `User`, `Product`, `Order`, `ApiResponse`, `UpdatePayload`.
2. Использовать `type`, `interface`, `Partial`, `Pick`, `Omit`, `Record`.
3. Отдельно сравнить `type` и `interface` на практическом примере.
4. Смоделировать `CreateUserDto`, `UpdateUserDto`, `PublicUser`, `OrderSummary`.
5. Зафиксировать, почему `UpdateUserDto` логично строится через `Partial`, а `PublicUser` через `Omit`.

### Какие файлы должны появиться

1. `models.ts`
2. `dto.ts`
3. `responses.ts`

### Acceptance Criteria

1. Ты понимаешь, что utility types нужны для переиспользования модели, а не для усложнения.
2. Ты можешь выбрать между `type` и `interface` без случайности.

## Задача 3. Generics

### Название

Научиться писать обобщенный код без потери читаемости.

### Что конкретно реализовать

1. Реализовать generic-функции для поиска, маппинга и обертки ответа.
2. Реализовать generic-тип для paginated response.
3. Показать хотя бы один пример generic constraint.
4. Реализовать `paginate<T>(items: T[], page: number, pageSize: number)`.
5. Реализовать `groupBy<T, K extends string | number>(items: T[], keySelector: (item: T) => K)`.

### Acceptance Criteria

1. Ты понимаешь, когда generic оправдан, а когда он избыточен.
2. Ты можешь объяснить параметр типа человеческим языком.

## Задача 4. tsconfig и режим strict

### Название

Настроить и понять базовые параметры компилятора.

### Что конкретно реализовать

1. Создать минимальный учебный `tsconfig.json`.
2. Разобрать `target`, `module`, `strict`, `noImplicitAny`, `rootDir`, `outDir`.
3. Проверить, как меняется поведение ошибок при включении и выключении strict mode.
4. Отдельно проверить `strictNullChecks` на примере nullable поля у пользователя.

### Acceptance Criteria

1. Ты понимаешь, зачем нужен strict mode.
2. Ты можешь объяснить, какие настройки критичны для реального проекта.

## Задача 5. Типизация прикладного слоя

### Название

Собрать мини-набор прикладных сущностей на TypeScript.

### Что конкретно реализовать

1. Описать DTO для создания и обновления сущности.
2. Описать тип результата API с успехом и ошибкой.
3. Типизировать функции валидации и трансформации данных.
4. Исключить `any` из кода, кроме отдельно зафиксированных случаев.
5. Реализовать pipeline:
	 - входящий DTO
	 - валидация
	 - доменная модель
	 - API response

### Acceptance Criteria

1. Код читается как модель данных, а не как набор хаотичных аннотаций.
2. Типы помогают, а не мешают чтению.

## Порядок выполнения

1. Задача 1
2. Задача 2
3. Задача 3
4. Задача 4
5. Задача 5

## Deliverables

1. Папка `sandbox/phase-2`.
2. Набор `.ts` файлов с примерами.
3. `notes.md` с выводами по type system.
4. Мини-домен заказа с типами, DTO и generic utilities.

## Следующий этап

После завершения этой фазы переходи к [phases/3-phase-nodejs-core.md](phases/3-phase-nodejs-core.md).
