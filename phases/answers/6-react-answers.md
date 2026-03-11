# Фаза 6 — React: решения и подсказки

1) Todo-list (пример):

```jsx
import { useState, useEffect } from 'react';

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => JSON.parse(localStorage.getItem(key) || JSON.stringify(initial)));
  useEffect(() => { localStorage.setItem(key, JSON.stringify(state)); }, [key, state]);
  return [state, setState];
}

function TodoApp() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  // add, remove, toggle handlers
}
```

2) react-hook-form + zod integration — подсказка: используйте `zodResolver`.

3) Performance — совет: измеряйте с React Profiler, избегайте inline-функций для часто рендерящихся дочерних компонентов.
