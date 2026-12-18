# yala.web.ui

Web interface to manage books using **yala.api**.

Stack: Angular 21 (standalone, zoneless) · Tailwind CSS v4 (PostCSS) · PrimeNG 21 (Aura preset) · PrimeIcons · Vitest.

## Getting started

```bash
npm install
npm start          # http://localhost:4200
npm run build      # output in dist/yala-web-ui
npm test
```

## Using the app

- Enter a book title or author in the search text box.
- Click the Search button.
- Click the book title to edit the book.
- Update the Genre, Price and Stock.
- Click the Save button.

## App settings

Runtime settings live in [`public/appsettings.json`](public/appsettings.json):

```json
{ "apiBaseUrl": "https://localhost:7025/" }
```

The file is loaded before the app starts (`src/app/core/app-settings.ts`), and it ships as a static file,
so each deployment can change it without rebuilding. Inject `AppSettings` and use `settings.api('books')`
to build yala.api URLs.

yala.api must allow CORS from `http://localhost:4200` for the browser to call it during development.

## Styling notes

- `src/styles.css` sets the CSS layer order `theme, base, primeng, components, utilities`, so Tailwind
  utilities can override PrimeNG component styles.
- `tailwindcss-primeui` adds PrimeNG theme tokens as Tailwind utilities (`text-primary`, `bg-surface-100`,
  `text-muted-color`, ...).
- Dark mode is toggled with the `.app-dark` class on `<html>`; both PrimeNG and Tailwind's `dark:` variant follow it.
