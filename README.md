# Brew & Bean

Concept project: fictional café with online ordering, built for a portfolio.

- Pure HTML, CSS and JavaScript. No PHP, no server, no build step.
- Cart with quantities, automatic total, saved in the browser (localStorage).
- The order is sent to the café as a ready-to-send WhatsApp message.

## Before publishing

1. Open `script.js` and change `WHATSAPP_NUMBER` (international format, no `+`).
2. Edit the `PRODUCTS` list in `script.js` to change items, prices and categories.
3. Products are drawn with SVG. To use real photos, replace the `<div class="art">` content in `renderGrid()` with an `<img>`.

Free hosting: drag this folder to Netlify Drop, or push it to GitHub Pages.
