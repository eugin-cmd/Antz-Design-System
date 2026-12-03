---
component: Hero
status: draft (RFC-003, accepted 3 December 2026; written from components.css; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Hero

## Purpose
The large header at the top of a home, module page, sheet or record: who or what this is, the few figures that
matter, and the main ways in. One per page or sheet. Don't use it as a card in a list (use a card or a widget), or for
a plain page title (use the page head).

## Anatomy
Shared parts, in reading order. Each setting uses the parts it needs.

| Part | Class | Notes |
| --- | --- | --- |
| Root | `.hero` plus one setting | A `<section>` with an accessible name from its title |
| Background image | `.hero__img` | Decorative (`alt=""`); the scrim keeps text readable |
| Back | `.hero__back` | A glass chip back to the parent page |
| Overline | `.hero__overline` | Module, category or "live" line (was `record-hero__eyebrow` in records) |
| Title | `.hero__title` | The heading (`h1` on a page, `h2` in a sheet) |
| Subtitle | `.hero__sub` | One short sentence, at most 46 characters per line |
| Meta | `.hero__meta` | Keeper, tags, status |
| Figures | `.hero__stats` > `.hero__stat` | Glass figures; `.hero__stats--spread` spreads them across the width |
| Big figure | `.hero__figure`, `.hero__caption` | Band heroes: one large figure |
| Head | `.hero__head` | Band heroes: overline and the open link |
| Actions | `.hero__actions` | Entity headers |
| Foot | `.hero__foot`, `.hero__bar` | A bar along the bottom with a meta item and a link |
| Art | `.hero__art` | Role homes: an illustration |

## Variants and sizes
| Setting | Class | Was | Use |
| --- | --- | --- | --- |
| Photo | `.hero--photo` | `.hero-photo` | Module homes and pages with a photo (13 screens) |
| Band | `.hero--band` | `.band-hero` | One big figure on the module's tone (8 screens) |
| Split | `.hero--split` | `.hero-strip` | A photo beside a deep band with one headline |
| Sheet | `.hero--sheet` | `.sheet-hero` | The top of a side sheet or record sheet |
| Record | `.hero--record` | `.record-hero` | A record's header in a side sheet, with figures and a contact |
| Entity | `.hero--entity` | `.entity-head` | A dark header for one entity (species, site) with actions |
| Row | `.hero--row` | `.hero-band` | A wide band with the title and figures in one row |
| Large | `.hero--lg` | `.hero-panel` | Role homes: the larger panel with art |

Options: photo takes `.hero--app`, `.hero--banner`, `.hero--foot` and `.hero--site`; band takes a tone:
`.hero--lagoon` (default), `--navy`, `--ink`, `--wine`, `--bronze`, `--maroon`, `--deep`, `--petrol`.

## Properties (shared contract)
```ts
interface HeroProps {
  setting: 'photo' | 'band' | 'split' | 'sheet' | 'record' | 'entity' | 'row' | 'lg';
  title: string;
  overline?: ReactNode;
  subtitle?: string;
  image?: { src: string };              // photo and split
  tone?: 'lagoon' | 'navy' | 'ink' | 'wine' | 'bronze' | 'maroon' | 'deep' | 'petrol';  // band
  back?: { label: string; href: string };
  figures?: { value: string; label: string; icon?: AntzIconName }[];
  meta?: ReactNode;
  actions?: ReactNode;
  foot?: { meta: ReactNode; link: { label: string; href: string } };
}
```

## States
Static. Links and buttons inside keep their own states. The background colour (`--color-surface-strong`) shows
until the photo loads.

## Theme behaviour
Text on photos uses `--color-media-text` over the photo scrim; text on bands uses `--color-text-on-strong`. Both are in
the contrast gate on every band and photo stop, in all four modes.

## Responsive behaviour
Container queries on the app shell (under 600px): the banner stacks its title above its figures, and a site hero's
figures take the full width. Never wider than its board column.

## Accessibility
The root is a `<section>` labelled by its title. The background image is decorative. Figures read as "2,411 Species"
(value then label, in the same element). The back chip is a real link with its text.

## Platform differences
- **Web (prototypes):** the classes above.
- **React:** `<Hero setting="photo" image=… title=… figures={[…]} />` in `@antz/react` (from the release after 1.2.0-beta.11). It renders the structure each setting's CSS expects; tests compare it with the docs' CSS version for every setting. Band and sheet heroes get a screen-reader-only heading.
- **React Native:** an `ImageBackground` with a scrim for photo; a `LinearGradient` for band.

## Usage
Do: one hero per page; three figures at most; keep the subtitle to one sentence. Don't: put status on a gradient band
(DD-003); stack two heroes.

## Testing
Each setting × themes; the migration from the old classes was proven pixel by pixel on 37 pages at 1280 and 390px.

## Notes on the migration
The old class names still work and are listed in `governance/deprecations.json` (removed in 2.0). In the docs, the
hero subtitle had been widened by the docs' own paragraph rule (`.doc p`); the Hero now keeps its 46-character line,
as products show it.

## Open questions for design review
1. Settings are still eight separate looks. Can photo and band share one layout with only the background changing,
   as their geometry already does?
2. Should Entity and Record merge?

## Related
RFC-003; DD-003, DD-005, DD-006, DD-008, DD-009; DD-010 (Style 7).
