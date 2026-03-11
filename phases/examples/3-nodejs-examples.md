# Фаза 3 — Node.js Core: примеры и задания

Развёрнутые темы: Event-driven модель, файловые потоки, child processes, worker_threads, http модуль, работа с буферами и стримами.

1) Event Loop — разбор с примерами

- Пояснение: call stack, microtasks (Promises), macrotasks (setTimeout, setImmediate), I/O callbacks.
- Пример: комбинированный сценарий с console.log, Promise.resolve, setTimeout, setImmediate.

Упражнение: составьте 6 сценариев с ожидаемым порядком логов и объясните результат.

2) Streams (readable/writable/transform)

- Пример: чтение большого файла через `fs.createReadStream` и запись в `fs.createWriteStream` с трансформом.

Упражнение: реализуйте transform stream, который конвертирует все буквы в верхний регистр, и протестируйте на большом файле.

3) Child processes и worker_threads

- Пример: `child_process.spawn` для выполнения команды, обмен stdin/stdout; `worker_threads` для CPU-bound задач.

Упражнение: сделайте CLI, который парсит CSV в child process и аггрегирует результат в основном процессе.

4) HTTP без фреймворков

- Пример: базовый HTTP сервер с ручной маршрутизацией, парсингом JSON body и обработкой ошибок.

Упражнение: реализуйте простой REST-подобный интерфейс `/tasks` с in-memory store и curl-скриптами для тестирования.

5) Работа с буферами и бинарными данными

- Пример: чтение бинарного файла и изменение определённых байтов.

Упражнение: напишите утилиту, которая читает PNG и извлекает заголовок (IHDR).

6) Best practices и отладка

- Логирование: pino/winston, handling uncaughtException/UnhandledRejection, graceful shutdown.

---

Deliverables (что должно появиться в `phases/examples` при выполнении):

- `3-nodejs-examples.md` (этот файл)
- `phases/answers/3-nodejs-answers.md` с решениями примеров и подсказками по проверке.
