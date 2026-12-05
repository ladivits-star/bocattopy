# Project memory

## Product intent & audience

- Restaurant website for "Boca TTO Py" (food delivery/local): menu with categories (pizzas, hamburguesas, combos, papas, lomitos, super panchos), location info, ordering.
- Audience: local customers, **overwhelmingly mobile** — owner emphasized mobile-first usability; excessive scrolling was a pain point and mobile UX was reworked to reduce it.

## Brand personality & voice

- Warm, festive, casual; Spanish (Argentine/Paraguayan tone, voseo in UI copy like "Consultá el precio").
- Christmas-season aesthetic the owner likes; keep until season passes.
- Owner wants "un poco más chuchi" (polished/premium) but never excessive or generic.

## Visual design & UX direction

- Overall layout approved; only subtle additions allowed. Avoid generic template look, clutter, radical changes.
- Mobile-first adjustments: smaller pizza images on phones, more compact cards/section spacing, reduced Hero and Visitanos heights to cut scrolling.
- Christmas decor is seasonal via a toggle-like mechanism (removable in January); subtle (Santa hat by logo, gold snowflakes in headings/footer).
- Header/navbar: social links icon-only (Instagram, Facebook, TikTok); "Menú" book icon, "Ubicación" location icon, "Pedir" cart icon. WhatsApp icon footer-only.
- Menu categories with many items use "Ver más / Ver menos" (~6 items); short categories stay expanded.
- Card refinements: soft hover elevation, subtle image zoom on pizzas.
- Cart UX: floating bottom-left button with item count, opens a panel; +/- quantity controls, remove items; product cards have "Agregar" and "Pedir" side by side.
- Avoid: heavy scroll on mobile, clutter.

## Decisions, constraints & rationale

- **Cart added**: multi-product cart with WhatsApp checkout — full order sent as one WhatsApp message. If prices are missing/unconfirmed, no total is shown ("Consultá el precio") but ordering still works; owner accepted omitting the total rather than blocking.
- Cart persists on the device (localStorage-like persistence) so it survives page reloads.
- TikTok URL set to `tiktok.com/@bocattopy` (inferred from Instagram handle); user may send correction.
- All buttons must always remain functional; preserve prior design decisions.

## Open questions & assumptions

- Confirm correct TikTok handle/link when user sends it.
- Verify the Christmas theme toggle mechanism works for seasonal removal.
- Tune "Ver más" item threshold (~6) if owner requests.
- Cart: whether prices will be filled in later (currently some items show total as "Consultá el precio").