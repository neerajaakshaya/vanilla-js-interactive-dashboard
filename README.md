# PulseBoard – Vanilla JavaScript Analytics Dashboard

A responsive SaaS analytics dashboard built exclusively with **HTML5**, **CSS3**, and **pure ES6+ Vanilla JavaScript**—zero frameworks, zero TypeScript, and zero external JavaScript libraries.

## Project Structure

- `index.html` — Semantic HTML5 dashboard layout, accessible navigation, KPI cards, chart container, transactions table, modal dialog, and toast stack.
- `style.css` — Pure CSS3 design system with CSS custom properties for Dark Navy (default) and Light themes, responsive grid/flexbox layouts, and mobile drawer styles.
- `script.js` — Native JavaScript state management, data processing (`filter()`, `map()`, `reduce()`, `sort()`), native SVG chart rendering, event delegation, modal controls, theme persistence, and toast notifications.
- `README.md` — Project overview, architecture notes, and usage instructions.

## Key Features

- **Real-Time KPI Metrics**: Live calculation of Total Revenue, Total Orders, Active Customers, and Conversion Rate based on the selected date range (`Today`, `Last 7 Days`, `Last 30 Days`, `All Time`).
- **Native SVG Charting**: Dynamic vertical bar chart and trendline overlay constructed with `document.createElementNS`, complete with hover tooltips and a period summary strip.
- **Interactive Data Table**: Client-side search across ID, customer, product, and status; status filter pills (`All`, `Completed`, `Pending`, `Cancelled`); multi-column sorting (`Customer`, `Amount`, `Date`); and pagination.
- **Transaction Details Modal**: Inspect full payment and region metadata, cycle transaction status (`Completed` → `Pending` → `Cancelled`) with live dashboard updates, and dismiss via `Escape` or backdrop click.
- **Add Sample Transaction**: Dynamically inserts new records from a sample pool and recalculates KPIs, chart bars, top products, and pagination immediately.
- **Collapsible Sidebar & Theme Switcher**: Desktop sidebar collapse, mobile slide-over drawer, and Dark/Light theme switching persisted in `localStorage`.
- **JavaScript Concepts Showcase**: Interactive reference cards highlighting core Vanilla JS patterns with one-click copy-to-clipboard support.

## Running Locally

Because the application uses only standard HTML5, CSS3, and native JavaScript, no build step or package installation is required:

1. Open `index.html` directly in any modern web browser.
2. Or serve the folder with any static HTTP server:
   ```bash
   npx serve .
   ```
   or
   ```bash
   python3 -m http.server 3000
   ```
