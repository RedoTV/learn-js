# Глава 0 — Setup и рабочий ритм

Цель главы: подготовить среду и привычки, чтобы последующее обучение было предсказуемым и продуктивным.

1. О чем эта глава
- Почему важно быстро и надёжно стартовать
- Какая структура репозитория нужна для обучения
- Как выбрать package manager, редактор, базовые политики форматирования и проверки

2. Предварительные требования
- Установленный Node.js (рекомендуется LTS, проверка `node -v`)
- Базовое знакомство с командной строкой

3. Быстрая установка (шаг за шагом)

- Инициализация проекта (в корне `learning-proj` или в `sandbox`):

```bash
cd d:\projects\learning-proj\sandbox
npm init -y
```

- Установка TypeScript/ts-node (для главы 2):

```bash
npm install -D typescript ts-node @types/node
npx tsc --init
```

- Создать минимальные скрипты в `package.json`:

```json
"scripts": {
  "smoke": "node smoke-test.js",
  "test": "ts-node test.ts"
}
```

4. Настройка редактора
- Установить в VS Code расширения: ESLint, Prettier, TypeScript
- Включить `Format on Save` (по желанию) и настроить рабочее пространство `.vscode/settings.json`

Пример `settings.json`:

```json
{
  "editor.formatOnSave": true,
  "eslint.validate": ["javascript", "typescript"]
}
```

5. Линтеры и форматтеры — простое введение
- ESLint: находит баги и плохие паттерны; можно настроить правила и дописывать `eslint`-скрипт в `package.json`.
- Prettier: автоформатер; работает параллельно с ESLint (через `eslint-config-prettier`/`eslint-plugin-prettier`).

Установка:

```bash
npm install -D eslint prettier eslint-config-prettier eslint-plugin-prettier
npx eslint --init
```

6. Минимальные проверки и smoke-test
- Создать `sandbox/smoke-test.js` и `sandbox/test.ts` (пример уже есть). Запустите:

```bash
node sandbox/smoke-test.js
npm run test
```

7. Практические упражнения (повторяй за мной)
- Выполните все команды выше локально и запишите вывод в `notes/progress.md`.
- Добавьте в `notes/progress.md` запись: даты, проблемы, решения.

8. Checklist (Definition of Done)
- `node sandbox/smoke-test.js` запускается
- `npm run test` выполняет TypeScript-скрипт
- `notes/progress.md` содержит запись о выбранном package manager и ритме

9. Что дальше
- Если всё готово — переходите к главе 1 (JavaScript Core).
