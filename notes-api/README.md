# notes-api

REST API для заметок на Node.js, Express и PostgreSQL: создание, чтение, изменение и удаление заметок по HTTP.

В проекте есть проверка API-ключа, валидация входных данных, централизованная обработка ошибок, разделение на слои и интеграционные тесты на отдельной тестовой базе.

## Стек

- Node.js 22, Express 5
- PostgreSQL 17 (драйвер `pg`, пул соединений, параметризованные запросы)
- zod — валидация
- node:test + supertest — тесты

## Архитектура

```
server.mjs      — запуск сервера
app.mjs         — сборка приложения: middleware + роуты
db.mjs          — пул соединений с PostgreSQL

routes/         — какой URL какому контроллеру
controllers/    — работа с HTTP: req/res, коды ответов
services/       — работа с базой: SQL-запросы
middleware/     — logger, checkApiKey, notFound, errorHandler
schemas/        — zod-схема заметки
tests/          — интеграционные тесты
```

Путь запроса: `logger → checkApiKey → router → zod-валидация → controller → service → PostgreSQL`.
Ошибки уходят в общий `errorHandler`, неизвестные маршруты — в `notFound` (404).

## Запуск

1. Поднять PostgreSQL (например, в контейнере):
   ```bash
   podman run -d --name pg -e POSTGRES_PASSWORD=<пароль> -p 5432:5432 postgres:17
   ```
2. Создать таблицу:
   ```sql
   CREATE TABLE notes (
     id SERIAL PRIMARY KEY,
     text TEXT NOT NULL,
     created_at TIMESTAMP DEFAULT now()
   );
   ```
3. Создать `.env` в корне репозитория по примеру `.env.example`:
   ```
   API_KEY=твой-ключ
   DATABASE_URL=postgres://postgres:<пароль>@localhost:5432/postgres
   ```
4. Установить зависимости и запустить:
   ```bash
   npm install
   npm run notes-api
   ```

Сервер запускается на `http://localhost:3000`.

## Авторизация

Каждый запрос должен содержать заголовок с ключом из `.env`:

```
x-api-key: твой-ключ
```

Без ключа или с неверным ключом — `401 Unauthorized`.

## Эндпоинты

| Метод  | Путь         | Что делает       | Ответ                         |
| ------ | ------------ | ---------------- | ----------------------------- |
| GET    | `/notes`     | все заметки      | 200                           |
| GET    | `/notes/:id` | одна заметка     | 200 или 404                   |
| POST   | `/notes`     | создать заметку  | 201, 400 при ошибке валидации |
| PUT    | `/notes/:id` | изменить заметку | 200, 400 или 404              |
| DELETE | `/notes/:id` | удалить заметку  | 204 или 404                   |

Тело для `POST` и `PUT`:

```json
{ "text": "текст заметки" }
```

Текст обязателен, от 1 до 500 символов (пробелы по краям обрезаются).

Пример:

```bash
curl -i -X POST http://localhost:3000/notes \
  -H "x-api-key: твой-ключ" \
  -H "Content-Type: application/json" \
  -d '{"text": "Купить молоко"}'
```

## Тесты

10 интеграционных тестов: коды 401/404/400, успешные POST/PUT/DELETE.

Тесты работают с **отдельной базой** `notes_test`, чтобы не трогать рабочие данные. Перед каждым тестом таблица очищается (`TRUNCATE ... RESTART IDENTITY`) и заполняется двумя заметками.

1. Создать тестовую базу и в ней такую же таблицу `notes`:
   ```sql
   CREATE DATABASE notes_test;
   ```
2. Создать `.env.test` с адресом тестовой базы:
   ```
   DATABASE_URL=postgres://postgres:<пароль>@localhost:5432/notes_test
   ```
3. Запустить:
   ```bash
   npm test
   ```

`.env.test` подключается после `.env` и перекрывает `DATABASE_URL`.