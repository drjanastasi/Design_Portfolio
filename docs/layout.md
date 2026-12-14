# Спільне для всіх сторінок

Шапка і футер живуть лише в `src/layouts/Layout.astro`. Сторінки (`src/pages/*.astro`) їх не підключають і не повторюють.

## Шапка (`src/components/Nav.astro`)

- Логотип «AR.» → `/`.
- Меню: Work (`/#work`, позначене як поточне), Process (`/#process`), About (`/about`, окрема сторінка), Contact (`/#contact`; стане адресою сторінки «Контакти», коли вона з'явиться).
- Перемикач мови EN / PL / UA — поки лише макет, активна EN.
- Кнопка «Let's talk» → `/#contact`.
- На вузьких екранах (до 899 px) меню переходить на другий рядок.

## Футер (`src/components/Footer.astro`)

- Бренд: логотип і рядок «Product designer for e-commerce and mobile.».
- «Pages»: Work, Process, About, Contact (`/#work`, `/#process`, `/#about`, `/#contact`).
- «Elsewhere»: Email (справжня пошта), LinkedIn, Behance, Telegram (`#`, заглушки до посилань).
- Рядок з роком і ім'ям внизу.

## Як це зібрано

- Якорі пишемо з `/` (`/#about`), щоб вони працювали з будь-якої сторінки.
- Шапка стоїть у рамці `.frame` (макс. 1440 px, ті самі поля, що були в hero). Сторінка може передати декор у слот `backdrop` цієї рамки; головна так додає два світіння hero (`HeroGlows.astro`).
- Висоту шапки з відступом задає `--header-h` у `src/styles/global.css` (140 дизайн-пікселів; 127 px на екранах до 899 px). Якщо змінюється висота `Nav`, треба змінити і цю змінну.
