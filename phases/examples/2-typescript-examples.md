# Фаза 2 — Примеры, задания и шаблоны (TypeScript)

Ниже — развёрнутые учебные задания, примеры кода и чеклисты по TypeScript без трогания `sandbox`.

## A. Модели и DTO (пример)

`models.ts` (пример структуры):

```ts
export type User = { id: string; name: string; email: string; role: 'user'|'admin' };
export type Product = { id: string; name: string; price: number };
export type Order = { id: string; userId: string; items: { productId: string; qty: number }[]; total: number };
```

`dto.ts` (пример):

```ts
export type CreateUserDto = { name: string; email: string };
export type UpdateUserDto = Partial<CreateUserDto>;
```

## B. Repository skeleton и generics

Шаблон `repo.ts`:

```ts
export class Repository<T extends { id: string }> {
  private items = new Map<string, T>();

  create(item: T) { this.items.set(item.id, item); return item; }
  getById(id: string) { return this.items.get(id); }
  update(id: string, patch: Partial<T>) { /* ... */ }
  delete(id: string) { return this.items.delete(id); }
  list() { return Array.from(this.items.values()); }
}
```

## C. zod integration (runtime validation)

Пример схемы и использования:

```ts
import { z } from 'zod';

const UserSchema = z.object({ id: z.string(), name: z.string(), email: z.string().email() });
type User = z.infer<typeof UserSchema>;

function parseUser(raw: unknown): User {
  const res = UserSchema.safeParse(raw);
  if (!res.success) throw new Error('Invalid user');
  return res.data;
}
```

## D. Практические задания

1) Создайте `models.ts`, `dto.ts`, `repo.ts` в `phases/examples/` (md-файлы с кодом достаточно).
2) Реализуйте `findBy<K extends keyof T>(key: K, value: T[K])` в `Repository`.
3) Напишите `DeepReadonly<T>` как упражнение.

## E. Тесты (описание)

Опишите тесты для `Repository`:

- create -> getById
- update -> check patched field
- delete -> ensure not listed

---

Если нужно, я создаю `phases/answers/2-typescript-answers.md` с решениями к этим заданиям.
