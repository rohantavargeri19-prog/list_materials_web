# list_materials_web

A one-page bill of materials for Ro's room system: **the Hub** (wall base station and node PCB), **the Door Dock** (door hub and lights) and **the Drone Guard** (pop-up drone and pad). It lists every part still to buy, with Indian shop links and prices, styled as a 1900s blueprint schedule.

- `index.html`: the page (styles and script inline)
- `assets/parts.js`: the list itself. Edit a price, shop or quantity here and the page recalculates totals.

Prices marked "checked" were read from the shop page on the date in `parts.js`; "est." prices are estimates. Ticks for ordered items are kept in your browser only.

Hosted with GitHub Pages from the `main` branch root.

## Field manual

- `manual.html`: every part sorted by building phase and then by kind. Hover a card to see its board drawing with the components lifting off; click it to open that part's own page.
- `part.html?p=<id>` (e.g. `part.html?p=ld2410c`): a separate page per part with a drawn top view of the board. Hover a component and it is picked up off the board with a shadow underneath; click it for what it is, what it does on this board and what kind of part it is. Below: pin diagram, pin-by-pin table, specs, Q&A and datasheet links.
- `assets/knowledge-a.js`, `assets/knowledge-b.js`: notes, pins and Q&A per part. `assets/knowledge-art.js`: the board drawings (`[type, x, y, w, h, partIndex, opts]` per component). `assets/manual-core.js`: shared code (phases, pin diagram, drawing engine). `assets/manual.css`: shared styles.
- Phases come from `parts.js`; `ROWMAP` in `manual-core.js` ties each `parts.js` row (by position) to its notes, so add an entry there when you append a row.
