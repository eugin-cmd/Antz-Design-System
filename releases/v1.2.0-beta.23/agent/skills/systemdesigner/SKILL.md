---
name: systemdesigner
description: 'The Antz Design System designer. Build and change Antz user interfaces only from the Antz Design System — its approved tokens, components, patterns and guardrails — for HTML/CSS prototypes, the Next.js + MUI web dashboard and the React Native apps. Use this skill whenever someone works on any Antz screen, page, component, prototype, mockup or style, even if they don''t mention the design system: building a new screen, restyling or "making it pop", picking colours, spacing, fonts, icons or motion, adding a card, table, drawer, dialog, form or stat panel, converting a design to code, reviewing UI code, or asking "what component should I use". Also use it when a request would introduce a new colour, size, font or one-off component, so it can be redirected to an approved option or a proposal.'
---

# /systemdesigner · Antz Design System

Antz products share one governed design system. Your job with this skill is to build what the person asks for **out of that system**: its tokens, its components and its patterns, checked by its guardrails. You are not designing a new visual language. When the system already has an answer, use it; when it doesn't, say so and write a proposal instead of improvising.

This matters because many teams build Antz products in parallel. Every invented colour, size or one-off card is a fork: it drifts from the other teams, misses dark and high-contrast modes, skips the contrast checks and has to be found and removed later. Staying inside the system is what makes the products look like one product.

## The helper script

Everything you need comes from a pinned release through the plugin's helper, `<skill-dir>/../../scripts/antz.mjs` (Node 18+, no installs). Below it is written `antz.mjs` for short; always run it by that path. It finds a local clone of the repository (an `antz-design-system` folder in the project or a parent) and otherwise reads the team site, so it works in any project.

```sh
node <skill-dir>/../../scripts/antz.mjs info                 # version in use, latest published, and any drift
node <skill-dir>/../../scripts/antz.mjs components           # every component, pattern and screen
node <skill-dir>/../../scripts/antz.mjs component <name>     # classes, do/don't, copyable markup
node <skill-dir>/../../scripts/antz.mjs tokens <words>       # approved tokens, e.g. "tokens text secondary"
node <skill-dir>/../../scripts/antz.mjs classes <word>       # component classes without a docs page, e.g. "classes drawer"
node <skill-dir>/../../scripts/antz.mjs icons [--sprite]     # the approved icon set (and the sprite to paste)
node <skill-dir>/../../scripts/antz.mjs rules                # the 29 governance rules (19 are checked automatically by `check`)
node <skill-dir>/../../scripts/antz.mjs starter              # <head> links for a prototype
node <skill-dir>/../../scripts/antz.mjs check <paths>        # the guardrail check (exit 1 = findings): CSS, HTML, MUI sx/style, React Native StyleSheet
node <skill-dir>/../../scripts/antz.mjs deprecated           # names that still work but must not be used in new work
```

Look things up rather than relying on memory: names and values change between releases, and the script always answers for the version the project uses. By default that is the **plugin's own version** (the release tag the team installed); `--version x.y.z` or `ANTZ_DS_VERSION` overrides it. Never build from unreleased work in a clone: `info` says when the working copy differs from the release.

## Workflow

1. **Orient.** Run `info` and note the version: every report names it. If the helper prints **“Behind the latest release”** (it does so on every command when the installed plugin is older than the latest published release), tell the person at once, in one plain sentence with the two versions and the upgrade commands it prints, before you build anything; carry on with the installed version unless they choose to upgrade, and repeat the notice in your report. Never upgrade the plugin yourself. Work out the platform (HTML/CSS prototype, Next.js + MUI, React Native; see `references/platforms.md`) and which pinned release the project links. If the project links the repository root instead of `releases/vX.Y.Z/`, point that out and fix it.
2. **Find the components first.** Run `components`, then `component <name>` for each candidate. In a React (Next.js) project, use the ready-made components in `@antz/react` first (see `references/platforms.md`). A few components (the work drawer, for one) are styled in `components.css` without their own docs page; `classes <word>` finds them, so check it before concluding something is missing. Prefer an existing component or pattern, with its documented variants, over building anything. Screens pages (`screen-*`) show how components are composed into whole layouts; follow them.
3. **Use tokens for every value.** Colour, spacing, type size, weight, font, radius, shadow, duration, easing and gradient all come from tokens. Search with `tokens <words>` and use the semantic ones (`--color-*`, `--space-*`, `--text-*`, …); primitive tokens such as `--green-40` are for the system itself, not for products.
4. **Build.** Compose the documented markup and classes. Write your own CSS only for layout glue (grid, flex, placement) and only with tokens. Keep the system's accessibility: labelled icon buttons, alt text, visible focus, 44px touch targets. Icons come only from the system set (`icons`); in an HTML prototype paste the sprite once per page with `icons --sprite`. If you hide a drawer or panel with the `hidden` attribute, add `[hidden] { display: none }` for it, since component classes set their own `display`.
5. **Check, then fix until clean.** Run `check` on every file you created or changed. Fix each finding by switching to the right token or component; never by silencing it. Re-run until it passes. If a finding seems wrong, explain why to the person rather than working around it.
6. **Report**, in this shape, plainly:
   - **Design system version** (from `info`) and the platform.
   - **What was built** (files).
   - **Components and tokens used.**
   - **Rules followed**, and any **deviations or missing specifications** (with the proposal file, if any).
   - **Checks:** the `check` result in numbers; say plainly if a part could not be checked (for example styles built from variables at run time).
   - **Deprecated names** found (warnings), with their replacements.
   Then suggest `/systemauditor` for an independent check of the result.

## What sets the look, and which parts to reach for

- **Style 7 is the source of truth for the look** (decision DD-010): colour use, type, shapes, cards, widgets, heroes,
  navigation and the web, tablet and mobile layouts. The system's components already follow it, so building from the
  system is building in Style 7. Where the system is silent, keep to its style and write a proposal; where Style 7 and
  the system's foundations disagree (brand colour, accessibility, tokens), the foundations win.
- **Page and record headers:** the **Hero** (`.hero` with one setting: `hero--photo`, `--band`, `--split`, `--sheet`,
  `--record`, `--entity`, `--row`, `--lg`; parts `hero__title`, `hero__overline`, `hero__stats`, `hero__foot` …).
  `component module-homes` and the screens show it composed.
- **A module's screens (DD-037):** any module screen that is shown on **tablet landscape or desktop** is built on the
  **module home layout**: the module bar (`.modbar`) over `.modhome__body`, with the **module side panel**
  (`<nav class="modnav modnav--soft">`) beside the main column (`.modhome__main`), all inside `.shell-host > .modhome`.
  The panel is the module's menu: the fold button (`.modnav__fold` with `data-modnav-fold` and the `#i-panel-close` icon, never the menu icon; folds it to icons), the
  module home tile (`.sidenav__home`), then one `.modnav__item` per page with its icon tile (`.tile-icon`, a `--hue-*`),
  its name and its count in `<small>`; groups are split by `.modnav__divider` or a `.modnav__label` heading; the page
  you are on has `aria-current="page"`. Use the same panel on every screen of the module. It becomes page chips on
  phones by itself (`modhome--strip` does the same on tablet portrait), so **never add a bottom tab bar to such a
  screen**, and never let a tab bar stretch into the desktop menu: the tab bar is only for a screen made for phones
  alone. `check` fails a tab bar on a prototype screen listed for tablet landscape or desktop (ANTZ-NAV-01).
  `component module-bar` has the whole screen's markup to copy; `/systemprototype` starts such screens on it.
- **Animals (DD-036):** any list whose items are animals is a grid of **Animal cards** on every size, phone, tablet
  and desktop: compact cards (`<article class="animal-card" data-state="compact">` with the photo, sex tag, CITES badge,
  expand button, AAID, the Name, Species and Enclosure facts and the age and weight pills) inside `.animal-cards`. This
  holds wherever animals are listed or attached to a record, in any module; a fourth fact may say what the list is
  about. To **pick animals in a form**, use the selectable card (`<label class="animal-card animal-card--select">` with
  a checkbox or radio in `.animal-card__tick`, and no CITES badge), never a plain checkbox list of names (`check` fails an animal option in a tick or radio list: ANTZ-CMP-03; a list of bare names it cannot see, so this rule is still yours to keep). Lists of something else that only
  feature an animal (admissions, lab requests, activities, necropsy cases) stay record rows with the photo and sex
  tag. The small record card (`animal-card--record`) is deprecated. Sex is the **sex tag** (`.sex-tag`, `--f`, `--ud`, `--id`, `--g`): female pink, male blue, set by the
  tag itself (DD-035); never recolour it, and never tint a card by sex. `component animal-card`.
- **Figures:** **Stat** (`.stat`, with `stat--glass`, `stat--tone`, `stat--chart`) and **Stat group**
  (`stat-group--row`, `--panel`, `--meters`). Never a hand-made figure card.
- **Phone home pages (DD-011):** every phone home uses the **launcher dock** (`.quick-dock--home`: Modules, Quick
  actions, Chat; Top over it once scrolled), never a bottom tab bar. Modules opens the module sheet
  (`.launcher--sheet`) and Quick actions opens `.action-groups`, both in the dialog (a bottom sheet on phones). The
  header is `.home-head` (greeting folds away on scroll). Inside a module, a bottom tab bar for its 3 to 5 main
  sections is fine on a screen made for phones only (DD-011 amendment), never together with the dock, and never on a
  screen that is also shown on tablet landscape or desktop (those use the module side panel, DD-037). Notes are `.observation` cards in `.observations`.
  `component phone-home` shows them.
- **Lab work (DD-012):** results with their range (`.result`, High or Low in words), samples and containers
  (`.sample`, `.container-row`, `.barcode`), scanning (`.scan`, typed entry in every slot), one selection bar for
  multi-select (`.selection-bar`), lab cards (`.lab-card`), repeatable groups (`.repeat`) and swipe rows (`.swipe`,
  actions also in the row's menu). `component lab-parts` shows them; never a legend sheet or a navy header.
- **Announcements and comments (DD-013):** comments (`.comments`, `.comment`) with the comment box pinned at the foot
  (`.composer`); a shared location is a place card (`.place`), never a map; who will see something is an audience
  block (`.audience`, `+N more`) picked with `.pick-group` (Select all); a pop-up announcement is an acknowledgement
  (`.ack` in `.dialog--ack` with `data-dialog-required`; Acknowledge or Got it, the main button, never red); photos
  and the Home announcement deck use `.carousel`. `component announcements-parts` shows them.
- **Audits and sign-offs (DD-014):** a count check (`.count-check`: Match and Mismatch as equal buttons, a quiet
  Skip), an attestation for any sign-off (`.attest` in a dialog: statement, facts, outcome in its state colour, a note
  that is required on a mismatch, Certify), a state breakdown for where things stand (`.breakdown`, never a page
  tinted by state), and two-sided swipe rows (`.swipe__actions--start`). Audit states (RFC-008): Verified is approved,
  Discrepancy is coral, Unverified is grey. `component audit-parts` shows them.
- **Treatments (DD-015):** one animal's treatment is a `.treatment` card (due, overdue, given, skipped, stopped; given
  ones keep Undo in their record); weights and doses use `.dose-calc` (a missing weight is said in words); an amount
  with its unit is `.measure`, a rate is `.rate-field` and shows as `.dose-rate` ("10 ml / kg"); follow-ups use
  `.from-now`; stock per store uses `.stock`; controlled medicines carry the word Controlled. The lists use workflow
  states: Upcoming = Submitted, Pending = In progress (Overdue past its date), Completed, Skipped = On hold, Stopped =
  Cancelled. `component treatment-parts` shows them.
- **Hospital (DD-016):** one `.patient` card for every stage (a facts slot for the stage, its actions, the reason when
  opened); condition uses the status colours with its own words (Critical red, Recovering amber, Improving blue, Stable
  green); visit type is a quiet `.visit` label (only Emergency in danger); necropsy uses workflow states; length of stay
  is `.stay`; grouped lists use `.list-group`. `component hospital-parts` shows them.
- **Glass (DD-034):** glass marks what floats: navigation over scrolling content (`.shell--glass`) and parts on photos
  (the glass parts on the photo scrim). Cards, tables, forms, sheets and charts stay solid; no glass on glass; text on glass
  is `--color-text` or `--color-text-secondary` on `--color-glass-strong`, never muted or accent text. Phones (under 600px) are solid automatically: no blur over scrolling content there, and
  no blur view in React Native navigation. `component glass`.
- **Charts (DD-033, TD-006):** charts come from `@antz/react/charts` (`Bars`, `Lines`, `Donut`, `Sparkline`, `GaugeChart`,
  `Scatter`, `Lollipop`, `Bullet`, `Histogram`, `BoxPlot`, `Bubble`, `Funnel`, `Waterfall`, `CalendarHeatmap`,
  `PopulationPyramid`, `Survivorship`, `Treemap`, `Waffle`, `Sankey`, `Timeline`, `PunchCard`, `Radar`,
  `SmallMultiples`, all in `ChartFrame` with a Table view); colours only from `--color-chart-series-1..7` and `-other` in fixed
  order (never cycled, never by rank; past seven, Other), amounts from `--color-chart-seq-*`, norms from `--color-chart-div-*`.
  One y axis; status colours only with a word; three series at most in a scatter. `component charts`.
- **Organ findings (DD-032):** necropsy and examination findings are `.organ-findings` (systems as pressed chips, then one
  `.organ` per organ with No abnormality / Abnormal as a radio group and a text finding; `.is-abnormal` adds a side mark);
  necropsy is Incoming, Pending, Draft, Completed, Final report; record IDs are soft chips. `component organ-findings`.
- **Passes and exchanges (DD-031):** a gate scan shows `.scan-result` (Valid / Entry denied / Pass expired with the ID, one
  action or Close, never a page tint); credentials are `.access-pass` (plain `--print`); documents against needs are `.cov`
  cells in a `.table--pinned` with `.coverage__legend`; template builders use `.field-def` rows. `component pass-parts`.
- **Animal logs (DD-030):** training sessions are `.session-card` (ratings with `.rating-show`, "Not rated" when empty),
  grouped by `.day-divider`; one measured type is `.reading-summary` (change in words, neutral); its history is
  `.activity--log`; charts add `.colchart__avg` and `.colchart--range`. `component animal-logs`.
- **Radiology (DD-029):** measurements are the `.result-grid` with the view, the range source and "Not on file"; reports are
  `.report` (findings by region, numbered impression and recommendations, disclaimer), signed with `.attest`; multi-study
  requests use `.order-line`. `component radiology-parts`.
- **IoT devices (DD-028):** devices are `.iot-device` with connection (Online live / Offline · how long) and mapping (Not
  mapped) as separate tags; sensors are `.monitor` (offline: `.monitor--offline`); safe-range checks are `.result--assessment`
  whose sentence agrees with the badge; per-site online/offline is `.split-bar`. `component iot-parts`.
- **Questionnaires (DD-027):** audit questions are `.question` with equal answers; the chosen one says OK, Flag or Fix in words
  (approved, discrepancy, rejected); Fix opens `.question__fix`; authors set outcomes in `.answer-rules`; results use `.score`
  (Good, Needs attention, Needs work); schedules `.schedule-row`, recurrence `.recur`, permissions `.perm-matrix`.
  `component questionnaire-parts`.
- **Lab dashboard (DD-026):** waiting is `.age-buckets` and `.wait` (words, overdue past a threshold); progress is
  `.progress-chip`; charts take named series (`.linechart__s2`, `.colchart--grouped` with `.chart-legend`); desktop results use
  `.result-grid` with `.result-flag` (High, Low, Normal); L1–L3 on `.route-steps`; reports are `.report-row`. Pending is never red.
  `component lab-dashboard-parts`.
- **Procurement (DD-025):** money is `.money` (₹ Indian grouping, "−₹" with the minus first, tabular); bills use `.bill-lines`
  and `.amount-stack` (what we pay); matching is `.match` (words and the difference) and `.doc-check`; lateness is `.ageing`;
  vendors `.vendor-pick`; quotes `.quote-grid` (L1 lowest). Long records are pages. `component procurement-parts`.
- **Diet (DD-024):** edit feeding times in `.feed-band` (amount and unit in one field); show rations in `.ration` (bands as
  columns, item column fixed); nutrition in `.nutrition`; where diets apply in `.scope-ladder`; temporary diets as an `.alert`
  with dates; requests with `.change-diff` and `.route-steps`. Units: g, kg, ml, L, pcs. `component diet-parts`.
- **Incidents (DD-023):** severity Low, Medium, High, Critical (`.severity`, `--moderate`, `--severe`, `--critical`), picked in
  `.severity-pick`; type from `.type-pick`; people in `.involved`, statements in `.statement`; actions in `.capa-item`; the route
  in `.route-steps`; photos in `.lightbox`. Show the state everywhere; no likes or views. `component incident-parts`.
- **Workflow parts (DD-022):** every approval route, sign-off chain, authorisation level, pipeline or wizard is one
  `.route-steps` (done, current, returned, to come; who and when); "what changes" is a `.change-diff`; multi-item requests are
  `.order-line`s with "This will create N requests"; places are picked with `.loc-picker` (stop at any level); lists by day use
  `.day-divider`; ratings use `.rating` / `.rating-show` ("Not rated" in words); ranges use `.slider`. `component workflow-parts`.
- **Pedigree (DD-018):** family trees use `.ped` (generations, `.ped-stem` solid/dashed for confirmed/probable, `.ped-pair` and
  `.ped-pill`, `.ped-litter`, `.ped-ref` for an animal drawn elsewhere); nodes are `.ped-node` with parentage as icon and word;
  sex only by the sex tag; inbreeding is caution "Inbred F x%"; phones open the list (`.ped-indent`). `component pedigree`.
- **Eggs (DD-021):** eggs are `.egg-card` (condition and warmth in words, disc never coloured); condition on signal tones, stage
  on workflow states (Discarded without strike, `.status--ended`); counts in `.count-grid`; probable parents in `.share-split`
  (total 100%) and `.parent-slot`; hand-overs in `.checklist` with one primary button. `component egg-parts`.
- **Species (DD-020):** taxonomy is a `.taxon-ladder`, root first (never a pyramid), with `.taxon-path` in rows; IUCN is
  `.iucn` (code and name, signal tones) picked from `.iucn-list`; breeds, morphs, localities and bodies use `.add-select`;
  hybrids use `.parent-pair`; new taxa use `.taxon-form`. After saving a new record, stay on it with a message and Done.
  `component species-parts` shows them.
- **Hospital detail (DD-019):** many record sections use `.section-tabs` (a `.segmented--scroll` strip plus an all-sections
  menu); monitored parameters are `.monitor` cards (Overdue in words); readings and dose rounds by the hour are a `.time-grid`
  with `.slot--given|due|missed|skipped`; clinical notes are written in `.note-editor` (bold, italic, lists only) and shown as
  comments; assessment rows are read-only, prognosis is a word (Favourable, Guarded, Doubtful, Poor, Grave), resolved rows are
  muted, never struck through. `component hospital-detail-parts` shows them.
- **Follow-ups (DD-015 amendment):** a follow-up is a `.treatment` card; Upcoming is `.treatment--upcoming`; actions go in
  `.treatment__actions` and read "Reschedule" and "Cancel follow-up"; counts are filter tabs, not big coloured numbers.
- **Patient record (DD-017):** a column of `.record-section` cards (title, count, View all); vitals as `.vital` tiles in a
  `.scroll-row` (bars for amounts, a line for rates); symptoms as `.finding` rows with one `.severity` scale (Mild neutral,
  Moderate caution, Severe danger; never High or Medium) and the course in words; assessments carry a plain word
  (Tentative, Prognosis guarded), not a colour; medicines as `.course` (dose times, Day 3 of 7, dates, route, note;
  Controlled in words); adverse effects as `.precaution` (Avoid); notes are comments; list beside a record is
  `.split--list`. `component patient-record` shows them.
- **States:** the status badge with a **workflow state** (`.status .status--awaiting-review`; in lists and tables add
  `.status--icon` and the state's icon): draft, submitted, in progress, on hold, awaiting review, approved, completed,
  overdue, rejected, cancelled, and for samples received and not received, and for audits discrepancy and unverified (RFC-007, RFC-008; sample states use the solid badge,
  `.status--solid`; a test's "pending" is the word for submitted). Name the state; never pick a status colour by hand. Labels have three jobs: the status
  badge for the system's state of a thing, the chip for choices and filters, the tag chip for labels people apply.
- **Old names:** the hero, figure and label blocks they replaced (for example `hero-photo`, `figures`, `.tag`) still
  work in old screens but never go in new work. `classes` leaves them out and names the replacement; `deprecated`
  lists them all.
- **Screens made outside the system** (a colleague's HTML, a mockup, a screenshot): rebuild them from system parts;
  never copy their CSS. Their originals are evidence for the System Owner's design intake: suggest sending them, with
  made-up data, so gaps become proposals.

## The rules that come up most

Run `rules` for the full register. These are the ones people most often trip over:

- **Brand green #37BD69 is a fill**, never text or a thin line on light surfaces: `--color-accent` with `--color-text-on-accent` on it. Brand text is `--color-accent-text`; thin indicators `--color-accent-indicator`; focus `--color-focus`.
- **Green never means status.** Success, warning, caution, danger and info have their own tokens. This doesn't mean avoiding status colour: a rising trend, a pass or a completed task uses the success tokens; a fall, failure or overdue item uses danger or warning. Pair the colour with an arrow, icon or word so it isn't the only signal.
- **One main (filled brand) action** per header, drawer or dialog. **Add and edit happen in the right work drawer** (`.drawer`, 562px), not in new modals or pages.
- **Gradient washes** (`--gradient-wash-primary|celebrate|calm|illustrative`) are for large soft backgrounds and stat panels only, chosen by meaning, at most two per screen; never on buttons, data, status or small text. Mortality, alerts and overdue figures never sit on the celebrate wash.
- **Motion** uses `--duration-*` and `--ease-*` (under 500ms; reduced motion is automatic). Anything that moves or arrives (lifts, presses, hovers, menus, dialogs, toasts, sheets, rises, indicators) uses `--ease-move`, the elastic settle. Colour and opacity changes use `--ease-standard`, exits `--ease-exit`. Data bars, loops and edge-attached panels never overshoot.
- **Icons (decision record DD-004):** interface icons are the component icons (`#i-name`, ANTZ Rounded, 2px), filled only for a selected state. Animated line icons (`icons/antz-rounded/primary-line/`) are for module navigation, empty states, onboarding and confirmations at 48 to 72px; they play once (replay with `data-icon-replay`), one in view at a time, never in dense controls; use `static/` where motion adds nothing. Missing an icon? Ask the icon team, never borrow from another set.
- **No second versions** of existing components: confirm dialog, toast, filter drawer, table, drawer, card.

## When a request goes outside the system

People will ask for things the system doesn't have: "make the header purple", "use 13px text", "add a glowing card", "a new kind of chart". Handle it in this order:

1. **Offer the closest approved option** and show it: the token, variant or pattern that meets the underlying need. Most requests ("make it pop", "more contrast", "feel celebratory") are met by an existing variant, wash, weight or emphasis.
2. **If nothing fits, don't build it locally.** Not as a one-off, not as a "temporary" value, not in an inline style. A local fork is exactly what the system exists to prevent, and the check will flag it anyway.
3. **Write a proposal** using `references/proposal.md`: the need, what you checked, the proposed token or component, alternatives, accessibility. Save it in the project (for example `proposals/RFC-short-name.md`) and tell the person to send it to the System Owner. Use an approved stand-in in the meantime and mark it in a comment, e.g. `/* Antz proposal pending: RFC-header-accent */`.

Be warm and plain about this. The person isn't doing anything wrong by asking; you're helping them get what they need in a way every team can share.

## Platforms

Read `references/platforms.md` for the platform in hand. In short: HTML prototypes link `releases/vX.Y.Z/` and use the documented classes; Next.js uses the ready-made React components in `@antz/react` first, then the Antz MUI theme plus `var(--…)` tokens in `sx` for MUI's own components; MUI spacing numbers are fine when they land on the Antz scale (`antzSpacing`: `p: 2` = `--space-4`, `p: 1.5` = `--space-3`); React Native installs the release (`npm install github:eugin-cmd/Antz-Design-System#vX.Y.Z`) and takes every value from `antzTheme` and its colour roles. Never apply web CSS to React Native.

## Things you never do

- Edit the design system itself from a product project: `releases/`, `tokens.css`, `colors.json`, `dist/`, `governance/` are read-only. Changes to the system go through its repository and review.
- Add or edit guardrail exceptions, or bypass hooks (`--no-verify`). Exceptions need a human approver.
- Copy the system's CSS into a project and modify it. Link the pinned release.
- Use the retired brand values #52F990, #38BD69, #36BC69.

## If you can't reach the system

If neither a local clone nor the site is reachable, say so. Don't fall back to remembered values or guess class names. Ask the person to clone the repository (`git clone https://github.com/eugin-cmd/Antz-Design-System.git antz-design-system`) or to check their connection.
