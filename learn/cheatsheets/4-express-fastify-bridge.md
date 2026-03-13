# Шпора 4 — Express/Fastify Bridge

## Зачем этот этап

После чистого Node.js нужно понять, что фреймворк упрощает HTTP-слой, но не решает архитектуру за тебя.

- Express проще по входу и очень распространён.
- Fastify даёт более структурированный подход и хорошую производительность.
- В обоих случаях важно не тащить бизнес-логику в middleware и handlers.

## Нормальная схема слоёв

- route определяет метод и путь;
- controller или handler разбирает HTTP-вход;
- service выполняет use case;
- repository работает с данными;
- middleware решает инфраструктурные задачи.

## Express: базовый маршрут

```ts
app.post("/users", async (req, res, next) => {
	try {
		const user = await userService.create(req.body);
		res.status(201).json(user);
	} catch (error) {
		next(error);
	}
});
```

Даже тут не стоит оставлять всё в callback маршрута. Лучше вынести handler отдельно.

```ts
export async function createUserHandler(req, res, next) {
	try {
		const user = await userService.create(req.body);
		res.status(201).json(user);
	} catch (error) {
		next(error);
	}
}
```

## Fastify: тот же смысл, другой API

```ts
fastify.post("/users", async (request, reply) => {
	const user = await userService.create(request.body);
	return reply.code(201).send(user);
});
```

Разные объекты запроса, но архитектурная мысль та же: transport layer отдельно, use case отдельно.

## Middleware: для чего подходит

Хорошие задачи для middleware или hooks:

- логирование;
- CORS;
- auth extraction;
- correlation id;
- rate limiting;
- централизованная обработка ошибок.

Плохие задачи для middleware:

- бизнес-правила заказа;
- расчёт цены;
- работа с сущностями домена;
- обращение к БД без понятного use case.

## Валидация

Валидация входа должна происходить до бизнес-логики.

Пример через `zod`:

```ts
const createUserSchema = z.object({
	email: z.string().email(),
	password: z.string().min(8),
});

app.post("/users", async (req, res, next) => {
	try {
		const dto = createUserSchema.parse(req.body);
		const user = await userService.create(dto);
		res.status(201).json(user);
	} catch (error) {
		next(error);
	}
});
```

### Важное различие

- валидация отвечает на вопрос: форма входа допустима или нет;
- бизнес-правило отвечает на вопрос: можно ли выполнить сценарий сейчас.

Пример:

- `email` пустой: ошибка валидации;
- пользователь с таким `email` уже существует: доменная ошибка.

## Error handling

Плохо, когда каждый маршрут по-своему отвечает ошибками.

Плохо:

```ts
res.status(500).json({ error: "something went wrong" });
```

Лучше: единая error middleware.

```ts
app.use((error, req, res, next) => {
	if (error instanceof NotFoundError) {
		res.status(404).json({ message: error.message });
		return;
	}

	res.status(500).json({ message: "Internal server error" });
});
```

Преимущества:

- единый формат ответа;
- проще логировать;
- проще маппить доменные ошибки в HTTP;
- handlers остаются чище.

## Как должен выглядеть service

Плохо:

```ts
async function createUser(req, res) {
	// service знает про HTTP и это уже ошибка слоя
}
```

Нормально:

```ts
async function createUser(input: CreateUserDto) {
	const existingUser = await userRepository.findByEmail(input.email);

	if (existingUser) {
		throw new ConflictError("Email already exists");
	}

	return userRepository.create(input);
}
```

## Что подготовит к NestJS

Если здесь уже есть:

- тонкие handlers;
- сервисный слой;
- DTO и валидация;
- централизованные ошибки;
- зависимости, которые можно внедрять,

то переход в NestJS будет естественным, а не магическим.

## Мини-чеклист

- Нет ли бизнес-логики в middleware.
- Получает ли service обычные аргументы, а не `req` и `res`.
- Есть ли единый error handler.
- Разделены ли validation errors и domain errors.
- Можно ли заменить Express на Fastify без переписывания бизнес-слоя.