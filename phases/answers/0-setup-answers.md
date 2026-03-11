# Фаза 0 — Ответы и образец заполнения

Пример заполнения `notes/progress.md` после прохождения фазы 0:

```
Date: 2026-03-11
Environment: Node v20.4.1, npm 9.8, Windows 10
Editor: VS Code 1.8, ESLint, Prettier
Today: init sandbox, ran smoke-test, configured eslint
Actions taken:
 - npm init -y (sandbox/package.json created)
 - installed dev dependencies: typescript, ts-node, @types/node, eslint, prettier
 - added scripts: smoke, test, lint, format
 - created .vscode/settings.json with formatOnSave
Problems: none
Next: start Phase 1: JavaScript Core
```

Пояснения к частым проблемам:

- Если `node -v` возвращает старую версию — обновите через nvm или скачайте LTS.
- Если ESLint не запускается — убедитесь, что `node_modules` установлен и конфиг `.eslintrc` существует.
