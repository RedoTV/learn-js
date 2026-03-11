# Фаза 0 — Примеры и пошаговая инструкция

Цель: выполнить все пункты подготовки шаг за шагом и зафиксировать результаты.

1) Проверка Node.js и package manager

Команды и ожидаемый вывод (пример):

```bash
node -v            # v20.x.x
npm -v             # 9.x.x
pnpm -v            # (если установлен)
```

Задача: запишите версии в `notes/progress.md` в разделе `Environment`.

2) Инициализация `sandbox` и базовые скрипты

Шаги:

```bash
cd d:/projects/learning-proj/sandbox
npm init -y
npm install -D typescript ts-node @types/node eslint prettier
```

Добавьте в `package.json` скрипты:

```json
"scripts": {
  "smoke": "node smoke-test.js",
  "test": "ts-node test.ts",
  "lint": "eslint . --ext .js,.ts",
  "format": "prettier --write ."
}
```

3) Настройка ESLint + Prettier

Простейшая последовательность:

```bash
npx eslint --init
echo '{ "semi": true, "singleQuote": true }' > .prettierrc
```

4) Проверочный smoke-test

Создайте `sandbox/smoke-test.js` с содержимым:

```js
console.log('smoke test ok');
```

Запуск:

```bash
npm run smoke
```

5) VS Code: минимальные настройки

Файл: `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "eslint.validate": ["javascript", "typescript"]
}
```

Упражнение: выполните все шаги и скопируйте вывод команд в `notes/progress.md`.
