# Глава 2 — TypeScript Core (полное руководство)

Эта глава — подробная «книжная» секция по TypeScript: от мотивации и установки до продвинутых конструкций, практик архитектуры типов и интеграции в реальные проекты.

Цель: выучить TypeScript так, чтобы писать безопасный, читаемый и поддерживаемый код, знать, как конфигурировать проекты, интегрировать линтер и тесты, а также как применять типовую систему в дизайне API.

---

## 1. Введение: зачем нужен TypeScript

- TypeScript даёт статическую проверку типов на этапе разработки, снижая число ошибок в рантайме.
- Типы — формальная документация API: новые разработчики быстрее понимают контракт функций и структуры данных.
- TypeScript улучшает IDE-подсказки и рефакторинг, делая изменение кода более безопасным.

Краткий план изучения главы:

- Установка и базовый конфиг
- Примитивы и расширенные типы
- Работа с типами данных (интерфейсы, type-alias)
- Generics и их практические применения
- Утилитные типы и mapped types
- Conditional types и продвинутые паттерны
- Runtime-валидация типов и интеграция с zod
- Инструменты: ts-node, сборка, lint, тесты, CI
- Практические проекты, упражнения и решения

---

## 2. Быстрая установка и `tsconfig.json` (шаг за шагом)

1) Инициализация и dev-зависимости:

```bash
cd d:/projects/learning-proj/sandbox
npm init -y
npm install -D typescript ts-node @types/node
npx tsc --init
```

2) Ключевые опции `tsconfig.json` и пояснения (рекомендуемый минимальный набор):

- `compilerOptions.strict: true` — включает все строгие проверки; рекомендовано для стабильного кода.
- `target: "ES2020"` — уровень JS в выходных файлах.
- `module: "ESNext"` или `module: "NodeNext"` — для ESM в Node; если используете CommonJS, ставьте `CommonJS`.
- `moduleResolution: "node"` — как резолвить import'ы.
- `esModuleInterop: true` — упрощает импорт CJS-пакетов.
- `declaration: true` — генерирует `.d.ts` при сборке (полезно для библиотек).

Пример (фрагмент `tsconfig.json`):

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

Совет: если работаете в Node-проекте и используете `"    ",  ` убедитесь, что в `package.json` задано `"type": "module"` для ESM, или оставьте `CommonJS`.

---

## 3. Примитивы, `unknown` vs `any`, `never` и `void`

- `any` — полностью отключает проверку: используйте только как последний вариант.
- `unknown` — безопаснее, потому что требует приведения или проверки перед использованием.
- `never` — для значений, которые никогда не происходят (например, `assertNever` в exhaustive switch).
- `void` — обычно для функций, не возвращающих полезного значения.

Пример использования `unknown` и type guard:

```ts
function parseJson(input: string): unknown {
  return JSON.parse(input);
}

function isObject(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null;
}

const r = parseJson('{"a":1}');
if (isObject(r)) {
  // теперь компилятор знает, что r — объект
}
```

---

## 4. Интерфейсы (`interface`) vs `type` alias

- `interface` поддерживает декларативное расширение (declaration merging), удобно для описания форм объектов и публичных API.
- `type` более гибкий: умеет объединять (union), пересекать (intersection), давать алиасы примитивов.

Пример:

```ts
interface User {
  id: string;
  name: string;
}

type ID = string | number;

type Admin = User & { role: 'admin' };
```

Рекомендация: для описания форм объектов предпочитайте `interface`, для объединений/условных типов — `type`.

---

## 5. Generics — почему они важны и как применять

Generics позволяют писать повторно используемые функции и структуры, безопасные для любых типов.

Пример `paginate<T>`:

```ts
export function paginate<T>(items: T[], page = 1, pageSize = 10) {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return { data, page, pageSize, total } as const;
}
```

Практическая задача: напишите `Result<T, E>` — тип, описывающий либо успех с данными `T`, либо ошибку `E`.

Решение (один из вариантов):

```ts
type Ok<T> = { ok: true; value: T };
type Err<E> = { ok: false; error: E };
type Result<T, E> = Ok<T> | Err<E>;

function isOk<T, E>(r: Result<T, E>): r is Ok<T> { return r.ok === true; }
```

---

## 6. Утилитные типы (Utility types)

- `Partial<T>` — все поля опциональны
- `Required<T>` — делает все поля обязательными
- `Pick<T, K>` — выбирает набор свойств
- `Omit<T, K>` — исключает набор свойств
- `Record<K, T>` — объект с ключами типа `K` и значениями `T`

Пример практики:

```ts
type User = { id: string; name: string; email: string };
type PublicUser = Omit<User, 'email'>;

const pu: PublicUser = { id: 'u1', name: 'Alice' };
```

---

## 7. Mapped Types и Conditional Types (продвинутые паттерны)

Mapped types — позволяют трансформировать свойства типов:

```ts
type Readonly<T> = { readonly [K in keyof T]: T[K] };

type Nullable<T> = { [K in keyof T]: T[K] | null };
```

Conditional types:

```ts
type ElementType<T> = T extends (infer U)[] ? U : T;

type Flatten<T> = T extends Array<infer U> ? U : T;
```

Практика: реализуйте `DeepPartial<T>` — рекурсивный Partial для вложенных объектов.

Подсказка: используйте условные типы и mapped types.

---

## 8. Типизация API: DTO, тип-гарды и runtime-валидация

Статические типы важны, но данные из внешних источников (HTTP, DB) требуют runtime-валидации.

1) Type guards (type predicates):

```ts
function isUser(x: unknown): x is User {
  return typeof x === 'object' && x !== null && 'id' in x && 'email' in x;
}
```

2) Библиотеки для runtime-валидации: `zod`, `io-ts`, `yup`.

Пример с `zod`:

```ts
import { z } from 'zod';

const UserSchema = z.object({ id: z.string(), name: z.string(), email: z.string().email() });

type User = z.infer<typeof UserSchema>;

const parsed = UserSchema.safeParse(JSON.parse(payload));
if (!parsed.success) {
  // обработка ошибки валидации
}
```

Рекомендация: используйте схему `zod` как single source of truth и выводите типы через `z.infer` для согласованности runtime и compile-time.

---

## 9. Инструменты разработки: `ts-node`, `ts-node-dev`, bundlers

- `ts-node` — позволяет запускать `.ts` прямо в Node (удобно для скриптов и sandbox).
- `ts-node-dev` или `nodemon` + `ts-node` — автоматический перезапуск при изменениях.
- Для production-пакетов компилируйте `tsc` или используйте bundler (`esbuild`, `rollup`).

Примеры npm-скриптов:

```json
"scripts": {
  "build": "tsc -p .",
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "start": "node dist/index.js"
}
```

---

## 10. Линтинг и правила для TypeScript

1) Установка ESLint с TypeScript плагином:

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npx eslint --init
```

2) Рекомендованные правила (пример `.eslintrc.json`):

```json
{
  "parser": "@typescript-eslint/parser",
  "plugins": ["@typescript-eslint"],
  "extends": ["eslint:recommended", "plugin:@typescript-eslint/recommended", "prettier"]
}
```

3) Интеграция с Prettier: используйте `eslint-config-prettier` и `eslint-plugin-prettier`.

---

## 11. Тестирование TypeScript кода

- `vitest` или `jest` с `ts-jest` — популярные варианты. `vitest` быстрее и прост для ESM.

Пример `vitest` установки:

```bash
npm install -D vitest @types/jest
```

Минимальный тест файла `sum.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { add } from './math';

describe('add', () => {
  it('adds numbers', () => {
    expect(add(2, 3)).toBe(5);
  });
});
```

---

## 12. CI: проверка TypeScript и линтера (GitHub Actions snippet)

`.github/workflows/ci.yml` (кратко):

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - run: pnpm install
      - run: pnpm run build # tsc --noEmit or tsc build
      - run: pnpm run lint
      - run: pnpm test
```

---

## 13. Практический мини-проект: Typed Domain Playground (пошагово)

Цель: построить небольшое доменное ядро с `User`, `Product`, `Order` и in-memory репозиторием, покрытое тестами.

Шаги:

1) Создать проект и `tsconfig`.
2) Создать `models.ts` — описать типы.
3) Создать `dto.ts` — DTO и валидацию (zod).
4) Создать `repo.ts` — generic in-memory репозиторий `Repository<T extends {id:string}>`.
5) Написать утилиты: `paginate`, `getEntityById`, `sumOrderTotal`.
6) Добавить тесты на `repo` и utils.

Ключевые примеры кода приведены в `sandbox/phase-2` (models.ts, dto.ts, utils.ts, index.ts, test.ts).

---

## 14. Упражнения (с ростом сложности)

Упражнение A — базовый уровень:

- Напишите тип `PublicUser` как `Omit<User, 'email'>`.

Упражнение B — средний уровень:

- Реализуйте `Repository<T>` с методами `create`, `getById`, `update`, `delete`, `list`.

Упражнение C — продвинутый:

- Реализуйте `DeepReadonly<T>` — рекурсивно делает поля `readonly`.

---

## 15. Решения и подсказки (выдержки)

1) `PublicUser`:

```ts
type PublicUser = Omit<User, 'email'>;
```

2) `Repository<T>` (скелет):

```ts
export class Repository<T extends { id: string }> {
  private items = new Map<string, T>();

  create(item: T) { this.items.set(item.id, item); return item; }
  getById(id: string) { return this.items.get(id); }
  update(id: string, patch: Partial<T>) {
    const cur = this.items.get(id);
    if (!cur) return undefined;
    const updated = { ...cur, ...patch } as T;
    this.items.set(id, updated);
    return updated;
  }
  delete(id: string) { return this.items.delete(id); }
  list() { return Array.from(this.items.values()); }
}
```

3) `DeepReadonly<T>` пример (с ограничениями):

```ts
type DeepReadonly<T> = T extends Function
  ? T
  : T extends Array<infer U>
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;
```

---

## 16. Ресурсы и литература

- TypeScript Handbook — официальный справочник
- Effective TypeScript — Matt Pocock
- Zod documentation
- ts-node, esbuild guides

---

Если хотите, я могу:

- a) Создать каталог `learn/examples/2-typescript-core/` с полными исходниками и пошаговыми инструкциями (сборка, запуск тестов, lint). 
- b) Продолжить развёртывать такие «книжные» главы для других фаз (3–12) в том же подробном стиле.

Укажите, что делаем дальше — автоматом разверну весь набор глав или сперва сгенерировать примеры/решения для главы 2? 
