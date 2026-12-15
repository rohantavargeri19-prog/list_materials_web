# list_materials_web

A one-page bill of materials for Ro's room system: **the Hub** (wall base station and node PCB), **the Door Dock** (door hub and lights) and **the Drone Guard** (pop-up drone and pad). It lists every part still to buy, with Indian shop links and prices, styled as a 1900s blueprint schedule.

- `index.html`: the page (styles and script inline)
- `assets/parts.js`: the list itself. Edit a price, shop or quantity here and the page recalculates totals.

Prices marked "checked" were read from the shop page on the date in `parts.js`; "est." prices are estimates. Ticks for ordered items are kept in your browser only.

Hosted with GitHub Pages from the `main` branch root.

## Field manual

- `manual.html`: every part sorted by building phase and then by kind, with a pin diagram, a pin-by-pin table, what's inside each module (hover a card), Q&A and datasheet links (click a card). Link straight to one part with `manual.html#m-ld2410c`.
- `assets/knowledge-a.js`, `assets/knowledge-b.js`: the manual's notes per part. Phases come from `parts.js`; the `ROWMAP` list in `manual.html` ties each `parts.js` row (by position) to its notes, so add an entry there when you append a row.
