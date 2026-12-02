# Чужой код, шрифты и картинки на сайте

Всё перечисленное проверено на лицензию 24.10.2026. Остальное на сайте — своё (Shusti): тексты, вёрстка, Люмик (`src/assets/lumik*.svg`, копии `design/` из приложения), значок Lumen, картинка превью ссылок, скриншоты.

## Компоненты

| Компонент | Откуда | Лицензия | Как попал в проект |
|---|---|---|---|
| Кнопка (`src/components/Button.astro`, `.btn` в `src/styles/global.css`) | По мотивам Button из shadcn/ui, https://github.com/shadcn-ui/ui | MIT | 02.12.2026 переписана на Astro и CSS с теми же размерами `pill`, `pill-sm`, `pill-xs`; кода shadcn в проекте больше нет |
| Иконки возможностей на главной (встроены в `src/pages/index.astro`) | Lucide, https://lucide.dev | ISC | Контуры девяти иконок скопированы в разметку; пакета на сайте нет |

## Библиотеки

| Пакет | Лицензия |
|---|---|
| astro 5.18 | MIT |
| tailwindcss, @tailwindcss/vite 4 | MIT |
| tw-animate-css | MIT |
| lenis (плавная прокрутка главной) | MIT |

## Шрифты

| Шрифт | Откуда | Лицензия |
|---|---|---|
| Unbounded (заголовки) | Fontsource, `@fontsource/unbounded` | SIL Open Font License 1.1 |
| Golos Text (текст) | Fontsource, `@fontsource/golos-text` | SIL Open Font License 1.1 |

Шрифты лежат на самом сайте: браузер не обращается к Google Fonts.

## Скриншоты

Сняты с тестовых окон Lumen: временная раскладка из системных приложений macOS, тестовая история буфера, своя фоновая картинка — без файлов и данных владельца. На них видны значки приложений Apple и Telegram — это товарные знаки их владельцев.
