# Wreck It Project Design System

## Direction

**Editorial Engineering & Fluidity**: a composed, trustworthy mechanical and electrical engineering website using the Wreck It Project badge logo (`/wreck-it-logo.jpg`), the `Outfit` typeface, and the brand turquoise + warm off-white palette with a full-bleed dark-overlay hero (inspired by `huyuglobal.com/id/united-states-electrical-contractors/`), a floating social/contact sidebar, wave transition, interactive service accordion, staggered product cards, and a curved dark footer.

## Surface mode

The public website is **Persuade**: help prospective customers understand Wreck It Project's services and products, build confidence using real project photography and client partnerships, and provide direct contact paths.

## Visual language

- Keep the `Outfit` typeface and real local imagery (`/wreck-it-logo.jpg`, `/hero/hero.jpg`, client logos, product photos).
- Use deep blue-green ink (`198 31% 13%`), brand turquoise (`175 72% 28%`), and warm off-white (`40 33% 98%`) with subtle `1px` neutral borders and soft turquoise ambient blurs.
- Support both light and dark modes via `ThemeToggler` while keeping crisp contrast on all surfaces.

## Responsive & Accessibility

- Mobile-first from `320px` upward with `overflow-x: clip`, fluid `clamp()` headings, compact mobile floating social bar, and accessible 44px+ touch targets.
- Semantic `<button aria-expanded>` service accordion, keyboard focus rings, and `prefers-reduced-motion: reduce` support.
