# Шпора 1 — JavaScript Core

## Как читать эту шпору

- Смотри не на определения, а на поведение кода.
- Всегда разделяй: что мутирует данные, что возвращает новый результат.
- Если не можешь предсказать вывод `console.log`, тема не усвоена.

## Область видимости и замыкания

### `let`, `const`, `var`

- `let` и `const` имеют block scope.
- `var` имеет function scope и всплывает иначе.
- `const` запрещает переназначение переменной, но не делает объект immutable.

```js
if (true) {
	let a = 1;
	const b = 2;
	var c = 3;
}

// console.log(a); // ReferenceError
// console.log(b); // ReferenceError
console.log(c); // 3
```

### TDZ

Переменная с `let` и `const` существует с начала блока, но недоступна до строки инициализации.

```js
// console.log(user); // ReferenceError
const user = "Alex";
```

### Closure

Замыкание это функция, которая помнит внешние переменные даже после завершения внешней функции.

```js
function createCounter() {
	let count = 0;

	return function increment() {
		count += 1;
		return count;
	};
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

Используй замыкания для инкапсуляции состояния, а не ради трюков.

## `this` и контекст вызова

- У обычной функции `this` зависит от способа вызова.
- У стрелочной функции своего `this` нет, она берёт его снаружи.
- Потеря контекста часто случается при передаче метода как callback.

```js
const user = {
	name: "Alex",
	sayName() {
		console.log(this.name);
	},
};

user.sayName(); // Alex

const fn = user.sayName;
fn(); // undefined в strict mode
```

Исправления:

- вызвать как метод объекта;
- привязать через `bind`;
- не терять объект-контекст при передаче.

```js
const boundFn = user.sayName.bind(user);
boundFn(); // Alex
```

## Массивы: что меняет исходник, а что нет

### Добавление и удаление

- `push(...items)` добавляет в конец.
- `pop()` удаляет с конца.
- `shift()` удаляет с начала.
- `unshift(...items)` добавляет в начало.
- `splice(start, deleteCount, ...items)` меняет исходный массив.
- `slice(start, end)` создаёт новый массив.
- `concat(...items)` создаёт новый массив.

```js
const numbers = [10, 20, 30];

numbers.push(40);
console.log(numbers); // [10, 20, 30, 40]

const removed = numbers.splice(1, 2, 99, 100);
console.log(removed); // [20, 30]
console.log(numbers); // [10, 99, 100, 40]

const copy = numbers.slice(1, 3);
console.log(copy); // [99, 100]
console.log(numbers); // [10, 99, 100, 40]
```

### Поиск

- `indexOf`, `lastIndexOf` возвращают индекс или `-1`.
- `includes` возвращает `true` или `false`.
- `find` возвращает первый найденный элемент.
- `filter` возвращает все подходящие элементы.
- `findIndex` возвращает индекс первого найденного элемента.

```js
const users = [
	{ id: 1, name: "Ann" },
	{ id: 2, name: "Bob" },
	{ id: 3, name: "Kate" },
];

console.log(users.find((user) => user.id === 2));
// { id: 2, name: "Bob" }

console.log(users.filter((user) => user.id >= 2));
// [{ id: 2, name: "Bob" }, { id: 3, name: "Kate" }]
```

### Перебор и преобразование

- `forEach` ничего не возвращает.
- `map` строит новый массив.
- `reduce` сворачивает массив в одно значение.
- `sort` и `reverse` мутируют исходный массив.
- `join` собирает строку из массива.
- `split` разбивает строку в массив.

```js
const prices = [100, 250, 400];

const withTax = prices.map((price) => price * 1.2);
const total = prices.reduce((sum, price) => sum + price, 0);

console.log(withTax); // [120, 300, 480]
console.log(total); // 750
```

### Частая ошибка

`sort()` без compare-функции сортирует как строки.

```js
const numbers = [1, 2, 10, 5];

numbers.sort();
console.log(numbers); // [1, 10, 2, 5]

numbers.sort((a, b) => a - b);
console.log(numbers); // [1, 2, 5, 10]
```

### Что мутирует массив

Мутируют исходный массив:

- `push`
- `pop`
- `shift`
- `unshift`
- `splice`
- `sort`
- `reverse`

Не мутируют исходный массив:

- `slice`
- `concat`
- `map`
- `filter`
- `reduce`

## Объекты и копирование

Поверхностная копия не копирует вложенные объекты глубоко.

```js
const state = {
	user: {
		name: "Alex",
	},
};

const copy = { ...state };
copy.user.name = "Kate";

console.log(state.user.name); // Kate
```

Если нужен независимый вложенный объект, копируй нужный уровень явно.

```js
const nextState = {
	...state,
	user: {
		...state.user,
		name: "Kate",
	},
};
```

## Prototype и class

- `class` это синтаксический сахар над prototype.
- Методы класса лежат в `ClassName.prototype`, а не копируются в каждый объект.

```js
class User {
	constructor(name) {
		this.name = name;
	}

	sayHi() {
		return `Hi, ${this.name}`;
	}
}

const user = new User("Alex");
console.log(user.sayHi());
console.log(Object.getPrototypeOf(user) === User.prototype); // true
```

## Асинхронность: порядок выполнения

Порядок такой:

1. Синхронный код.
2. Microtasks: `Promise.then`, `catch`, `finally`, продолжение после `await`.
3. Macrotasks: `setTimeout`, `setInterval`, I/O callbacks.

```js
console.log(1);

setTimeout(() => console.log(2), 0);

Promise.resolve().then(() => console.log(3));

console.log(4);

// 1
// 4
// 3
// 2
```

### `await`

`await` не блокирует весь JavaScript. Он приостанавливает только текущую `async` функцию.

```js
async function run() {
	console.log("start");
	await Promise.resolve();
	console.log("after await");
}

console.log("before");
run();
console.log("after");
```

## Ошибки

- Ошибки должны быть частью контракта.
- Лови ошибку там, где реально можешь восстановиться или преобразовать ответ.
- Не глоти исключения пустым `catch`.

```js
class NotFoundError extends Error {
	constructor(message) {
		super(message);
		this.name = "NotFoundError";
	}
}

function getUserById(users, id) {
	const user = users.find((item) => item.id === id);

	if (!user) {
		throw new NotFoundError("User not found");
	}

	return user;
}
```

## Модули

### ESM

```js
export function sum(a, b) {
	return a + b;
}
```

```js
import { sum } from "./math.js";
```

### CommonJS

```js
module.exports = { sum };
```

```js
const { sum } = require("./math");
```

Для нового кода обычно выбирай ESM, если проект не завязан на старый CommonJS-стек.

## Мини-чеклист перед практикой

- Понимаю ли я разницу между mutation и copy.
- Могу ли объяснить `this` без слова "магия".
- Могу ли предсказать порядок вывода в async-примере.
- Понимаю ли, где нужен `map`, а где `forEach`.
- Понимаю ли, почему `asynchronous` ошибка не всегда ловится внешним `try/catch` без `await`.