# Фаза 1 — Ответы и решения (Scope, Closures, this, prototype, async)

Ниже — готовые решения и пояснения к упражнениям из `phases/examples/1-javascript-examples.md`.

### Задача 1 — makeAdder и memoize

```js
function makeAdder(x) { return (y) => x + y; }

function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const res = fn(arg);
    cache.set(arg, res);
    return res;
  };
}
```

Пояснения: `memoize` использует Map для кеширования по ключу аргумента; для многопараметрных функций используйте сериализацию аргументов.

### Задача 2 — this и bind

Решение: используйте `bind` для сохранения контекста или стрелочные функции для внутренней функции, если нужно сохранить `this` от внешней функции.

### Задача 3 — наследование без class

```js
function Person(name) { this.name = name; }
Person.prototype.greet = function() { return 'Hi, ' + this.name; }

function Employee(name, title) {
  Person.call(this, name);
  this.title = title;
}
Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;

Employee.prototype.getTitle = function() { return this.title; }
```

### Задача 4 — updateUser без мутации

```js
function updateUser(users, id, patch) {
  return users.map(u => u.id === id ? { ...u, ...patch } : u);
}
```

### Задача 5 — Пример порядка async задач (коротко)

Порядок: sync -> microtasks (Promise.then, queueMicrotask) -> macrotasks (setTimeout).

---

Используйте эти решения как опорные «эталоны» — рекомендуем сначала пытаться решить самостоятельно, затем сверяться с эталоном.
