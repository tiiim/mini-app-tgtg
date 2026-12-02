# Telegram Mini App — Этап 1: Главная страница

Мобильное веб-приложение для Telegram Mini App. Минималистичный дизайн в кремово-розовой палитре.

## 🚀 Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр продакшен-сборки
npm run preview
```

## 📱 Деплой на GitHub Pages

### 1. Создайте репозиторий на GitHub
- Зайдите на [github.com/new](https://github.com/new)
- Название репозитория: **mini-app** (или любое другое)
- Public / Private — на ваше усмотрение
- **Не добавляйте** README, .gitignore, license — они уже есть в проекте

### 2. Обновите базовый путь в `vite.config.ts`
```ts
// Замените 'mini-app' на точное название вашего репозитория
const REPO_NAME = 'ваш-репозиторий'
```

### 3. Запушьте код
```bash
git init
git add .
git commit -m "Initial commit: Telegram Mini App Stage 1"
git branch -M main
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/ВАШ_РЕПОЗИТОРИЙ.git
git push -u origin main
```

### 4. Включите GitHub Pages
1. Зайдите в репозиторий → **Settings** → **Pages**
2. **Source**: выберите **GitHub Actions**
3. Workflow запустится автоматически при следующем пуше

### 5. Получите ссылку
После успешного деплоя сайт будет доступен по адресу:
```
https://ВАШ_ЮЗЕРНЕЙМ.github.io/ВАШ_РЕПОЗИТОРИЙ/
```

## 🛠 Технологии
- **React 18** + **TypeScript**
- **Vite** — сборка и dev-сервер
- **React Router v6** — навигация
- **GitHub Actions** — CI/CD

## 📐 Дизайн (Mobile First)
- Фон: `#F7F0E7` (кремовый)
- Акценты: `#F7D2E1` (розовый), `#BE167C` (малиновый)
- Текст: `#62575C` / `#A88D98`
- Адаптив: 320px — 430px+
- Safe-area insets для iPhone

## 📁 Структура
```
src/
├── main.tsx              # Точка входа
├── App.tsx               # Роутинг
├── styles/global.css     # Глобальные стили, CSS-переменные
└── pages/
    ├── HomePage.tsx      # Главная страница
    ├── HomePage.css
    ├── CalendarPage.tsx  # Заглушка календаря
    └── CalendarPage.css
```

## ⚙️ Настройка для Telegram Mini App
В `index.html` уже настроены meta-теги:
- `viewport-fit=cover` — использование всего экрана
- `apple-mobile-web-app-capable` — режим PWA
- `theme-color` — цвет статус-бара

Для полной интеграции с Telegram подключите `@twa.js` или Telegram WebApp SDK.