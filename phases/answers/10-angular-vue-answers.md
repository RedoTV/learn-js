# Фаза 10 — Angular & Vue: решения и подсказки

Короткие подсказки:

- Angular: используйте `providedIn: 'root'` для глобальных сервисов, минимизируйте импорты модулей.
- Vue: предпочитайте Composition API для сложной логики и переиспользуемых хуков.

Пример Angular service:

```ts
@Injectable({ providedIn: 'root' })
export class TodoService { constructor(private http: HttpClient) {} }
```
