# Фаза 3 — Node.js: решения и подсказки

Здесь — краткие решения и подсказки к упражнениям из `3-nodejs-examples.md`.

1) Event Loop — примерный ответ для одного сценария

```js
console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('end');
// Ожидаемый порядок: start, end, promise, timeout
```

Пояснение: microtasks (promise) выполняются до macrotasks (setTimeout).

2) Streams — реализация transform (подсказка)

- Используйте `stream.Transform` из core:

```js
const { Transform } = require('stream');
class Uppercase extends Transform {
  _transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
}
```

3) Child process — проверка

- Для больших данных используйте `spawn` и слушайте `stdout` поток; не используйте `exec` для данных большого объёма.

4) HTTP REST — тесты

- Используйте `curl` или `httpie` для проверки: `curl -X POST -H "Content-Type: application/json" -d '{"title":"t"}' http://localhost:3000/tasks`

5) PNG IHDR — подсказка

- PNG магическое начало `9PNG\r\n\x1a\n`. IHDR следует сразу после сигнатуры; первые 8 байт заголовка содержат размер и тип.

---

Эти ответы — ориентиры. Для полного решения создайте тесты и сравните с эталоном.
