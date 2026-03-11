# Фаза 1 — Подробные примеры и задания (Scope, Closures, this, prototype, async)

Ниже — развёрнутые примеры, объяснения и упражнения по каждой задаче из фазы 1.

---

Задача 1 — Scope & Closures

Теория: лексическое окружение создаётся при объявлении функции; замыкание сохраняет ссылки на внешние переменные.

Пример 1. Счётчик (фабрика функций):

```js
function makeCounter(start = 0) {
  let count = start;
  return {
    inc() { count += 1; return count; },
    peek() { return count; }
  };
}

const c1 = makeCounter(0);
console.log(c1.inc()); // 1
console.log(c1.inc()); // 2
```

Пример 2. Замыкание в цикле — `var` vs `let` (см. фазу 1 file examples for variants).

Упражнения:

1. Написать `makeAdder(x)` — возвращает функцию, добавляющую `x`.
2. Реализовать `memoize(fn)` для функций с единственным аргументом.
3. Написать код, который демонстрирует TDZ (temporal dead zone) с `let`.

---

Задача 2 — this и контекст вызова

Примеры:

1) Метод объекта vs обычный вызов

```js
const obj = { a: 1, getA() { return this.a; } };
console.log(obj.getA()); // 1
const g = obj.getA;
console.log(g()); // undefined (in strict mode)
```

2) `bind` пример:

```js
const bound = g.bind(obj);
console.log(bound()); // 1
```

Упражнения:

- Показать, как `this` ведёт себя в callback-ах (например, setTimeout внутри объекта).
- Показать, как стрелочные функции наследуют `this`.

---

Задача 3 — Prototype Chain

Примеры:

```js
function Person(name) { this.name = name; }
Person.prototype.greet = function() { return 'Hi, ' + this.name; }
const p = new Person('Alice');
console.log(p.greet());
```

Упражнения:

- Реализуйте наследование `Employee` от `Person` без `class`.
- Показать `Object.create` вариант.

---

Задача 4 — Data Transformations

Примеры: `map`, `filter`, `reduce`, `flatMap`, immutable updates.

Упражнения:

- Написать функцию `groupBy(arr, keySelector)`.
- Написать `updateUser(users, id, patch)` без мутации исходного массива.

---

Задача 5 — Async Flow

Примеры и ожидания логов должны быть записаны перед запуском. Сценарии: Promise.resolve, setTimeout, queueMicrotask, async/await.

Упражнения:

- Составить 6 сценариев и объяснить порядок выполнения.

---

Задача 6 — Errors и Modules

Примеры: CommonJS vs ESM; custom Error класс; демонстрация try/catch и цепочек промисов с ошибками.

Упражнения:

- Сделать модуль `math.cjs` и `math.mjs` и показать разницу в импорте/экспорте.
