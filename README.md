# CoderGosha — сайт

Сайт-визитка codergosha.com на [Eleventy](https://www.11ty.dev/). Одна зависимость, без
CSS-фреймворков и промежуточных шагов сборки. Два языка (русский в корне, английский в
`/en/`), светлая и тёмная темы с переключателем; по умолчанию тема как в системе.

## Требования

- Node.js 22 LTS (см. `.nvmrc`)

```bash
nvm use
```

## Команды

| Команда | Описание |
|---------|----------|
| `npm run dev` | Разработка с перезагрузкой на http://localhost:8080 |
| `npm run build` | Сборка в `dist/` |
| `npm run check` | Проверка синтаксиса конфига |

## Структура

```text
src/
  _data/site.json      — общие данные: адрес сайта, языки, контакты, приложения, PDF
  _data/i18n/ru.json   — все тексты на русском
  _data/i18n/en.json   — все тексты на английском (те же ключи)
  _includes/           — каркас страницы, шапка, подвал, иконки, карточка приложения, Метрика
  index.njk            — главная
  resume/ projects/ writeme/ 404.njk — остальные страницы
  css/site.css         — стили обеих тем; css/resume-pdf.css — печатная версия резюме
  js/site.js           — переключатель темы и мобильное меню
  img/                 — портрет, иконки приложений, OG-картинки, фавиконки
tools/                 — ручные инструменты: портрет, иконки, OG-картинки, PDF-резюме
sketches/              — эскизы дизайна (не публикуются)
dist/                  — результат сборки (не коммитится)
```

Каждая страница — один шаблон на оба языка: Eleventy проходит его по списку языков из
`site.json` и берёт тексты из `i18n/<язык>.json`.

## Как править

- **Текст на странице** — в `src/_data/i18n/ru.json` и `en.json`, ключи в них одинаковые.
- **Контакты, ссылки на приложения, иконки** — в `src/_data/site.json`, один раз для обоих языков.
- **Новое приложение** — запись в `site.json` → `apps` и тексты в `i18n/*.json` → `apps.items`.
- **Цвета** — токены в начале `src/css/site.css` (светлая тема) и блок `[data-theme="dark"]` в конце.

## Инструменты (`tools/`)

В обычную сборку не входят, у них свои зависимости (sharp, puppeteer):

```bash
cd tools && npm install
```

Puppeteer при установке скачивает свой Chrome (~170 МБ). Чтобы обойтись установленным
Google Chrome, поставьте зависимости без скачивания и укажите путь к браузеру при запуске:

```bash
cd tools && PUPPETEER_SKIP_DOWNLOAD=1 npm install
PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run resume:pdf
```

| Команда (в `tools/`) | Что делает |
|----------------------|------------|
| `npm run portrait:web` | Сжимает `src/img/portrait.jpg` и делает WebP/AVIF |
| `npm run icons` | Пересобирает фавиконки |
| `npm run og:image` | Пересобирает картинки для соцсетей |
| `npm run resume:pdf` | Собирает `src/resume/resume_pakholkov_ru.pdf` из печатной страницы резюме |

## Метрика

Счётчик Яндекс.Метрики подключается только на `codergosha.com`, локальные запуски в
статистику не попадают.

## Деплой

При push в `main` workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
собирает сайт и публикует `dist/` в ветку `gh-pages` (домен `codergosha.com` задаётся через
`cname`). Вручную: `npm run build` и залить `dist/` на любой статический хостинг.
