# node-learning

Учебный репозиторий: путь в backend на Node.js — от основ JavaScript до REST API на PostgreSQL.

## Главное

- **[notes-api](notes-api/)** — REST API заметок: Express 5, PostgreSQL (`pg`), zod, слои routes → controllers → services, проверка API-ключа, централизованная обработка ошибок, 10 интеграционных тестов на отдельной тестовой базе.
- **[todo-api](todo-api/)** — Express API, написанный с нуля без подсказок (контрольная точка этапа Express).
- **[shop-report](shop-report/)** — работа с внешним API, промисы, статистика и отчёт.

## Структура

| Папка | Что внутри |
|---|---|
| `week-01` | JavaScript: типы, this, прототипы, деструктуризация, копирование, Map/Set, JSON |
| `week-02` | Асинхронность: промисы, async/await, свой `Promise.all`, ошибки, ESM и CommonJS |
| `week-03` | Node без фреймворков: `fs/promises`, сервер на чистом `http` с CRUD |
| `week-04` | Express: роуты, middleware, CRUD |
| `warmup` | Разминки по пройденным темам |
| `notes-api` | Основной учебный проект (см. выше) |
| `todo-api` | Контрольная точка по Express |
| `shop-report` | Проект по промисам и работе с API |
| `prisma`, `prisma-lab` | Prisma: схема из существующей базы (`db pull`), практика запросов |
| `blog-lab` | Prisma schema-first: модели, миграции, seed |

## Стек

Node.js 22 · Express 5 · PostgreSQL 17 · Prisma 7 · zod · node:test + supertest · Podman

## Запуск

```bash
npm install
npm run notes-api   # notes-api на http://localhost:3000
npm test            # тесты notes-api
```

Переменные окружения — по примеру `.env.example`. Подробности — в README каждого проекта.