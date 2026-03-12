# Лекция 2 — TypeScript Core

Цель этой лекции: научить вас использовать TypeScript как инструмент проектирования кода, а не как набор случайных аннотаций, которые нужны только ради автодополнения.

После JavaScript Core TypeScript должен стать вашим основным рабочим слоем. Он не заменяет понимание JavaScript, а накладывается сверху и помогает делать код безопаснее, читаемее и проще для изменений.

Практика к лекции:

- [basics.md](../practice/2-typescript-core/basics.md)
- [generics-utilities.md](../practice/2-typescript-core/generics-utilities.md)
- [api-validation.md](../practice/2-typescript-core/api-validation.md)

## 1. Зачем нужен TypeScript на практике

Неправильный ответ: "чтобы были типы".

Полезный ответ: чтобы раньше ловить ошибки, лучше проектировать контракты и безопаснее менять код.

TypeScript помогает в трёх главных вещах:

1. Проверяет совместимость данных на этапе разработки.
2. Делает API и доменные модели самодокументируемыми.
3. Улучшает рефакторинг и навигацию по проекту.

Важно понимать ограничение: TypeScript работает в compile-time. Он не валидирует входящие JSON из сети сам по себе. Поэтому статическая типизация и runtime-валидация должны работать вместе.

## 2. Как TypeScript соотносится с JavaScript

TypeScript это надмножество JavaScript. Любой корректный JavaScript является корректным TypeScript, но не наоборот.

На практике происходит так:

1. Вы пишете `.ts` или `.tsx` код.
2. Компилятор проверяет типы.
3. Затем генерируется обычный JavaScript.

Это означает две важные вещи:

- типы исчезают в runtime;
- логика программы всё ещё подчиняется правилам JavaScript.

Поэтому нельзя использовать TypeScript как замену пониманию `null`, `undefined`, async model или модулей.

## 3. Базовая настройка проекта и `tsconfig.json`

### 3.1 Минимальная установка

```bash
npm install -D typescript ts-node @types/node
npx tsc --init
```

### 3.2 Почему `tsconfig.json` важен

`tsconfig.json` это не формальность. Это документ, который описывает политику безопасности и сборки проекта.

Минимальный практический набор:

```json
{
   "compilerOptions": {
      "target": "ES2020",
      "module": "ESNext",
      "moduleResolution": "node",
      "strict": true,
      "esModuleInterop": true,
      "skipLibCheck": true,
      "rootDir": "./src",
      "outDir": "./dist"
   }
}
```

### 3.3 Что реально значат ключевые настройки

- `target`: в какой JavaScript транслируется код.
- `module`: какая модульная система будет использоваться.
- `moduleResolution`: как искать зависимости.
- `strict`: общий переключатель на безопасный режим.
- `esModuleInterop`: облегчает импорт CommonJS-пакетов.
- `rootDir` и `outDir`: дисциплинируют структуру исходников и сборки.

Практическое правило: учебный и production код почти всегда стоит вести со `strict: true`. Если строгий режим вызывает боль, это обычно значит, что он показывает реальную проблему модели данных.

## 4. Примитивы, `unknown`, `any`, `never`, `void`

### 4.1 Базовые типы

TypeScript понимает те же базовые типы, что и JavaScript, плюс умеет строить из них более сложные конструкции.

```ts
const name: string = 'Alice';
const age: number = 30;
const isActive: boolean = true;
```

### 4.2 Почему `any` опасен

`any` отключает проверку типов. По сути, вы говорите компилятору: "не помогай мне здесь".

```ts
let value: any = 'hello';
value.toFixed();
```

Компилятор молчит, но в runtime это упадёт.

Используйте `any` только как временный мост на границе плохих или неописанных данных, и то лучше минимально.

### 4.3 Почему `unknown` безопаснее

`unknown` заставляет сначала проверить или сузить тип.

```ts
function parseJson(json: string): unknown {
   return JSON.parse(json);
}

const value = parseJson('{"name":"Alice"}');

if (typeof value === 'object' && value !== null) {
   console.log(value);
}
```

Это правильное поведение для данных из внешнего мира: сеть, файл, env, база, пользовательский ввод.

### 4.4 `void` и `never`

- `void` обычно означает, что функция не возвращает полезного значения.
- `never` означает, что выполнение не доходит до результата.

```ts
function logMessage(message: string): void {
   console.log(message);
}

function fail(message: string): never {
   throw new Error(message);
}
```

`never` особенно полезен в exhaustive-checking.

## 5. Unions, narrowing и discriminated unions

### 5.1 Union types

```ts
type Id = string | number;
```

Union описывает: значение может быть одним из нескольких вариантов.

### 5.2 Narrowing

Если тип широкий, TypeScript требует сначала сузить его.

```ts
function formatValue(value: string | number | Date): string {
   if (typeof value === 'string') {
      return value.trim();
   }

   if (typeof value === 'number') {
      return value.toFixed(2);
   }

   return value.toISOString();
}
```

TypeScript не мешает вам, а заставляет явно доказать, с каким вариантом вы работаете.

### 5.3 Discriminated union

Это одна из самых полезных моделей для прикладного кода.

```ts
type ApiSuccess<T> = { status: 'success'; data: T };
type ApiFailure = { status: 'error'; error: string };
type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

function handleResponse<T>(response: ApiResponse<T>) {
   if (response.status === 'success') {
      return response.data;
   }

   throw new Error(response.error);
}
```

Такой подход полезен для API, команд, результатов валидации и бизнес-операций.

## 6. `interface` vs `type`

Это не война, а выбор инструмента по задаче.

### Когда брать `interface`

- описание формы объекта;
- публичные контракты сущностей;
- расширяемые структуры;
- классы или внешние API-контракты.

```ts
interface User {
   id: string;
   name: string;
   email: string;
}
```

### Когда брать `type`

- unions;
- intersections;
- alias для примитивов;
- mapped/conditional types.

```ts
type UserRole = 'admin' | 'manager' | 'customer';
type PublicUser = Omit<User, 'email'>;
```

Практическое правило: объекты и контракты доменной формы удобно описывать `interface`, а композицию типов и служебные alias удобно держать через `type`.

## 7. Utility types

Utility types ценны не потому, что "круто знать магию TS", а потому, что они уменьшают дублирование и помогают строить производные модели.

### 7.1 `Partial<T>`

```ts
type UpdateUserDto = Partial<User>;
```

Полезно для PATCH-сценариев.

### 7.2 `Pick<T, K>` и `Omit<T, K>`

```ts
type UserSummary = Pick<User, 'id' | 'name'>;
type PublicUser = Omit<User, 'email'>;
```

### 7.3 `Record<K, T>`

```ts
type UserMap = Record<string, User>;
```

Хорошо подходит для словарей и индексированных структур.

Практическое правило: utility type должен делать модель короче и яснее. Если вы строите хитрую типовую конструкцию, которую потом тяжело читать, это уже плохой дизайн.

## 8. Generics

Generics позволяют писать переиспользуемый код без потери информации о типах.

### 8.1 Простой пример

```ts
function identity<T>(value: T): T {
   return value;
}
```

### 8.2 Практически полезный пример

```ts
function paginate<T>(items: T[], page: number, pageSize: number) {
   const start = (page - 1) * pageSize;
   return {
      data: items.slice(start, start + pageSize),
      total: items.length,
      page,
      pageSize,
   };
}
```

Здесь generic нужен не ради красоты, а потому что функция не зависит от конкретного типа элементов.

### 8.3 Generic constraint

```ts
function getById<T extends { id: string }>(items: T[], id: string): T | undefined {
   return items.find((item) => item.id === id);
}
```

Constraint позволяет сказать: любой тип подходит, но только если у него есть нужные свойства.

### 8.4 Когда generic не нужен

Если функция и так работает с одним конкретным типом домена, не надо превращать её в "универсальный комбайн". Избыточные generics ухудшают читаемость.

## 9. Mapped types и conditional types

Это более продвинутый слой, но его нужно понимать хотя бы на прикладном уровне.

### 9.1 Mapped types

```ts
type Nullable<T> = {
   [K in keyof T]: T[K] | null;
};
```

Здесь мы проходим по всем ключам типа и меняем форму значений.

### 9.2 Conditional types

```ts
type ElementType<T> = T extends (infer U)[] ? U : T;
```

Это уже ближе к метапрограммированию типов. На практике важно не уметь придумывать экзотику, а уметь читать и понимать такие конструкции в библиотечных типах.

### 9.3 `DeepPartial`

Частый учебный и практический кейс:

```ts
type DeepPartial<T> = {
   [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```

Такой тип полезен, но им тоже не стоит злоупотреблять. Если глубоко опциональная структура делает код неочевидным, возможно, у вас слишком слабая модель команды/DTO.

## 10. DTO, type guards и runtime validation

Это критически важный раздел. Новички часто думают: "раз TypeScript сказал, что это `User`, значит всё в порядке". Нет. Если данные пришли по сети, из файла или из env, они сначала просто `unknown`.

### 10.1 Type guard

```ts
interface User {
   id: string;
   name: string;
}

function isUser(value: unknown): value is User {
   return typeof value === 'object'
      && value !== null
      && 'id' in value
      && 'name' in value;
}
```

### 10.2 Runtime validation

Для реального приложения удобнее использовать валидатор вроде `zod`.

```ts
import { z } from 'zod';

const UserSchema = z.object({
   id: z.string(),
   name: z.string(),
   age: z.number(),
});

type User = z.infer<typeof UserSchema>;
```

Так вы получаете и runtime-проверку, и связанный TypeScript-тип.

Практическое правило: всё, что приходит извне, проверяйте в runtime. TypeScript защищает только ваш исходный код, но не внешний мир.

## 11. Работа с библиотеками и `@types`

Когда вы ставите библиотеку, смотрите не только на API, но и на качество типовой поддержки.

Типы могут быть:

- встроены в сам пакет;
- поставляться через `@types/...`;
- отсутствовать или быть плохими.

`skipLibCheck` иногда полезен, чтобы не тонуть в чужих типах, но он не должен превращаться в оправдание плохой настройки проекта.

## 12. Практика проектирования типов

Хорошие типы должны:

- отражать реальный контракт;
- упрощать чтение кода;
- помогать рефакторить;
- не дублировать одну и ту же сущность десятком почти одинаковых alias без причины.

Типы уровня приложения обычно делятся так:

- domain model;
- DTO для входа и выхода;
- transport response types;
- view model на frontend.

Одна и та же сущность может иметь несколько представлений. Это нормально.

## 13. Типичные ошибки при изучении TypeScript

1. Пытаться заглушить всё через `any`.
2. Использовать `as` вместо нормального narrowing.
3. Делать типы слишком умными и нечитаемыми.
4. Смешивать runtime-валидацию и compile-time типы как будто это одно и то же.
5. Писать типы, не понимая реальный контракт данных.

## 14. Самопроверка

После лекции вы должны уметь без подсказки ответить:

1. Почему `unknown` безопаснее `any`?
2. Когда нужен union, а когда generic?
3. В чём практическая разница между `interface` и `type`?
4. Зачем нужен `strict` режим?
5. Почему TypeScript не избавляет от runtime-валидации?
6. Когда utility types упрощают код, а когда только маскируют плохую модель данных?

## 15. Что делать дальше

1. Пройти [basics.md](../practice/2-typescript-core/basics.md).
2. Затем пройти [generics-utilities.md](../practice/2-typescript-core/generics-utilities.md).
3. После этого пройти [api-validation.md](../practice/2-typescript-core/api-validation.md).
4. Все примеры писать уже в строгом режиме и без `any` по умолчанию.