# travel

Personal travel planner. Plain HTML/CSS/JS, no build step, no backend.

- `index.html` loads `assets/app.js` and every trip file in `trips/`.
- A trip is one file in `trips/` that registers itself on `window.TRIPS` (see `trips/popbowl-2026.js`). To add a trip, copy that file, change the data, and add a `<script>` tag to `index.html`. With more than one trip, a picker appears under the title (or use `?trip=<id>`).
- Plans save in the browser (localStorage key `travel:plan:<trip id>`). Estimates carry their source and the date checked in the trip file.
- Public site: no addresses, names or account details. Keep it that way.
- Magic Kingdom day: `disney` in the trip file holds the dated facts and sources (ticket, parking, bag rules, food plan, crowds); section 6 of the page has the toggle and inputs. A saved plan from before this day was added is moved to the new default dates once (`v: 2`).
