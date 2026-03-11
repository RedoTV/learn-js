# Фаза 11 — Docker: решения и подсказки

Простая multi-stage `Dockerfile` (Node.js):

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm ci --production
CMD ["node", "dist/index.js"]
```

docker-compose (dev) пример: включает postgres и redis, монтирует код для live reload.
