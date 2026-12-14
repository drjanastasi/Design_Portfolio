# Portfolio

Astro site (static pages, React island for the contact form), hosted on Vercel.

## Форма заявки

- Серверна функція (Astro Action) — `src/actions/index.ts`, дія `contact`. Перевіряє поля та пастку для ботів (`src/lib/contact.ts`), потім надсилає лист.
- Лист іде через Resend (`resend.emails.send()`, клієнт створюється всередині функції). Від: `onboarding@resend.dev`, кому: `CONTACT_EMAIL` з `src/lib/contact.ts`, `replyTo` — пошта відвідувача.
- Будь-який збій (немає ключа, виняток, `error` від Resend) іде в `console.error` на сервері, а форма показує повідомлення про збій і зберігає введене.
- Ключ — у змінній `RESEND_API_KEY`: локально в `.env.local`, на проді в налаштуваннях проєкту на Vercel. У код і в Git ключ не потрапляє.
- Файли `.env*` не відкриваємо і не читаємо. `.env*` у `.gitignore`.
- Тексти форми — у `src/lib/contact.ts` (`copy`).

## Посилання

- [План сайту](docs/План%20сайту-портфоліо%20—%20чернетка.md)
- [Спільне для всіх сторінок: шапка і футер](docs/layout.md)
- [Головна сторінка](docs/homepage.md)
- [Сторінка About (/about)](docs/about.md)

## Правила

- Шапка і футер — лише в `src/layouts/Layout.astro`, сторінки їх не повторюють.
