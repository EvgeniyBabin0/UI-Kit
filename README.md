# UI Kit

Библиотека компонентов пользовательского интерфейса (design system) для итогового проекта.
Компоненты **адаптивные**, стилизованы по методологии **БЭМ**, раскладка построена на **Flexbox** и **CSS Grid**.

## 🔗 Демо / Документация

Откройте [`index.html`](index.html) в браузере — это страница-документация с примерами
использования всех компонентов и фрагментами кода.

## 📦 Компоненты

| Компонент | Класс (БЭМ) | Возможности |
|-----------|-------------|-------------|
| **Button**   | `.btn`      | Варианты `--primary` / `--secondary` / `--disabled`, размеры `--small/--medium/--large`, состояния hover / active / focus, иконка |
| **Input**    | `.field`    | Состояния Normal / Focus / Error (с сообщением), иконка внутри поля |
| **Dropdown** | `.dropdown` | Кастомный выпадающий список, выбор пункта, анимация |
| **Checkbox / Radio** | `.choice` | Модификаторы `--checkbox` / `--radio`, состояния checked / focus / disabled |
| **Card**     | `.card`     | Заголовок + изображение + текст, `--no-image`, размеры `--small/--medium/--large` |
| **Navbar**   | `.navbar`   | Десктоп — горизонтальное меню, мобильные — гамбургер-меню |
| **Layout**   | `.container`, `.grid`, `.stack` | Центрирование (Flexbox) и адаптивная Grid-сетка |

## 🗂 Структура проекта

```
UI Kit/
├── index.html              # Страница-документация с примерами
├── README.md
├── css/
│   ├── main.css            # Скомпилированный CSS UI Kit (подключается в HTML)
│   └── docs.css            # Стили только для страницы-документации
├── js/
│   └── main.js             # Интерактив: navbar-гамбургер, dropdown
└── scss/                   # Исходники SCSS (источник для css/main.css)
    ├── main.scss           # Точка сборки (импорты)
    ├── abstracts/
    │   ├── _variables.scss # Цвета, шрифты, размеры, breakpoints
    │   └── _mixins.scss    # Медиазапросы, focus-ring, flex-center
    ├── base/
    │   ├── _reset.scss     # Reset / normalize
    │   └── _base.scss      # Базовая типографика
    ├── layout/
    │   ├── _container.scss # Flexbox-контейнеры
    │   └── _grid.scss      # Grid-сетка
    └── components/
        ├── _button.scss
        ├── _input.scss
        ├── _dropdown.scss
        ├── _choice.scss    # чекбоксы и радиокнопки
        ├── _card.scss
        └── _navbar.scss
```

## 🎨 Методология БЭМ

Именование классов следует схеме **Блок → Элемент → Модификатор**:

- **Блок** — `.card`, `.btn`, `.navbar`
- **Элемент** — `.card__title`, `.navbar__link` (через `__`)
- **Модификатор** — `.btn--primary`, `.card--large` (через `--`)

## 🚀 Использование

1. Подключите стили и (при необходимости) скрипт:

```html
<link rel="stylesheet" href="css/main.css" />
<script src="js/main.js" defer></script>
```

2. Используйте классы компонентов в разметке:

```html
<button class="btn btn--primary btn--medium">Отправить</button>
```

## 🛠 Сборка SCSS (опционально)

CSS уже собран в [`css/main.css`](css/main.css), поэтому проект работает без сборки.
Если хотите пересобрать из SCSS, установите [Dart Sass](https://sass-lang.com/install):

```bash
sass scss/main.scss css/main.css
# или в режиме наблюдения:
sass --watch scss/main.scss:css/main.css
```

## 📱 Адаптивность

Контрольные точки (breakpoints):

- `≤ 768px` — Navbar сворачивается в гамбургер-меню, Grid — максимум 2 колонки;
- `≤ 480px` — Grid переходит в одну колонку.

## 🧰 Технологии

HTML5 · SCSS / CSS3 · Flexbox · CSS Grid · Vanilla JS · БЭМ
