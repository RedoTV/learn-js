# Шпора 3 — Node.js Core

## Что здесь важно понять

Node.js это не "backend-фреймворк", а runtime со своими примитивами.

- JavaScript исполняется в V8.
- I/O координируется через event loop и libuv.
- Один тяжёлый синхронный кусок кода может затормозить все запросы.

## Что стоит знать из платформы

- `http` для базового сервера.
- `fs/promises` для файлов.
- `path` и `URL` для путей и адресов.
- `process.env` для конфигурации.
- `stream` для больших потоков данных.

## Минимальный HTTP-сервер руками

```js
import http from "node:http";

const server = http.createServer(async (req, res) => {
	if (req.method === "GET" && req.url === "/health") {
		res.writeHead(200, { "Content-Type": "application/json" });
		res.end(JSON.stringify({ ok: true }));
		return;
	}

	res.writeHead(404, { "Content-Type": "application/json" });
	res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(3000);
```

Такой код полезен не для продакшена, а чтобы понять, что именно потом делает Express, Fastify или NestJS поверх платформы.

## Что фреймворки делают за вас

- парсят `body`;
- роутят запросы;
- дают middleware/hooks;
- централизуют ошибки;
- упрощают сериализацию ответа;
- уменьшают повторяемую рутину.

## Разбор `body`

В чистом Node тело запроса не приходит готовым объектом.

```js
function readJsonBody(req) {
	return new Promise((resolve, reject) => {
		let rawBody = "";

		req.on("data", (chunk) => {
			rawBody += chunk;
		});

		req.on("end", () => {
			try {
				resolve(JSON.parse(rawBody || "{}"));
			} catch (error) {
				reject(error);
			}
		});

		req.on("error", reject);
	});
}
```

Именно поэтому идея "написать backend без фреймворка, это же просто" быстро ломается о рутину.

## Правильное разделение ответственности

- `server` поднимает приложение.
- `router` понимает, какой handler вызвать.
- `handler` переводит HTTP в вызов прикладного кода.
- `service` реализует бизнес-логику.
- `repository` или data-access слой работает с БД.

Пример:

```js
async function createUserHandler(req, res) {
	const body = await readJsonBody(req);
	const user = await userService.create(body);

	res.writeHead(201, { "Content-Type": "application/json" });
	res.end(JSON.stringify(user));
}
```

`handler` не должен хэшировать пароль, рассчитывать скидки или решать доменные правила. Это работа `service`.

## Конфигурация

`process.env` это вход в конфиг, но не место, где размазывается логика по проекту.

Плохо:

```js
if (process.env.NODE_ENV === "production") {
	// полпроекта условной логики прямо тут
}
```

Лучше:

```js
export const config = {
	port: Number(process.env.PORT ?? 3000),
	databaseUrl: process.env.DATABASE_URL ?? "",
};
```

Дальше приложение работает уже с объектом `config`, а не читает `.env` в десяти местах.

## Синхронный код и блокировки

Плохо:

```js
app.get("/report", () => {
	const result = buildHugeReportSynchronously();
	return result;
});
```

Если один запрос надолго занял CPU, остальные запросы тоже ждут.

Типичные источники проблем:

- тяжёлые циклы;
- синхронный парсинг больших файлов;
- синхронная криптография;
- большой JSON через `JSON.parse` или `JSON.stringify` на горячем пути.

## Когда Node.js хорош

- API и BFF-слой;
- real-time сценарии;
- много I/O и умеренный CPU;
- fullstack-стек на одном языке.

## Когда нужно быть осторожным

- тяжёлые CPU-задачи;
- долгие синхронные вычисления;
- обработка огромных файлов без стримов.

## Мини-чеклист

- Понимаю ли я, что именно фреймворк снимает с меня поверх `http`.
- Разделил ли я transport и business logic.
- Вынес ли я конфигурацию в единый слой.
- Нет ли тяжёлого sync-кода на пути запроса.
- Единообразен ли формат ошибок и JSON-ответов.