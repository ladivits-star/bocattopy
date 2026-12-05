# Project memory

## Product intent & audience

- Restaurant website for "Boca TTO Py" (food delivery/local): menu with categories (pizzas, hamburguesas, combos, papas, lomitos, super panchos), location info, ordering.
- Audience: local customers browsing the menu and ordering; mobile-heavy, responsive expected.

## Brand personality & voice

- Warm, festive, casual; Spanish (Argentine/Paraguayan tone). Currently has a Christmas-season aesthetic that the owner likes and wants kept until the season passes.
- Owner wants "un poco más chuchi" (polished/premium feel) but never excessive or generic.

## Visual design & UX direction

- Overall interface already approved: avoid changing layout/structure; only subtle additions allowed.
- Christmas decor is seasonal: applied via a toggle-like mechanism so it can be turned off later in the year (e.g., January) without code surgery. Keep decorations subtle (Santa hat by logo, gold snowflakes in section headings/footer).
- Header/navbar: social links must be icon-only (Instagram, Facebook, TikTok), not text; "Menú" uses a book icon, "Ubicación" a location icon, "Pedir" button a cart icon. WhatsApp icon lives in the footer only — keep it there.
- Footer retains full social links.
- Menu categories with many items get a "Ver más / Ver menos" collapse (show ~6 items); short categories (Lomitos, Super Panchos) stay fully expanded.
- Card refinements: soft hover elevation, subtle image zoom on pizzas — refined but not showy.
- Avoid: generic template look, clutter/overwhelming the screen, radical interface changes.

## Decisions, constraints & rationale

- TikTok URL set to `tiktok.com/@bocattopy` (inferred from Instagram handle); user said they'd send the actual link — may need correction if different.
- Preserve existing design decisions; user explicitly asked not to touch the interface beyond requested additions.
- All buttons must always remain functional.

## Open questions & assumptions

- Confirm correct TikTok handle/link when user sends it.
- Assumed Christmas theme should be removable seasonally; confirm the toggle mechanism exists and works.
- Exact item-count threshold per category for show more/less may need tuning.