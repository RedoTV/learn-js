# Шпора 2 — TypeScript Core

## Главная идея

TypeScript нужен не ради "типов везде", а ради управляемого кода.

- Он ловит ошибки до запуска.
- Он документирует контракт прямо в коде.
- Он не проверяет внешний мир в runtime сам по себе.

## Базовые правила

- Всегда включай `strict`.
- `any` используй только как осознанный временный компромисс.
- Внешний ввод считай `unknown`, пока не проверил.
- Сначала делай понятный доменный тип, потом уже производные DTO.

## Типизация переменных и функций

```ts
const username: string = "alex";

function sum(a: number, b: number): number {
	return a + b;
}
```

Если тип очевидно выводится, не дублируй его без пользы.

```ts
const isAdmin = true; // boolean выводится автоматически
```

## `type` и `interface`

### Когда удобен `interface`

- описание формы объекта;
- публичный контракт сущности;
- объектный API.

```ts
interface User {
	id: string;
	email: string;
}
```

### Когда удобен `type`

- union;
- composition;
- utility-тип на основе других типов.

```ts
type Status = "idle" | "loading" | "success" | "error";

type UserWithRole = User & {
	role: "admin" | "user";
};
```

Практическое правило: для объектов можно использовать и то и другое, но union и пересечения обычно удобнее через `type`.

## Union и narrowing

Union нужен, когда значение может быть одним из нескольких вариантов.

```ts
type ApiResult =
	| { ok: true; data: string[] }
	| { ok: false; error: string };

function handleResult(result: ApiResult) {
	if (result.ok) {
		return result.data.join(", ");
	}

	return result.error;
}
```

Здесь `result.ok` выступает как discriminant и позволяет безопасно сузить тип.

## `unknown` против `any`

`any` выключает смысл TypeScript.

```ts
let value: any = "hello";
value.toFixed(); // компилятор пропустит, runtime упадёт
```

`unknown` заставляет сначала проверить значение.

```ts
let value: unknown = "hello";

if (typeof value === "string") {
	console.log(value.toUpperCase());
}
```

Если данные пришли снаружи, `unknown` почти всегда честнее.

## Generic

Generic нужен, когда тип входа связан с типом выхода.

```ts
function identity<T>(value: T): T {
	return value;
}

const a = identity<string>("hello");
const b = identity(123);
```

### Полезный пример

```ts
function getById<T extends { id: string }>(items: T[], id: string): T | undefined {
	return items.find((item) => item.id === id);
}
```

### Когда generic не нужен

Если функция всегда работает с одним понятным типом, generic только усложняет сигнатуру.

Плохо:

```ts
function formatPrice<T extends number>(price: T): string {
	return `$${price.toFixed(2)}`;
}
```

Нормально:

```ts
function formatPrice(price: number): string {
	return `$${price.toFixed(2)}`;
}
```

## Utility types

### `Partial<T>`

Полезен для patch-операций.

```ts
interface UpdateUserDto {
	name: string;
	city: string;
}

function updateUser(id: string, patch: Partial<UpdateUserDto>) {
	return { id, ...patch };
}
```

### `Pick<T, K>` и `Omit<T, K>`

```ts
interface User {
	id: string;
	email: string;
	passwordHash: string;
	createdAt: Date;
}

type PublicUser = Omit<User, "passwordHash">;
type UserPreview = Pick<User, "id" | "email">;
```

### `Record<K, V>`

```ts
type Role = "admin" | "editor" | "viewer";

const roleLabels: Record<Role, string> = {
	admin: "Administrator",
	editor: "Editor",
	viewer: "Viewer",
};
```

## Optional fields, `null`, `undefined`

Нужно разделять три разные ситуации:

- поле отсутствует;
- поле есть, но пока `undefined`;
- поле явно `null`.

```ts
interface UserDraft {
	name: string;
	avatarUrl?: string;
}
```

С `strictNullChecks` компилятор заставляет честно обработать пустые сценарии.

```ts
function printLength(value?: string) {
	if (!value) {
		return 0;
	}

	return value.length;
}
```

## Type guards

Полезны, когда надо повторно использовать narrowing.

```ts
type User = {
	id: string;
	email: string;
};

function isUser(value: unknown): value is User {
	return (
		typeof value === "object" &&
		value !== null &&
		"id" in value &&
		"email" in value
	);
}
```

## Runtime validation

TypeScript не валидирует JSON из сети, `req.body` или `.env`.

Плохо:

```ts
const user = response.data as User;
```

Это только говорит компилятору: "поверь мне".

Лучше:

- валидировать вручную;
- использовать schema validation;
- хранить тип рядом со схемой.

Пример с `zod`:

```ts
import { z } from "zod";

const userSchema = z.object({
	id: z.string(),
	email: z.string().email(),
});

type User = z.infer<typeof userSchema>;

const parsedUser = userSchema.parse(response.data);
```

## DTO и доменная модель

Не всё, что пришло по HTTP, обязано стать доменной моделью один в один.

```ts
type CreateUserRequestDto = {
	email: string;
	password: string;
};

type User = {
	id: string;
	email: string;
	passwordHash: string;
	createdAt: Date;
};
```

DTO описывает транспортный контракт. Доменная модель описывает бизнес-сущность. Это разные роли.

## Частые ошибки

- `as SomeType` вместо реальной проверки.
- Generic ради generic.
- Один огромный тип на все сценарии сразу.
- `any` в публичных функциях и сервисах.
- Отключённый `strict` в учебном проекте, который потом станет боевым.

## Мини-чеклист перед практикой

- Могу ли я объяснить разницу между `unknown` и `any`.
- Понимаю ли я, когда нужен union с discriminant field.
- Понимаю ли я, где utility types реально уменьшают дублирование.
- Есть ли у меня runtime-проверка внешних данных.
- Не смешал ли я DTO, entity и view model в один тип.