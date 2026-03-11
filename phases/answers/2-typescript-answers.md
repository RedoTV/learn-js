# Фаза 2 — Решения и подсказки (TypeScript)

Ниже — примерные решения для задач из `phases/examples/2-typescript-examples.md`.

## A. Repository.findBy реализация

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

  findBy<K extends keyof T>(key: K, value: T[K]) { 
    return this.list().filter(item => item[key] === value);
  }
}
```

## B. DeepReadonly решение

```ts
type DeepReadonly<T> = T extends Function
  ? T
  : T extends Array<infer U>
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;
```

## C. zod usage (пример теста)

```ts
import { describe, it, expect } from 'vitest';
import { UserSchema } from './schemas';

describe('UserSchema', () => {
  it('parses valid user', () => {
    const raw = { id: 'u1', name: 'A', email: 'a@b.com' };
    expect(UserSchema.safeParse(raw).success).toBe(true);
  });
});
```

---

Эти решения — ориентиры. Рекомендуется сначала попытаться решить самостоятельно, затем смотреть подсказки.
