# Парсер данных

Проект для парсинга данных с веб-сайтов.

## Структура проекта

- `backend/` - Backend на Node.js + TypeScript + Express
- `frontend/` - Frontend на React + TypeScript + Vite

## Установка

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Настрой DATABASE_URL в .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Использование

1. Запусти backend на порту 3001
2. Запусти frontend на порту 3000
3. Открой браузер на http://localhost:3000
4. Введи URL страницы для парсинга
5. Выбери метод парсинга (Cheerio или Puppeteer)
6. Нажми "Начать парсинг"

## API

### POST /api/parser/parse

Парсинг страницы.

**Тело запроса:**
```json
{
  "url": "https://example.com",
  "usePuppeteer": false,
  "selectors": {
    "title": "h1",
    "content": "main",
    "items": ".item"
  }
}
```

**Ответ:**
```json
{
  "url": "https://example.com",
  "title": "Заголовок",
  "content": "Содержимое",
  "items": ["Элемент 1", "Элемент 2"],
  "timestamp": "2025-01-XX..."
}
```

## Технологии

- **Backend**: Node.js, Express, TypeScript, Prisma, Cheerio, Puppeteer
- **Frontend**: React, TypeScript, Vite, Axios

