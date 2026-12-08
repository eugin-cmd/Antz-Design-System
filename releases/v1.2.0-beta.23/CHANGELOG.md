# Changelog

All notable changes to the Antz Design System. Versions follow semantic versioning: patch for fixes, minor for additions, major for anything renamed, removed or changed in meaning. Every version listed here is published under `releases/` and tagged in Git.

## 1.2.0-beta.23 (8 December 2026)

**For teams adopting the system.** The agent now builds a module's desktop screens with the **module side panel** (icon tiles, counts, the module home tile and a fold button), as in the source of truth; before, it stretched the phone tab bar into a plain side list. The side panel eases when it folds and has its own fold icon. **Expect one new failure:** `check` now fails a tab bar on a prototype screen listed for tablet landscape or desktop (ANTZ-NAV-01); rebuild that screen on the side panel, or list it for phones only. The folded panel is slimmer (68px, was 82px).

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.23`. CSS, themes and React: change `v1.2.0-beta.22` to `v1.2.0-beta.23` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.23`).

### Agent: module screens use the module side panel on desktop (DD-037)
- A module screen shown on tablet landscape or desktop is now built on the module home layout with the **module side panel** (icon tiles, counts, the module home tile and the fold button), as in the source of truth. Before, the agent built every screen on the phone shell, whose tab bar stretched into a plain side list on desktop.
- The agent's instructions name the side panel and when to use it; `component module-bar` returns the whole screen's markup to copy; a new prototype screen listed for tablet landscape or desktop starts on that layout.
- New check **ANTZ-NAV-01**: a tab bar on a prototype screen that `screens.json` lists for tablet landscape or desktop fails. A tab bar on a phone-only screen still passes.
- Reference screens that still show the tab bar as a desktop rail are unchanged and are to be reviewed.

### Side panel: folding and expanding ease
- The module side panel no longer snaps when it folds to icons or expands. Its width eases (`--duration-moderate`, `--ease-standard`) and the words fade; the icons stay in place. Instant under reduced motion.
- Folded, the panel is now the system's folded width (`--size-sidenav-folded`, 68px; it was 82px), and page names in the panel stay on one line.

### Side panel: its own fold icon
- The fold button now shows a side panel icon with a chevron (`#i-panel-close`; `#i-panel-open` once folded) instead of the menu icon. Two new interface icons, drawn in the interface icon style; the ANTZ Rounded set has no equivalent yet.

## 1.2.0-beta.22 (8 December 2026)

**For teams adopting the system.** The agent now warns, unprompted, when it is behind the latest release. The React package gains a side nav (`SideNav`), so dashboard menus are placed, not re-coloured. A new five-page guide for designers walks through building a module's screens with the agent. No markup changes are needed.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.22`. CSS, themes and React: change `v1.2.0-beta.21` to `v1.2.0-beta.22` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.22 react`). Agents installed from beta.21 or earlier need this one upgrade by hand; from beta.22 on they say when a newer release is out.

### Agent: warns when it is behind the latest release
- An agent installed from an older release now says so on every command, unprompted: the version in use, the latest one, how many releases behind, and the three upgrade commands. The skills tell the agent to pass this on before building and again in its report. Before, it only said so when asked. A version pinned on purpose (`--version`, `ANTZ_DS_VERSION`) stays quiet. Agents already installed from beta.21 or earlier do not have this; they gain it once upgraded.

### Guide: building a module's screens with the agent
- New five-page PDF for designers, `assets/downloads/antz-design-system-module-guide.pdf`: ten steps from installing the agent to a checked, shared prototype, a review-by-eye list for what the check cannot see, and a table of what goes wrong and how to tell. `node tools/guide.mjs` now builds both guides.

### React: Side nav
- New `SideNav` component in the React package: the side nav from the Navigation page, light or deep green, with icons, counts and separators. The component marks the current page (soft tint and accent text), so a dashboard menu no longer has to be styled by hand or re-coloured from an older one. The agent's platform notes list it.

## 1.2.0-beta.21 (7 December 2026)

**Polish, and one new check.** Long facts on a narrow Animal card wrap instead of being cut off. The side rail's highlights ease in. Full-width pill tabs are taller and padded on all four sides. The selectable Animal card drops the CITES badge. The guardrail check now fails an animal offered in a plain tick or radio list (ANTZ-CMP-03). No markup changes are needed.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.21`. CSS, themes and React: change `v1.2.0-beta.20` to `v1.2.0-beta.21` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.21 react`).

### Pill tabs: taller, with room on all four sides
- The pill segmented control used as a row of tabs (full width, `segmented--pill segmented--block`) is now as tall as a control (42px, 36px in compact density) with padding around the tabs and inside them. It was 28px, which left a count badge almost touching the edges. A pill tab that carries a count outside a full-width row also gets more height. The small pill toggle is unchanged. No markup change.

### Side rail: highlights ease in
- The tab bar shown as a side rail on tablet and desktop now eases its hover and current-page highlight and its text colour, as the bottom bar's pill already did. Before, they snapped. Instant under reduced motion. No markup change.

### Guardrail check: animals in a plain tick list (ANTZ-CMP-03)
- New rule, checked automatically: an animal offered as an option in a plain tick or radio list fails the check, and the message names the selectable Animal card (DD-036). The check recognises an animal option by its sex tag. A list of bare names has nothing to recognise, so that case still relies on the design agent's instructions and on review.

### Animal card: long facts wrap instead of being cut off
- On a narrow Animal card (a phone, or a tight grid) a long name, species or enclosure now wraps to a second line. Before, it was cut off after a few letters with an ellipsis. A value never takes more than two lines.

### Selectable Animal card: no CITES badge
- The selectable Animal card's photo now carries only the sex tag and the tick. The CITES badge crowded the photo on a phone, where the card is narrow. Markup that still includes the badge has it hidden.

## 1.2.0-beta.20 (7 December 2026)

**Animals, glass and polish.** Any list of animals is now a grid of Animal cards on every screen size, with a new selectable Animal card for picking animals in a form; the small record card is deprecated (DD-036). Sex tags are pink and blue with dark letters, and the mortality tag stays deep red in every mode (DD-035). Glass arrives as a treatment for navigation over scrolling content, from tablet up; phones stay solid, because blur slows them (DD-034). Record rows get a padded, rounded hover, and dividers inside the measure field and the split button no longer touch the border.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.20`. CSS, themes and React: change `v1.2.0-beta.19` to `v1.2.0-beta.20` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.20 react`). No markup changes are required. Sex tags, record row hovers and the phone home's docks look different after the upgrade; replace `animal-card--record` with the Animal card when you next touch a list of animals. 973 tokens.

### Record rows: a padded, rounded hover
- **The hover and focus fill on record rows (`.rec`) has space on both sides and rounded corners,** at every width. The row now carries the side padding, so its content sits where it did. The hairline between rows is inset to the content and clears around the hovered row. No markup changes.

### Dividers inside controls stop short of the edge
- **The measure field** (a value with a unit picker, `.measure`) **and the split button** (`.btn-split`) drew their divider edge to edge, so it touched the border and the focus ring. The divider is now a shorter line with space above and below. No markup changes.

### Sex tag colours (DD-035)
- **Female is pink and male is blue,** with dark letters: Error 300 and Info 300 on the animal card, record card and table thumbnails, and matching soft versions for the small tag in lists. The old female brick red sat too close to the mortality red.
- **The mortality tag stays deep red with a white letter in every mode.** In dark mode it used to turn a light pinkish red.
- Ten new tokens (`--color-sex-…`): 973 tokens. No markup changes. React Native: `roles.sex.M` and `roles.sex.F` carry the new colours, and `roles.sex.mortality` is new.

### Lists of animals (DD-036)
- **Any list whose items are animals is a grid of Animal cards on every size,** phone, tablet and desktop. Compact cards go in `.animal-cards`; a fourth fact can say what the list is about. Recently added, the Animals home and the enclosure sheet are converted.
- **New: the selectable Animal card** (`animal-card--select`) for picking animals in a form. The card is the label of a checkbox or radio on the photo.
- **Deprecated: the record card** (`animal-card--record`). It still works and the checker reports it. Replace it with the Animal card.
- Lists of something else that feature an animal (admissions, lab requests, necropsy cases, activities) stay record rows.

### Glass (DD-034)
Glass as a treatment, not a theme (the System Owner chose it over a full glass theme):
- **Glass navigation:** `.shell--glass` makes the top bar glass with content scrolling under it, and floats the rail.
- **`--color-glass-strong`:** glass that keeps text and secondary text at 4.5:1 even over black or white; solid in high contrast. The contrast gate now checks translucent colours at their worst case.
- **Phones stay solid:** under 600px nothing blurs over scrolling content, because blur slows lower-end phones. Glass navigation keeps its layout on a solid surface, and the docks and the folded home header from beta.14 are now solid on phones too. Glass parts on photos are unchanged. React Native: solid navigation, no blur view.
- **Solid fallbacks** for reduce transparency (OS setting or `data-transparency="reduce"`), high contrast and browsers without blur, also for the existing dock and folded header.
- Docs: Foundations › Glass; Screens › Lab dashboard and Patient record with glass navigation.

## 1.2.0-beta.19 (6 December 2026)

**Charts for Antz dashboards** (DD-033, TD-006). A full chart collection with every colour from the colour system: 22 chart tokens (seven series colours and Other, an amounts ramp, an above-and-below scale), all steps of existing colour families, chosen by a validator for colour-blind separation in light and dark and checked at 3:1 in all four modes. Twenty-three chart components in a new entry point, `@antz/react/charts`, built on MUI X Charts (MIT; the paid edition is not used): bars and columns, lines and areas, donut, sparkline, gauge, scatter, bubble, lollipop, bullet, histogram, box plot, funnel, waterfall, Sankey, treemap, waffle, calendar heatmap, timeline and Gantt, punch card, radar, small multiples, population pyramid and survivorship curve. Every chart sits in one frame with a legend and a Table view, follows light, dark and high contrast, stops animating under reduced motion, and its custom parts work from the keyboard. A new Charts section on the docs site has eleven pages with live examples. The Design System Agent can build them: React examples for products and HTML examples for /systemprototype screens on every chart page.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.19`. CSS, themes and React: change `v1.2.0-beta.18` to `v1.2.0-beta.19` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.19 react`). For charts, also install `@mui/x-charts @mui/material @emotion/react @emotion/styled`. The existing CSS charts now use the series colours, so they look slightly different. 960 tokens.

### Charts (DD-033, TD-006)
A chart collection for Antz dashboards, with every colour from the colour system:
- **Chart tokens:** seven series colours and Other, an amounts ramp and an above-and-below scale (22 tokens, all steps of existing families, validated for colour-blind separation in light and dark; every series 3:1 on the chart surface in all four modes).
- **React charts** in a new entry point, `@antz/react/charts`, on MUI X Charts (MIT; optional peer dependencies): `Bars`, `Lines`, `Donut`, `Sparkline`, `GaugeChart`, `Scatter`, all in the `ChartFrame` with a legend and a Table view.
- **Batch 2:** `Lollipop`, `Bullet`, `Histogram`, `BoxPlot`, `Bubble`, `Funnel`, `Waterfall`, `CalendarHeatmap`, `PopulationPyramid` and `Survivorship`; custom charts take keyboard focus and show values like the library's.
- **Batch 3:** `Treemap`, `Waffle`, `Sankey`, `Timeline` (Gantt), `PunchCard`, `Radar` and `SmallMultiples`; labels on coloured tiles pick dark or white ink by contrast.
- **The agent can build charts:** it lists the Charts pages, every chart page has a React example and a Prototype (HTML) example built from the live chart's data, the prototype starter offers the chart script so a `<div data-chart>` becomes the real chart, and /systemprototype says how. Every React example is typechecked in the React build.
- The existing CSS charts use the series tokens.
- Docs: a new Charts section: Chart foundations, Bar and column charts, Line and area charts, Donut sparkline and gauge, Treemap and waffle, Scatter and bubble, Radar and small multiples, Distribution charts, Flow charts, Time and calendar, Animal populations.

### Fixes
- **Docs: the menu drawer collapses to its rail.** A ☰ at the top of the rail folds the page list away and keeps the ☰ and section icons visible; the ☰ or any section icon opens it again, and the page widens while it is collapsed. Collapsing and expanding move the drawer, the page and the banners together on the slow in-out curve, with the page list fading rather than reflowing; the ☰ sits centred in the collapsed rail. On phones the top-bar ☰ opens the drawer and the drawer's ☰ closes it; on wide screens the top-bar ☰ is gone, so there is one button for one job.
- **Docs pages always link the current CSS.** `tools/docs.mjs` rewrote the theme tester's screen file after hashing the assets, so pages carried the previous hash until docs ran again (after the beta.17 and beta.18 releases, until the After commit). A self-test checks every page's hash.

## 1.2.0-beta.18 (5 December 2026)

A fix release for the Design System Agent. Its `check` and `audit` commands crashed when run from the team site (every release from 1.2.0-beta.11 to beta.17), so product teams couldn't check or audit their code with it. Both work again. Three new screens are also back in the docs navigation and in the agent's component list.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.18`. CSS, themes and React: change `v1.2.0-beta.17` to `v1.2.0-beta.18` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.18 react`). No visual changes; 938 tokens.

### Fixes
- **Agent `check` and `audit` work again from the team site.** Since 1.2.0-beta.11 the checker listed `pages/` on start-up, which the agent's download cache doesn't hold, so both commands crashed unless run inside a clone. The checker now builds its default list only when no files are named. A self-test runs it from a cache-shaped folder.
- **Three screens were missing from the docs navigation** (Gate scan, Animal exchanges, Necropsy report), so the sidebar and the agent's component list didn't reach them. A self-test now fails if any docs page is left out.

## 1.2.0-beta.17 (5 December 2026)

The big design intake: sixteen designer prototypes reviewed screen by screen and built in the Style 7 look, one way per job. **Medical**: the patient record (DD-017), hospital detail with monitoring and the dose time grid (DD-019), radiology reports (DD-029) and organ findings for necropsy (DD-032). **Animals**: species and taxonomy (DD-020), eggs and clutches (DD-021), the family tree (DD-018) and animal logs for training and assessments (DD-030). **Operations**: shared workflow parts such as the stage tracker, change diff, request lines, location picker, rating and slider (DD-022), incidents (DD-023), diet (DD-024), procurement (DD-025), the lab dashboard (DD-026), questionnaires and audits (DD-027), IoT devices (DD-028), and visitor passes with animal exchanges (DD-031). Also follow-ups (DD-015 amendment). 28 new screens, 16 new component pages and 94 new React exports.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.17`. CSS, themes and React: change `v1.2.0-beta.16` to `v1.2.0-beta.17` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.17 react`). Nothing changes in existing screens; the new parts are additions. Two fixes from the release audit: the photo viewer stays dark in every mode, and disclosure summaries are at least 24px tall. No new tokens: 938 tokens.

### Organ findings (DD-032)
From the medical flow and necropsy prototypes:
- **Organ findings** (`.organ-findings`, `.organ`): organ systems, then No abnormality or Abnormal in words per organ, templates.
- Necropsy states (Incoming, Pending, Draft, Completed, Final report) and record tags documented.
- React: `OrganFindings`, `Organ`.
- Docs: Pattern components › Organ findings; Screens › Necropsy report.

### Passes and exchanges (DD-031)
From VVMS lite and Animal exchanges:
- **Scan result** (`.scan-result`): outcome as icon, word and ID; one action or Close.
- **Access pass** (`.access-pass`, `.access-pass--print`): QR, validity, host and ID; Download and Share.
- **Document coverage** (`.cov`, `.coverage__legend`): a mark and a word per cell; explained gaps apart.
- **Field definition** (`.field-def`): one template builder row, stacking when narrow.
- React: `ScanResult`, `AccessPass`, `Coverage`, `CoverageMark`, `FieldDef`, `FieldDefs`.
- Docs: Pattern components › Passes and exchanges; Screens › Gate scan, Animal exchanges.

### Animal logs (DD-030)
From the training and assessments prototypes:
- **Session card** (`.session-card`): ratings as stars with the number, or Not rated.
- **Reading summary** (`.reading-summary`): latest with its change in words, previous, average, lowest, highest.
- **Reading log** (`.activity--log`): the date once in the gutter, a note that opens.
- **Average line** (`.colchart__avg`) and **range columns** (`.colchart--range`).
- React: `SessionCard`, `ReadingSummary`, `ReadingLog`.
- Docs: Pattern components › Animal logs; Screens › Training, Assessment history.

### Radiology (DD-029)
From the hospital radiology flow:
- **Report** (`.report`): findings by region, numbered impression and recommendations, disclaimer; edit and preview.
- Measurement entry on the result grid with views, range sources and "Not on file".
- Fix: scrolling tables keep their hidden labels inside, so they never widen a phone.
- React: `RadiologyReport`.
- Docs: Pattern components › Radiology; Screens › CT report.

### IoT devices (DD-028)
From the IoT device management prototype:
- **Device card** (`.iot-device`): connection and mapping as separate tags; battery and signal with numbers.
- **Offline sensor card** (`.monitor--offline`, `.monitor__uses`), **threshold assessment** (`.result--assessment`, a sentence that agrees with the badge), **split bar** (`.split-bar`).
- React: `DeviceCard`, `ThresholdAssessment`, `SplitBar`; `MonitorCard` takes `offline` and `uses`.
- Docs: Pattern components › IoT devices; Screens › Devices, Device.

### Questionnaires (DD-027)
From the GRC audit prototype:
- **Question** with outcomes OK, Flag, Fix in words (`.question`), **inline fix** (`.question__fix`), **answer rules** (`.answer-rules`).
- **Compliance score** (`.score`, bands in words), **schedules** (`.schedule-row`), **recurrence** (`.recur`), **permissions** (`.perm-matrix`).
- React: `Question`, `AnswerRules`, `ComplianceScore`, `scoreBand`, `ScheduleRow`, `Recurrence`, `PermMatrix`.
- Docs: Pattern components › Questionnaires; Screens › Run an audit, Audit result.

### Lab dashboard (DD-026)
From the LIMS dashboard prototype:
- **Age buckets** (`.age-buckets`), chart **series** (`.linechart__s2`, `.colchart--grouped`, `.chart-legend`), **progress chip** (`.progress-chip`), **waiting time** (`.wait`).
- **Result grid** (`.result-grid`, `.result-flag` in words) with L1–L3 on the stage tracker; **report rows** (`.report-row`).
- React: `AgeBuckets`, `ProgressChip`, `Wait`, `ResultGrid`, `ResultFlagBadge`, `ReportRow`; `LineChart` takes `extra` series.
- Docs: Pattern components › Lab dashboard; Screens › Lab dashboard, Enter results.

### Procurement (DD-025)
From the Bill desk, Procure web and Item requests prototypes:
- **Money** (`.money`, ₹ Indian grouping, −₹), **bill lines** (`.bill-lines`), **what we pay** (`.amount-stack`).
- **Three-way match** (`.match`), **paper check** (`.doc-check`), **ageing** (`.ageing`), **vendor pick** (`.vendor-pick`), **quote grid** (`.quote-grid`).
- React: `formatINR`, `Money`, `BillLines`, `AmountStack`, `Match`, `Ageing`, `VendorPick`, `QuoteGrid`.
- Docs: Pattern components › Procurement; Screens › Bill, Compare quotes.

### Diet (DD-024)
From the diet request, diet module and kitchen web prototypes:
- **Feeding band** (`.feed-band`), **ration table** (`.ration`), **nutrition** (`.nutrition`), **scope ladder** (`.scope-ladder`), date ranges on the calendar (`.calendar__day.is-in-range`).
- Temporary diets as an alert with dates; requests use the change diff and stage tracker (DD-022).
- Fix: visually hidden labels in feeding bands and ratings no longer widen the page.
- React: `FeedBand`, `RationTable`, `Nutrition`, `ScopeLadder`.
- Docs: Pattern components › Diet; Screens › Diet, Suggest a change.

### Incidents (DD-023)
From the incident report prototype:
- Four **severities** in words (`.severity--critical` added; `.severity-pick`); states on workflow tokens.
- **Type picker** (`.type-pick`), **involved** (`.involved`), **statements** (`.statement`), **actions** (`.capa-item`), **photo viewer** (`.lightbox`).
- React: `IncidentSeverityBadge`, `SeverityPick`, `TypePick`, `Involved`, `Statement`, `CapaItem`, `Lightbox`.
- Docs: Pattern components › Incidents; Screens › Report an incident, Incident.

### Workflow parts (DD-022)
Parts many modules asked for, built once:
- **Stage tracker** (`.route-steps`): done, current, returned and to come, with who and when; counts for pipelines; compact wizard steps; vertical on phones.
- **Change diff** (`.change-diff`), **request lines** (`.order-line`, "This will create N requests"), **location picker** (`.loc-picker`), **day divider** (`.day-divider`).
- **Rating** (`.rating`, `.rating-show`, "Not rated" in words) and **slider** (`.slider`, value or range).
- React: `RouteSteps`, `ChangeDiff`, `OrderLine`, `OrderLines`, `LocationPicker`, `DayDivider`, `Rating`, `RatingShow`, `Slider`.
- Docs: Pattern components › Workflow parts.

### Eggs v2 (DD-021 amendment)
- **Clutch card** (`.clutch-card`) with compact egg rows; received eggs; egg **state** Fresh, Fertile, Discard, Hatched on workflow tokens; new neutral discard reasons.
- Parentage shares, custody checklist and weight chart marked "awaiting design".
- React: `ClutchCard`, `EggState`.
- Screens: Eggs in nest, Add eggs, Egg transfer.

### Pedigree (DD-018)
From the Family tree section of the Antz Mobile handoff (Oct 2026) and its prototype:
- **Family tree canvas** (`.ped`): generations, solid and dashed stems, pairs and pills, litters, references, highlight with a "Showing" bar, a dock for generations and zoom.
- **Node** (`.ped-node`): parentage as icon and word; focus, died, restricted and placeholder variants; sex only by the sex tag.
- **Inbreeding and kinship** (`.kinship`, `.ped-pill--inbred`): caution with "Inbred F x%".
- List view by generation (`.ped-indent`).
- React: `Pedigree`, `PedigreeNode`, `PedigreePlaceholder`, `PedigreeStem`, `PedigreePill`, `PedigreePair`, `Litter`, `PedigreeRef`, `Kinship`.
- Docs: Pattern components › Pedigree; Screens › Family tree.

### Eggs (DD-021)
From the Egg module of the Antz Mobile handoff (2024):
- **Egg card** (`.egg-card`), egg **condition** (signal tones) and **stage** (workflow states; Discarded without strike-through, `.status--ended`).
- **Count grid** (`.count-grid`), **parentage shares** (`.share-split`, total 100%), **parent slot** (`.parent-slot`).
- **Custody checklist** (`.checklist`) and **line chart** (`.linechart`, actual against ideal).
- React: `EggCard`, `EggCondition`, `EggStage`, `CountGrid`, `ShareSplit`, `ParentSlot`, `LineChart`.
- Docs: Pattern components › Eggs. Screens follow after the v2 comparison.

### Species (DD-020)
From the Species sections of the Antz Mobile handoff (Dec 2025 form and dashboard, Apr 2026 review notes):
- **Taxonomy ladder** (`.taxon-ladder`), root first, and the one-line **taxonomy path** (`.taxon-path`).
- **IUCN status** (`.iucn`, `.iucn-list`): code and name on the signal colours; the picker shows each meaning.
- **Add-and-select list** (`.add-select`), **hybrid parents** (`.parent-pair`) and the **new taxon form** (`.taxon-form`).
- Forms rule: a create flow stays on the record after saving, with a message and Done. One field style in every state.
- Fix: photos in file tiles fill the tile.
- React: `TaxonLadder`, `TaxonPath`, `IucnStatus`, `IucnPicker`, `AddSelect`, `ParentPair`.
- Docs: Pattern components › Species; Screens › Species details, Add species.

### Hospital detail (DD-019)
From the Hospital detail screen flow of the Antz Mobile handoff (22 Sep 2026):
- **Section tabs** (`.section-tabs`, `.segmented--scroll`): many record sections in a strip that scrolls, with a menu of all sections.
- **Monitoring card** (`.monitor`): schedule and next due (Overdue in words), latest reading, normal range band and trend; text and empty variants.
- **Time grid** (`.time-grid`, `.slot`): a day by the hour, first column fixed; Given, Due, Missed, Skipped in words on the workflow colours.
- **Note editor** (`.note-editor`): bold, italic, lists, files and dictation.
- Assessment rows are read-only; resolved rows are muted (`.finding--resolved`), never struck through. Prognosis has five words (amends DD-017).
- React: `SectionTabs`, `MonitorCard`, `TimeGrid`, `Slot`, `NoteEditor`.
- Docs: Pattern components › Hospital detail; Screens › Patient monitoring.

### Follow-ups (DD-015 amendment)
From the Follow up section of the Antz Mobile handoff (8 Apr 2026):
- The treatment card gains **Upcoming** (`.treatment--upcoming`, React `state="upcoming"`) and its own actions (`.treatment__actions`, React `actions`): Reschedule and Cancel follow-up.
- Docs: Screens › Follow-up.

### Patient record (DD-017)
From the 22 Sep 2026 revision of the Hospital section of the Antz Mobile handoff (8 new tablet screens; the other 17 were built in DD-016):
- **Record section** (`.record-section`): a card with a title, a count and View all; **scroll row** (`.scroll-row`) for tiles that scroll sideways.
- **Vitals tile** (`.vital`): one reading with a tiny trend, bars for amounts and a line for rates; opens its history.
- **Severity and findings** (`.severity`, `.finding`): one scale for symptoms, Mild (neutral), Moderate (caution), Severe (danger), with the course in words; assessments carry a plain word, not a colour. No new tokens.
- **Medication course** (`.course`, `.dose-times`): how often, dose times (more than three fold into "+N more"), Day 3 of 7 with a meter, dates, route and note; Controlled in words.
- **Precaution card** (`.precaution`): a medicine that caused an adverse effect, to avoid.
- **List beside a record** (`.split--list`).
- React: `RecordSection`, `ScrollRow`, `VitalTile`, `Severity`, `Finding`, `MedicationCourse`, `PrecautionCard`.
- Docs: Pattern components › Patient record; Screens › Patient record, Discharge details.

## 1.2.0-beta.16 (4 December 2026)

Three more modules from the Antz Mobile handoff, all built in the Style 7 look. **Audits** (DD-014): the count check, the signed attestation, the state breakdown and the two-sided swipe, with two new states, *Discrepancy* (coral) and *Unverified* (grey) (RFC-008). **Treatments** (DD-015): the treatment card, the dose calculator, measure and rate fields, the dose rate, the date-from-now field and stock. **Hospital** (DD-016): the patient card with condition, visit type and length of stay, and the collapsible list group. Also the June 2025 revision of announcements (carousel counter on a fade, contain photos, audience summary). Six new screens and sixteen new React components.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.16`. CSS, themes and React: change `v1.2.0-beta.15` to `v1.2.0-beta.16` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.16 react`). Nothing changes in existing screens; the new parts are additions. Two new sets of state tokens (`--color-state-discrepancy-*`, `--color-state-unverified-*`): 938 tokens.

### Hospital (DD-016)
From the Hospital section of the Antz Mobile handoff (24 tablet screens):
- **Patient card** (`.patient`): one row for every hospital stage, with a facts slot (visit and record; condition and length of stay; discharge and follow-up; necropsy status, cause and date), its actions and the reason when opened.
- **Condition, visit type, necropsy:** condition on the status colours with its own words (Critical is the only red); visit type a quiet label (`.visit`, only Emergency in danger); necropsy on workflow states. No new tokens.
- **Length of stay** (`.stay`) and the **collapsible list group** (`.list-group`).
- React: `PatientCard`, `VisitType`, `Condition`, `Stay`, `ListGroup`.
- Docs: Pattern components › Hospital; Screens › Hospital admissions, Hospital care.

### Treatments (DD-015)
From the Deworming module of the Antz Mobile handoff (114 UI screens), the first medical treatment module; vaccination and medication reuse these parts:
- **Treatment card** (`.treatment`): one animal's treatment, due, overdue, given, skipped or stopped, opening to its record (dose for the weight, follow-up, batches and wastage, who and when, Undo).
- **Dose calculator** (`.dose-calc`): weight in, the dose of each medicine out; a missing weight is said in words.
- **Measure, rate and dose rate** (`.measure`, `.rate-field`, `.dose-rate`): "10 ml per kg" typed and shown the same way everywhere; controlled medicines say Controlled.
- **Date from now** (`.from-now`): a number with days, weeks or months and the date it works out to.
- **Stock** (`.stock`): availability per store.
- The five lists use existing workflow states (no new colours): Upcoming = Submitted, Pending = In progress (Overdue past its date), Completed, Skipped = On hold, Stopped = Cancelled.
- React: `TreatmentCard`, `DoseCalc`, `MeasureField`, `RateField`, `DoseRate`, `FromNowField`, `Stock`.
- Docs: Pattern components › Treatments; Screens › Treatment due, Treatment record.

### Audits (DD-014, RFC-008)
From the Audit Enclosure section of the Antz Mobile handoff (18 UI screens):
- **Count check** (`.count-check`): what was counted, then Match and Mismatch as equal choices and a quiet Skip.
- **Attestation** (`.attest`): a signed statement for any sign-off, with the outcome in its state colour and a note that is required on a mismatch.
- **State breakdown** (`.breakdown`): share, count and a bar per state, for Home widgets and site lists.
- **Two-sided swipe** (`.swipe__actions--start`, React `startActions`).
- **Audit states** (RFC-008): *Discrepancy* (coral) and *Unverified* (grey); Verified is Approved. 938 tokens, 892 contrast checks.
- React: `CountCheck`, `Breakdown`, `Attestation`; `StatusBadge` gains the two states.
- Docs: Pattern components › Audits; Screens › Enclosure audit, Audit status.

### Announcements: the June 2025 revision (DD-013 addendum)
- **Carousel:** the counter and dots now sit on a fade at the foot of the photo, so they read on light images; new **contain** setting (`.carousel--contain`, React `contain`) shows portrait and landscape photos whole on a dark ground.
- **Audience summary** (`.audience-summary`, React `AudienceSummary`): "Announcement sent to · Sites 4 · Roles 4 · Users 256", opening the full list.
- The Announcement screen shows both, and marks an edited announcement "Edited".
- **Fix:** a large photo no longer makes a carousel wider than its container on phones.

## 1.2.0-beta.15 (4 December 2026)

Announcements and comments, from the Antz Mobile handoff: the **comment thread and comment box**, **place cards** for shared locations (no map: the phone's own sharing), the **audience** of an announcement with a picker group and Select all, the **acknowledgement** for pop-up announcements (Acknowledge or Got it; only its button closes it), the **carousel** and the Home **announcement deck**, and the split filter panel for phones (DD-013). Three new screens and nine new React components. Also recorded: a module may have its own bottom tab bar (DD-011 amendment), and the RFC-007 state moves are confirmed.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.15`. CSS, themes and React: change `v1.2.0-beta.14` to `v1.2.0-beta.15` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.15 react`). Nothing changes in existing screens; the new parts are additions.

### Comments and announcements (DD-013)
From the Announcements section of the Antz Mobile handoff (69 frames), approved with the recommended answers:
- **Comments and the comment box** (`.comments`, `.comment`, `.composer`), with a **place card** for shared locations (`.place`; no map: the phone's own sharing).
- **Audience** (`.audience`): who will see something, a few of each group and "+N more"; **picker group** with Select all (`.pick-group`).
- **Acknowledgement** (`.ack`, `.dialog--ack`): a pop-up announcement only its button closes (`data-dialog-required`); Acknowledge or Got it, the main button.
- **Carousel** (`.carousel`) with counter and dots, and the **announcement deck** for Home (`.carousel--cards`).
- **Split filter panel** for phones (`.filter-panel--split`) and the attach sheet from quick add.
- React: `Comment`, `Comments`, `Composer`, `Place`, `Audience`, `AudienceGroup`, `PickGroup`, `Acknowledgement`, `Carousel`.
- Docs: Pattern components › Comments and announcements; Screens › New announcement, Announcement, Pop-up announcement.

### Decisions confirmed (System Owner, 4 December 2026)
- **A module may have its own bottom tab bar** for its 3 to 5 main sections (DD-011 amendment); home pages keep the launcher dock, and a page never shows both.
- **RFC-007 state moves confirmed:** awaiting review is blue (info) and on hold is grey (neutral).

## 1.2.0-beta.14 (4 December 2026)

Phones and the lab: every phone home gets the **launcher dock** in place of a tab bar (DD-011), the LIMS state colours follow the lab team's legend on accessible colours with new **sample states** and a **solid badge** (RFC-007), and the **lab parts** from the LIMS mobile review are built once for every lab module (DD-012): results with reference ranges, samples and containers, barcodes, scanning, selection, lab cards, repeatable groups and swipe rows. Two new screens (Mobile home, Lab request) and fifteen new React components.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.14`. CSS, themes and React: change `v1.2.0-beta.13` to `v1.2.0-beta.14` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.14 react`). **Check your screens' states:** *in progress* is now amber, *awaiting review* blue and *on hold* grey; the words and icons are unchanged. Phone homes that show a bottom tab bar should move to the launcher dock.

### Lab parts (DD-012)
The gaps from the LIMS mobile review (159 screens), built once for every lab module, in CSS, React and with tests:
- **Result with reference range** (`.result`): High or Low in words beside the value; optional trend over the normal band.
- **Samples, containers and barcodes** (`.sample`, `.container-row`, `.qty`, `.barcode`).
- **Scan sheet** (`.scan`, `.scan-slot`): typed entry in every slot.
- **Selection bar, check rows and reorder rows** for picking tests, items and sampling points.
- **Lab cards** (`.lab-card`) for requests, packages and sampling points.
- **Repeatable group** (`.repeat`), **field scope menu** (`.field-head`) and **swipe row** (`.swipe`).
- React: `Result`, `Results`, `Barcode`, `Barcodes`, `Sample`, `ContainerRow`, `ScanSheet`, `SelectionBar`, `LabCard`, `SwipeRow`.
- Docs: Pattern components › Lab parts, and Screens › Lab request (the Lab module's tab bar on phones, pending the System Owner's confirmation).

### LIMS state colours and sample states (RFC-007)
The lab team's legend from the LIMS mobile screens, on the system's accessible colours (the legend's own colours failed contrast in 7 of 8 pairs).
- **In progress is amber** (caution). So amber keeps one meaning, **awaiting review is blue** (info) and **on hold is neutral**.
- **Sample states:** *received* (green, package icon) and *not received* (neutral, truck icon); *rejected* already existed.
- **Solid badge** (`.status--solid`, React `solid`) for sample states, with new `--color-state-<state>-solid` and `-on-solid` tokens for all twelve states. 928 tokens, 868 contrast checks in four modes, all passing. No new primitives.
- **Upgrade note:** screens showing *in progress*, *awaiting review* or *on hold* change colour; the words and icons don't.

### Phone home (DD-011)
Every phone home page now uses the **launcher dock** instead of a bottom tab bar, from the designers' new mobile homepage (reviewed 4 December 2026; 21 parts: 7 the same, 9 drawn differently, 4 gaps, 1 held).
- **Launcher dock** (`.quick-dock--home`): Modules, Quick actions and Chat, floating above the safe area; **Top** (`.quick-dock__top`, `data-to-top`) appears over it after one screen.
- **Module sheet** (`.launcher--sheet`, `.launcher--list`): every module as a tile in its module colour, in the dialog (a bottom sheet on phones), with search and a grid/list switch.
- **Quick actions** (`.action-groups`, `.action-group`): actions grouped by module, with search that hides empty groups.
- **Folding header** (`.home-head`, `data-home-head`): greeting, search with scan and site chips; the greeting folds away on scroll and the account moves beside the search. Folded parts can't be reached with Tab.
- **Observation card** (`.observation`, in `.observations`): photo, the animal or place with how many more, priority marks on the status colours (read out), tags, three lines of text, author, likes and comments.
- `components.js`: the fold, Top, the grid/list switch and search filtering (`input[data-filter]`).
- React: `QuickDock`, `Launcher`, `ActionGroups`, `HomeHeader` and `Observation`, each proven against its CSS version.
- Docs: new page Pattern components › Phone home. Left out on purpose: the moving "climate" background.
- **Mobile home screen** (Screens › Mobile home): the parts put together in four frames; the launcher dock on phones, the side rail from tablet up. Dialogs now open as bottom sheets inside phone-sized app frames too, and the home dock is no longer hidden on phones by the older quick-dock rule.

## 1.2.0-beta.13 (3 December 2026)

The Design System Agent catches up with the system: it knows Style 7 is the source of truth, sends Next.js work to the React package, builds headers, figures and states from the Hero, Stat and workflow states, and its searches no longer offer deprecated names. No change to tokens, components or the React package's components. 898 tokens, 804 contrast checks.

Upgrade the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.13`. CSS, themes and React: change `v1.2.0-beta.12` to `v1.2.0-beta.13` (React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.13`). Nothing is removed.

### The agent knows today's system
- **/systemdesigner** now says what sets the look (Style 7, DD-010) and which parts to reach for: the Hero for headers, Stat and Stat group for figures, the status badge with a workflow state for states, the three label jobs, and what to do with screens made outside the system (rebuild from system parts; send the originals to the design intake).
- **Next.js work starts from `@antz/react`** (the platform guide gives the install, the `.npmrc` and all 11 components); hand-written React wrappers only for parts the package doesn't have yet.
- **/systemprototype** builds headers, figures and states from the same parts; **/systemauditor** flags hand-made headers, figure cards and state pills, the same state in different colours, and hand-built copies of `@antz/react` components.
- **The helper's `classes` search** leaves out rules for deprecated names (old hero, figure and label blocks, with their parts and options) and names the replacement, so new work never picks them.
- New eval grader (uses `@antz/react` on a Next.js page) and self-tests that keep the agent's instructions and its search in step with the system.

## 1.2.0-beta.12 (3 December 2026)

The React components reach developers: **`@eugin-cmd/antz-react` on GitHub Packages** (TD-005), published automatically with each release, now with **Hero**, **Stat** and **StatGroup** alongside the first eight components, each proven against its CSS version in Chrome. The package ships its own CSS. 898 tokens, 804 contrast checks.

Upgrade by changing `v1.2.0-beta.11` to `v1.2.0-beta.12` (CSS, themes, React Native package, and the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.12`). React: `npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.12` (steps on the Developers page). Nothing is removed.

### React: Hero, Stat and StatGroup
- `Hero` with all eight settings (photo with its site, foot, banner and app options; band with the module tones; split, sheet, record, entity, row, large), `Stat` (plain, glass, tone, chart; large and hero sizes) and `StatGroup` (row, panel, meters). One `setting` prop picks the structure each setting's CSS expects; overline, title, subtitle, figures and actions are the same props everywhere, and `children` takes extras (a tag strip, a contact, a period picker).
- **Proven against the CSS:** for every Hero setting and every Stat variant, a browser test compares the React output with the docs' CSS version: the same Hero and Stat structure element by element, and the same colours, radius and layout. Band and sheet heroes get a screen-reader-only heading, so every hero has an accessible name. 20 new browser tests (95 in all).
- They reach developers with the next release (the package version follows the system's).

### React components on GitHub Packages (TD-005)
- `packages/react` publishes as **`@eugin-cmd/antz-react`** to GitHub Packages (apps import it as `@antz/react` through an npm alias), always at the system's version. It now ships `tokens.css` and `components.css` (copied at build time, with type declarations), so one install gives a product the components and their styles.
- **GitHub Actions** (`.github/workflows/publish-react.yml`) publishes it on every release tag, after the system's gates, using GitHub's own token: no personal tokens stored. It can also be run by hand from the Actions tab, and skips a version that is already published.
- Installing needs a GitHub token with `read:packages` (a GitHub Packages rule, even for public packages). Steps on the Developers page (React components).
- Checked by installing the packed package into a fresh app under the `@antz/react` name: strict TypeScript passes, it bundles, and it renders in Chrome with the system's colours. New self-tests keep the package version, registry, contents, workflow and install instructions in step.

## 1.2.0-beta.11 (3 December 2026)

Structure before intelligence: the maturity assessment's first steps. **Style 7 is the source of truth (DD-010)**; four accepted proposals give one **Hero** (RFC-003), one **Stat** and **Stat group** (RFC-004, first part), three clear labels (RFC-005) and ten **workflow states** (RFC-006); the first eight **React components** exist (`packages/react`, not yet published); a **browser test harness** (Playwright, TD-004) checks components in real Chrome; the guardrail check now covers every screen; a component inventory, six draft specs and a design intake process. 898 tokens, 804 contrast checks.

Upgrade by changing `v1.2.0-beta.10` to `v1.2.0-beta.11` (CSS, themes, React Native package, and the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.11`). Nothing is removed: the old hero, figure and label class names still work and are deprecated (the check warns; they go in 2.0). See `governance/deprecations.json` for each replacement.

### Governance: the design intake process
- Designers' screens now go through five steps (drop, inventory, decide, build, report), written in `governance/README.md`: Style 7 sets the look, the screens set the needs; each component on a screen is classified as same, drift or gap; the System Owner decides on one review page per batch. Coverage, not variety: one way per job, and a new variant only for a different job, with approval.

### One Stat and Stat group (RFC-004, first part)
- **Stat** absorbs three figure blocks as surfaces: `stat--glass` (was `glass-chip`), `stat--tone` (`status-tile`, with `--caution`, `--danger`, `--success`, `--warning`) and `stat--chart` (`figure-block`). **Stat group** (new) absorbs three layouts: `stat-group--row` (`stat-row`), `--panel` (`figures`, and `--glass` on photos) and `--meters` (`glass-stats`).
- Screens, docs, the generator, the home page and the example moved over. **Proven pixel by pixel** on 27 pages at 1280 and 390px, and again against the last commit: identical apart from renamed class names in the docs' text. The generator reproduces every page.
- The old names still work and are deprecated (removed in 2.0). Spec draft: `specs/components/stat.md`.
- **Not yet:** `stat-card` and the frame-only Widget. They're a redesign of the widget, not a rename, and need a visual review against Style 7 first.
- **Checker fix:** deprecated class names are now reported only where they are used as classes, never in prose (the label "Stat figures" was tripping the deprecated `figures`). A self-test covers it.

### One Hero (RFC-003)
- **`.hero` replaces eight hero blocks**, with one setting each: `hero--photo` (was `hero-photo`), `--band` (`band-hero`), `--split` (`hero-strip`), `--sheet` (`sheet-hero`), `--record` (`record-hero`), `--entity` (`entity-head`), `--row` (`hero-band`) and `--lg` (`hero-panel`). The parts share one set of names: `hero__title`, `hero__overline`, `hero__sub`, `hero__stats`, `hero__foot`… Options and tones follow as `hero--site`, `hero--navy`…
- All 38 screens, the docs, the generator (`tools/style7.py`), the home page and the example prototype now use the Hero. **Proven pixel by pixel** in Chrome on all 37 pages that show a hero, at 1280 and 390px: identical, apart from renamed class names in the docs' text and one intended correction (the docs' own `.doc p` rule had been widening hero subtitles; they now keep their 46-character line, as in products). The generator reproduces every page exactly.
- The old names still work (the CSS keeps them) and are listed in `governance/deprecations.json`; they go in 2.0. Spec draft: `specs/components/hero.md`. The docs home page's own banner was renamed `.site-hero`, so it can't collide with the product component.
- Tools: `tools/consolidate.py` and `tools/consolidate_markup.py` (the same merge for RFC-004, and the alias removal in 2.0).

### React components: the first eight (TD-004)
- New `packages/react` (`@antz/react`, not yet published): **Button, IconButton, TextField, SearchField, SegmentedControl, StatusBadge (with the ten workflow states), Chip and TagChip**, plus **Icon** (the system's 83 UI icons, drawn inline, so products need no sprite). Strict TypeScript; the API follows the specs.
- The components render the system's own CSS classes, so React screens match the CSS components and Style 7 by construction: no second copy of the styles to drift. Tests prove it: computed styles of the React button, status badge, tag chip and chip equal the docs' CSS versions.
- Behaviour and accessibility built in: labels, required marks and errors linked with `aria-describedby`; segmented tabs move with the arrow keys, Home and End; the search clears and returns focus; tag chips announce priority and privacy.
- A playground (`packages/react/playground/index.html`) shows every component in light, dark and high contrast. 15 new browser tests (75 in all).
- The default guardrail check now also scans the React source (55 files). Self-tests keep the package pinned and locked, its icons in step with the system, and `packages/` out of releases.

### Status badge: workflow states, highlight and glass (RFC-006, RFC-005)
- **30 workflow state tokens** (`--color-state-<state>-bg`, `-text`, `-border`) for draft, submitted, in progress, on hold, awaiting review, approved, completed, overdue, rejected and cancelled. Each aliases a status kind, so no new colours; 80 new contrast checks (804 in all) pass in four modes. 898 tokens.
- The status badge takes a state (`.status--awaiting-review`), an icon version that replaces the dot with the state's icon (`.status--icon`), and two variants absorbed from `.tag`: `.status--overline` with `.status--highlight` ("New") and `.status--glass` (on photos), using tokens instead of `.tag`'s 10.5px and rgba values. Shown on the Badges page.
- **Fixed:** the live status dot now stands still under reduced motion. The browser test that recorded the issue is now a normal test, with new tests for every state in three colour modes.

### Decisions: Style 7 is the source of truth; four proposals accepted
- **DD-010** (System Owner, 3 December 2026): Antz Home Style 7 sets the look of components, templates and screens, as a dated snapshot (15 states captured on 3 December 2026), kept in `references-private/` (ignored by git: the repository is public). The system extends Style 7 where it is silent; its foundations (brand colour, accessibility, tokens) win where they conflict. Designers' module screens are evidence compared against it.
- **RFC-003, RFC-004, RFC-005 and RFC-006 accepted** as recommended, after the visual review.

### Tests: the browser test harness (TD-004)
- `tests/browser/` now has 55 Playwright tests in real Chrome: button colours per colour mode, keyboard focus and disabled state; the dialog's focus trap, Escape and focus return; table sorting and selection with the bulk bar; tab selection; no sideways scrolling at phone width on eight component pages; and 36 visual baselines (button, badge and text field demos at 4 widths in light, dark and high contrast). Run with `cd tests/browser && npx playwright test`.
- Two known problems are recorded as expected failures, so they stay visible: segmented tabs don't move with the arrow keys, and the live status dot keeps blinking under reduced motion.
- **Fixed, found by the new tests:** a wide table with a screen-reader-only header label made the whole page scroll sideways (by 862px on a phone, and on desktop too). `.table-wrap` is now positioned, so its scroll box clips that label. Checked in Chrome on five pages at phone and desktop widths: nothing else moves.

### Governance: LIMS workflow states proposal (draft)
- **RFC-006** One fixed vocabulary of ten workflow states (draft, submitted, in progress, on hold, awaiting review, approved, completed, overdue, rejected, cancelled), each with a status kind, an icon from the existing set and a word, plus semantic `--color-state-*` tokens that alias the existing status colours (no new hues). Open questions for the design team; awaiting the System Owner's decision.

### Governance: three consolidation proposals (drafts)
- **RFC-003** One Hero instead of eight hero blocks (`.hero-photo` and `.band-hero` share their geometry line for line; four appear on no reference screen).
- **RFC-004** One Stat inside the Widget frame, instead of nine figure blocks (`.stat`, `.stat-row` and `.stat-card` are documented but on no reference screen; the screens use `.widget`).
- **RFC-005** Three label components with clear jobs: Status badge (system states), Chip (choices) and Tag chip (user tags, DD-009); `.tag` and `.prio-tag` become aliases.
- Each starts as a minor change (new component, old classes kept as aliases and listed as deprecated), with removals only in 2.0. Awaiting the System Owner's decision.
- Inventory corrected while measuring: `.priority` is the priority picker (selection), `.glass-chip` a figure on glass (stat), `.ac-pill` the animal card's pill (domain); `.page-head`, `.detail-head` and `.greeting` are headers, not heroes.

### Specs: six drafts for design review
- Drafts written from the code for the most-used parts: icon button, search field, segmented control, status badge, text field and data table (`specs/components/`). Each follows the template (anatomy, variants, a shared props contract, states, themes, responsive, accessibility, platforms, testing) and ends with open questions for the design team. Linked from the inventory as `spec_draft`.
- Found while writing them: the live status dot keeps blinking under reduced motion (`--duration-pulse` is not reset); the icon button's colours are not in the contrast gate; text fields use a literal 44px height, so compact density doesn't apply to them.

### Docs-only styles leave the product stylesheet
- The docs site's helpers (the demo-frame toast anchor and the demo cells) moved from `components.css` to `assets/site.css`. Checked in Chrome on all 49 pages that use them: unchanged. Half of one rule (`.device__frame { position: relative }`) never applied, because the docs make device frames absolute, so it was dropped.
- Correction to the maturity assessment: `.shell-host` (the container that app layouts query) and `.widget-styles` (the widget gallery's style picker) are product parts, not docs scaffolding. They stay, and the inventory now says so.
- A test keeps `.device*` and `.demo-*` out of `components.css`.

### Tokens: no hard-coded colours in the components
- Two new semantic tokens (868 in all): `--color-control-thumb` (the switch knob, white in every mode) and `--color-text-on-light-fill` (dark text on the mint card, the same in every mode).
- The 11 hex colours in `components.css` now use tokens: `--color-text-on-strong` for text and icons on dark fills and the deep side nav, `--color-media-text` on photos, and the two new tokens. Checked in Chrome in light and dark on eight pages: every affected element is unchanged.
- Exception EXC-001 now covers 57 findings (was 68). A new test keeps hex colours out of `components.css`.

### Specs: the button spec matches the code
- `specs/components/button.md` now lists all 18 variants and 4 sizes that exist, each marked **Core** (the product API: neutral, primary, secondary, outline, ghost, text, tertiary, danger), **Extended** (class-only: link, strong, secondary solid, caution, info, warning, review) or **Under review** (outline brand and line overlap; tint overlaps secondary; gradient contradicts "no gradients on buttons"). States now describe the real motion and the existing loading class.
- A new test fails if a `.btn--*` class is added to the CSS without the spec, or specified without the CSS.
- Button motion is defined once: two overridden rules were removed from `components.css`. Checked in Chrome on four pages: transitions, colours, sizes and the pressed scale are unchanged.

### Governance: the component inventory
- New `governance/components.json`: all 220 blocks in `components.css`, each with its level (utility, atom, molecule, organism, template, domain), family, lifecycle status (3 stable, 200 beta, 17 undocumented), its spec and docs page, and planned actions (the hero, stat and label consolidations, splitting the widget).
- A new test fails when a block is added to the CSS without an inventory entry, or an entry outlives its block.

### Gates: the default check covers the screens and the example
- `node tools/check.mjs` with no arguments now scans `components.css`, `components.js`, all 38 reference screens (`pages/screen-*.html`) and the example prototype (`examples/`): 43 files instead of 2. It runs in the pre-commit hook and before every release.
- Fixed the 3 literal spacings it found in the Task screen (`gap: 8px` → `--space-2`, `6px` → `--space-1-5`). Same size in Chrome, now on tokens.

### Governance: development-only dependencies (TD-004, amends TD-001)
- **TD-004** accepted by the System Owner (3 December 2026): the shipped system (CSS, JS, themes, `package.json`) and its build stay zero-dependency. Development tools live in their own folders, pinned exactly and never released.
- **Browser tests:** `tests/browser/` with Playwright 1.65.1, driving the installed Google Chrome (no browser downloads). Run with `cd tests/browser && npm ci && npx playwright test`. The first smoke test was later replaced by the full harness (see "Tests: the browser test harness").
- New self-tests keep the published `package.json` dependency-free, the test dependencies pinned and locked, and `tests/` out of releases.

### Docs: the Design System Agent on the website
- New **Design System Agent** page (Getting started): the four commands with examples, install with a copy button (pinned to the release), the prototype sandbox with a **live example prototype** (Pharmacy, made with `/systemprototype`, in `examples/`), who does what, and how proposals reach the System Owner.
- The **agent guide PDF** (five pages) is on the Downloads page and the agent page. Built from `docs/guide/agent-guide.html` by `node tools/guide.mjs`; the example by `node tools/example.mjs`. Both run before a release and a test fails if they are stale.
- The prototype screen template wraps the screen in a container, so the system's components size themselves to the screen as they do in the docs.

## 1.2.0-beta.10 (27 November 2026)

The **prototype sandbox** for designers: `/systemprototype` starts a prototype pinned to the release, adds screens, previews every screen in phone, tablet and desktop frames, checks it and shares it as a Vercel link. On the docs site, selecting any screen frame opens it full-window. 866 tokens, 724 contrast checks.

Upgrade by changing `v1.2.0-beta.9` to `v1.2.0-beta.10` (CSS, themes, React Native package, and the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.10`). Nothing is removed or renamed.

### The prototype sandbox (/systemprototype)
- A fourth agent command for designers: **start** a prototype (a folder pinned to the release, with a first screen and the icon set), **add screens** for chosen devices, **preview** every screen locally in phone, tablet and desktop frames on one scale (Open larger, light, dark, high contrast), **check** it with /systemauditor and **share** it as a Vercel preview link (only when asked; needs a Vercel login).
- Helper commands `new`, `screen`, `preview` and `share`; templates in `agent/templates/prototype/`.

### Docs
- Selecting a screen frame (All sizes) or a Mobile app phone opens the full-window preview; pages always revalidate (`Cache-Control: no-cache`), so a cached page never hides a new version.

## 1.2.0-beta.9 (27 November 2026)

Web developers' most common pattern now works: MUI spacing numbers that land on the Antz scale pass the check (`p: 2` = `--space-4`), with `antzSpacing` exported from the MUI theme. Designers can open any screen larger in a full-window preview. 866 tokens, 724 contrast checks.

Upgrade by changing `v1.2.0-beta.8` to `v1.2.0-beta.9` (CSS, themes, React Native package and the agent: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.9`). Nothing is removed or renamed.

### MUI spacing scale (RFC-002)
- The Antz MUI theme sets `spacing: 8` and exports **`antzSpacing`**: the MUI spacing factors that land on an Antz space step (`p: 2` = 16px = `--space-4`, `p: 1.5` = `--space-3`, `gap: 1` = `--space-2`). Generated from the space tokens.
- The guardrail check now **accepts** those factors in `sx` and flags only off-scale numbers (for example `p: 3.5`, 28px), naming the nearest Antz step.
- Fix: the MUI theme's usage comment imported from `@antz/design-tokens/mui`; the package is `@antz/design-system/mui`.

### Docs: screen preview
- **Open larger** on every screen frame (all four device sizes) and every Mobile app frame opens the screen in a full-window preview: switch device, Fit, 100% or 150%, light or dark, Esc or ✕ to close. The screen stays live (tabs, sheets, dialogs); keyboard focus stays inside and returns to the button.
- Fix: the Mobile app · Tags New tag screen showed its Create tag bar inside the form; it is at the foot of the screen now, and an empty roles list no longer draws an empty box.

## 1.2.0-beta.8 (27 November 2026)

The **Antz Design System agent** (TD-003, accepted): a Claude Code plugin that every team installs once, pinned to this release. **/systemdesigner** builds only from the system, **/systemauditor** audits a product read-only (code and rendered screens), **/openvisualguide** opens this guide. The checker now reads web (MUI) and React Native code and warns about deprecated names. Governance files for GitHub, and a Brand history page. DD-009 (the Tag module, shipped in beta.7) is accepted. 866 tokens, 724 contrast checks.

Install the agent in a product repository: `/plugin marketplace add eugin-cmd/Antz-Design-System#v1.2.0-beta.8`, then `/plugin install antz-design-system@antz` (guide: `docs/agent-onboarding.md`). Upgrade the CSS, themes and React Native package by changing `v1.2.0-beta.7` to `v1.2.0-beta.8`; nothing is removed or renamed. Existing products may see new check findings in their MUI and React Native code (literal values that never came from the system).

### The Antz Design System agent (TD-003, accepted)
- **Claude Code plugin** *Antz Design System* (`antz-design-system`, in `agent/`; catalog `antz`). Install once per product repository, pinned to the release tag: `/plugin marketplace add eugin-cmd/Antz-Design-System#vX.Y.Z`, then `/plugin install antz-design-system@antz`. The plugin's version is the system's.
- **/systemdesigner** (the design-system skill, renamed): builds only from the system, reports the version, parts used, deviations, checks and deprecated names.
- **/systemauditor** (new, read-only): code checks plus rendered checks in Chrome (contrast in four modes, tap targets, names, alt text, focus, JavaScript errors), graded Critical, Major, Minor and Accessibility with the rule and the fix for each finding, and what could not be checked.
- **/openvisualguide** (new): opens the official visual guide.
- **The checker reads developer code:** MUI `sx` and `style` objects, `styled(…)({…})` and React Native `StyleSheet`; React Native findings name the `antzTheme` value. **Deprecated names** are warned about with their replacement (`governance/deprecations.json`, rule ANTZ-DEP-01, RFC-001).
- **Governance:** `.github/CODEOWNERS`, importable GitHub rulesets for `main` and the release tags, and "Who can change the official system" (Governance page and `governance/README.md`).
- **Brand history** page (Governance): every release's brand, read from its frozen files.
- **Onboarding:** `docs/agent-onboarding.md`, README and Get started. `skills/antz-design-system` now points to the plugin.

## 1.2.0-beta.7 (27 November 2026)

The Tag module (DD-009, proposed), on the web and in the mobile app. Tag chips keep the prototype's shapes (a pill for public tags, a tag shape for private ones) and take every colour from tokens, on one priority scale: Normal, High and Critical, each with its mark. New pages: Tag chips, Tags (patterns), the Tags, Tags · public and Animal · tags screens, and Mobile app · Tags from the Global Tagging Module design. Also an opt-in bottom sheet for phones, the system Animal card in tag lists, and React Native tag chip roles. 866 tokens, 724 contrast checks.

Upgrade by changing `v1.2.0-beta.6` to `v1.2.0-beta.7`. Nothing is removed. The priority picker now says **Critical** (was Emergency) and its High is amber; `priority__opt--emergency` still works as an alias of `priority__opt--critical`.

### Tag module (DD-009, proposed)
- **Tag chip** (new component page *Tag chips*): a pill for public tags and a tag shape with a point for private ones. Priority uses the priority picker's scale, Normal `!` (info), High `!!` (caution, amber) and Critical `!!!` (danger), and always shows its mark, so it never depends on colour alone. No priority is neutral. Private tags someone else added show their initials; chips can be removable, new or static, and long names truncate.
- **Tags patterns** (new page *Tags*): the tag strip in a record hero (latest four and +N), add a tag (search, pick or create, priority, schedule, visible to all), tag info (Info and Entities), tag history, and the new tag, category and filter sheets, plus the confirm and custom range dialogs.
- **Screens:** Tags (the hub; replaces the placeholder Tags home), Tags · public and Animal · tags.
- **Priority picker:** High is now amber (`caution`), as its docs describe, so it matches tag chips.
- **Priority names:** Normal, High and **Critical** (was Emergency), in the priority picker and tag chips; same colours and marks. `priority__opt--critical` is the class now; `priority__opt--emergency` still works.
- **React Native:** `roles.tagChip` (none, normal, high, critical) in every scheme.
- **Mobile app · Tags** (new Screens page): the Tags flows of the mobile app from the Global Tagging Module design, as phone frames on system parts.
- **Bottom sheet** (`drawer--bottom`, opt-in): on phones a floating sheet rises from the bottom and sizes to its content.
- **Fix:** a long side sheet no longer squashes its search and lists; it scrolls.
- App team: rename the priority levels Low, Moderate and High to Normal, High and Critical.

## 1.2.0-beta.6 (26 November 2026)

The release for teams to start on. React Native gets an installable, typed theme with shadows, gradients and colour roles, plus recipes. DD-006, DD-007 and DD-008 are accepted: the record-card style options, the Housing site overview and browse panel, and the Pharmacy pinned table with its edge shadow. Also responsive fixes, priority tag padding, and an onboarding review of every getting-started doc. 866 tokens, 724 contrast checks.

### React Native
- **Install a pinned release from GitHub:** `npm install github:eugin-cmd/Antz-Design-System#vX.Y.Z`, then `import { antzTheme } from '@antz/design-system/react-native'`. A generated `package.json` also exposes the MUI theme, the tokens JSON and the CSS.
- **The theme ships as JavaScript with TypeScript types** (`antz-theme.js` and `antz-theme.d.ts`), so an unknown token fails to compile. `antz-theme.ts` stays for existing users.
- **New in the theme:**
  - shadows as iOS shadow props plus Android elevation, per scheme;
  - gradients for `expo-linear-gradient` (colours, stop positions, start and end), with the radial and layered ones listed in `gradientWebOnly`;
  - line heights and letter spacing;
  - colour roles for the status pill, priority tag and sex tag in every scheme.
- **Fix:** the `move` easing curve was exported as the text `"{ease.elastic}"`. It is now the curve's numbers, and the build fails if an unresolved reference reaches the theme.
- The Developers page has the install command, one theme hook and recipes (button, status pill, priority and sex tags, card shadow, gradient, type, motion).

### Onboarding and docs (final review)
- Apps take themes from the pinned release (copy, git submodule or the GitHub install), never the working copy. The docs now say where to clone, and how designers pin the skill: install it from `releases/vX.Y.Z/skills/` and set `ANTZ_DS_VERSION` in `.claude/settings.json`.
- **Going back** is one method everywhere: `tools/rollback.mjs` for the source, `tools/deploy.mjs --rollback` for the site.
- **Facts corrected:**
  - 724 contrast checks; 68 legacy literals;
  - 26 rules, 16 of them checked automatically;
  - the System Owner is named;
  - the site is described as unlisted, not private.
- Help, proposals and exceptions go to the System Owner. A "Words you'll see" section explains DD, FD, TD, RFC, EXC, DTCG and Foundation v0.2.
- **EXC-001:** the reason now says the legacy literals move to tokens before the exception expires on 31 March 2027, with the System Owner's approval.
- **Audit:** it waits for web fonts and two paint frames before each capture, and every browser command has a 30-second limit, so a page Chrome never answers fails the run instead of hanging it.

### Priority tags
- **Padding:** tags now have padding all round (2px by 8px) and never stretch to fill a column; the Record lists demo shows them in a row.
- **Record lists:** Urgent was showing grey text, because the rule for a row's second line also caught the tag. That rule now applies only to direct children. Urgent shows its warning icon in every list.

### Housing: site overview and browse panel (DD-008, accepted)
Only the pieces the libraries did not already have, from the Antz Home style 2 Housing page and the Site overview it opens.
- **Browse panel** (new pattern page): sections beside the chosen section's enclosures, with figures, the person in charge, a search and View all.
- **Enclosure card** (`card--enclosure`): name, species photos, counts and a status pill.
- **Figures panel** (`figures`, `figures--glass`) and **compact contact** (`contact--pill`, `contact--glass`). `record-hero__stats` is now an alias of `figures figures--glass`: existing record heroes keep working, with the shared glass, outline and divider and their hero-sized figures.
- **Heroes:** a foot bar with spread figures (`hero-photo--foot`), and the site hero with a back chip, overline, person in charge and glass figures (`hero-photo--site`).
- **Side panel:** groups divided by a line (`modnav__divider`) and an option without the main action.
- **Enclosure sheet** on the Side sheets page: figures, status and animal rows with the animal card details.
- **Screens:** new Housing · site; the Housing hero gets the foot bar. A sarus crane photo (credited).

### Animals · recently added: style options (DD-007, accepted)
Every element of the Antz Home style 2 "Recently added" page, as options next to the current styles. Nothing changes for existing markup; the other module screens are unchanged.
- **Record cards:** species photos (credited), the paw when there is none, the full name on hover when it is cut off, and the reference's 14 animals.
- **Side panel:** `modnav--soft`, with the overview tile without its outline and the active page's count in brand text.
- **Module bar:** the existing unread dot (`icon-btn__dot`), a photo avatar, a brighter switcher tile and a version without the breadcrumb.
- **Layout:** `modhome--tinted` sets the main column on the canvas tint behind a white list panel; `modhome--strip` turns the side panel into rows above the list on tablets.
- **Sort menu:** a picker with Newest first, Oldest first, Species A–Z and AAID, whose trigger icon follows the chosen order; new UI icons `i-sort-newest`, `i-sort-oldest`, `i-sort-az` from ANTZ Rounded.
- **Screen:** Animals · recently added uses all of them.
- **Not adopted:** dark-green buttons with white labels (FD-003), the client logo, the reference's sex-tag colours (they fail contrast, and the system's stay), and a panel-collapse icon (requested from the icon team).

### Tables
- **Pinned column shadow:** once a wide table scrolls, the pinned first column casts a soft shadow on the columns sliding under it, as in the Pharmacy app, instead of a hairline. New elevation token `--shadow-edge` (light and dark). The pinned table uses separate borders so the cells can cast it. 866 tokens.

### Fixes
- **Split button:** the menu trigger sits inside `.pop-anchor` so its menu can open, which the split styles missed. It now joins the main action with square inner corners and the divider, instead of showing as a separate rounded button.
- **Module switcher:** the grid has three columns instead of four, so long names such as "Announcements" fit on one line at full size instead of spilling past their tile. Anything longer wraps inside the tile. The module you are in now sits on a warm cream tile (`--hue-amber-soft`, with rounder corners) instead of the grey used for hover.
- **Search in popovers (module switcher on every module home):**
  - opened with a mouse or touch, the search field stays at rest (filled, no ring) instead of jumping to its focus style; opened from the keyboard, focus still moves in so people can type straight away;
  - it keeps its height (`--size-control-md`) instead of shrinking when the list below is long;
  - on focus it keeps its fill and a 2px ring, without the outer glow that crowded the popover edge.

### Governance
- **DD-007 and DD-008 accepted** by the System Owner (26 November 2026): Animals · recently added style options, and the Housing site overview.
- **DD-006 accepted** by the System Owner (25 November 2026): role homes, every module home, record lists, quick add, the Pharmacy app pieces and the four colour families.

## 1.2.0-beta.5 (25 November 2026)

Adds role homes and a home for every module (DD-006, from Antz Home style 7 and the Pharmacy app): 29 new screens, new component pages (Record lists, Popovers and pickers, Side sheet forms, Lists and charts, Timelines and charts, Role homes, Quick add, Module homes, Widget board, Module bar, Record detail), seven new table styles, animal record cards, four new colour families (Lagoon, Vivid mint, Wine, Bronze) with every gradient built from primitives, and the tools to go back: a rollback command, a deploy tool with snapshots and previews. 865 tokens, 724 contrast checks. DD-006 is still proposed.

### Pharmacy app (antz-pharmacy-web): pinned table, record detail, dispense sheet
- **Table:** a new style, wide with a pinned first column (`table--pinned`). The record ID stays put while the other columns scroll under it, with a hairline at its edge once scrolled. Cells: priority tag, pending with progress, status with a note, people, long waits.
- **New component page, Record detail:**
  - the detail head and the facts card;
  - tabbed tables (`data-tabs`): requested medicines with tags, a note and shipped progress, and shipments with vehicle and driver;
  - the dispense side sheet: green hero with figures, contacts with call and chat, the animal or "No animal linked", the medicines, Print slip and Dispense again.
- **Screens:** Pharmacy · requests (now the pinned wide table), Pharmacy · request detail (new), Pharmacy · dispense (rows open the sheet), Pharmacy · dispense detail (new). The Pharmacy side panel shows the Reports sub-pages.
- **Token:** `--gradient-band-green` (green 20 to 35, with a soft glow), gated against white text. 865 tokens, 724 contrast checks.
- **Fixes:**
  - side sheets inside phone and tablet frames now size to the frame, not the browser window;
  - a sheet shown already open (`drawer--shown`) does not slide in;
  - tabs with panels work outside dialogs too.
- **Audit:** it now finishes script animations before measuring, and confirms a contrast failure with a second capture, so a capture taken before the page repaints is no longer reported.

### Table styles (from Antz Home style 7, Animals lists)
- **Six new table styles** on the Table page, all built on `.table`:
  - **record table**: a photo with the sex tag, ID, name and scientific name, two-line cells, a date and a chevron; the whole row opens the record;
  - **with status**: a status pill column;
  - **with a row action**: a real Restore button, not a chip;
  - **compact figures**: right-aligned tabular numbers and a totals row;
  - **selectable and sortable**: row checkboxes, select all, a bulk bar with the count, and sortable headings;
  - **striped with a sticky head**: for long logs.
- Optional columns (`table__opt`) step back under 600px. Sorting and selection live in components.js.
- The basic table is unchanged.

### Animal record cards (from Antz Home style 7, Animals > Recently added)
- **Record card:** a variant of the animal card (`animal-card--record`), not a second animal card: the photo or a paw with a solid sex tag on its corner, the AAID, name and scientific name, a time pill, and the enclosure, zone and site under a hairline. `.animal-cards` fits three, two or one to the space. On the Animal card page.
- **Screen:** Animals · recently added, with the module side panel, search, filters, sort, the card grid and pagination.
- **Token:** `--size-thumb` (56px), the record thumbnail. 864 tokens.
- Sex tags keep our colours (male sky, female coral, undetermined amber, indeterminate teal) rather than the reference's.

### Component pages: every variant the screens use is now demoed
- **Module homes:** band hero in wine and bronze, the bright glass button, a falling trend delta.
- **Widget board:** the four-column board, the board menu's filter panel with its foot, the account menu with its flat access summary, the centred quick actions dock.
- **Record lists:** people rows with round photos and presence.
- **Module bar:** the whole module home layout (`modhome`): bar, side panel and main column together.
- **Dashboard widgets:** the wide photo tile and the two-by-two tile grid.
- **Layout and breakpoints:** split columns (`split`, `split--aside`, `split--even`, `split__col`). Fixed the Don't list, which still named the old Style 6 breakpoints.

### Going back: rollback, deploy and snapshots
- **`tools/rollback.mjs`:** restores any published version's source as a new commit. It shows what would change first, runs the gates and undoes itself if one fails. `git revert HEAD` undoes the rollback. Releases, the changelog and the decision log are kept.
- **`tools/deploy.mjs`:** deploys only committed work, with the deploy settings, `robots.txt` and noindex header now kept in the repository (`deploy/`) instead of a temporary folder. It checks the site is still private after every deploy.
- **Snapshots:** every deploy is labelled with its commit and kept at its own address. `--list` shows them, `--rollback <id>` puts one back live in seconds, and `--preview <name>` shares unreleased work without going live.
- Documented on the Versions page and in HOW-IT-WORKS.md (section 6). Fixed the compare example, which compared beta 4 with itself.

### Screens and components: role homes and every module home (DD-006, proposed)
- **Role homes:** Home with one module (Pharmacy), three modules (Animals, Eggs, Collections) and seven modules (Medical and care).
- **Module homes:** Collections, Necropsy, Fetal death, Tags, Medical, Administer, Lab, Approvals, Reports, Security, Focus hub, Users, Help desk, Pharmacy, Hospital and Announcements, plus list pages for Pharmacy requests and dispense, and Hospital patients and incoming.
- **Component pages:** Record lists, Popovers and pickers, Side sheet forms (Components); Lists and charts, Timelines and charts (Stat cards); Role homes, Widget board, Module bar and side panel, Module homes, Quick add (Pattern components). The DD-005 pieces that were only in screens now have gallery pages too.
- **New components:** band hero, banner hero, panel hero, class cards, date scroller, range bar, section head, record lists, priority tags, pagination, attention rows, column chart, thumbnails, split card, split button, quick dock, review rows with routes, deltas, side-sheet forms, quick add dialog, in-app toast (`data-toast`).
- **Tokens:** `--gradient-butter`, `--color-butter-text|caption|figure`, `--gradient-band-ink`, `--gradient-class-card`; the sky gradient runs sky 40 to 30 so white text keeps 4.5:1 at every width. Every gradient now builds its colours from primitives (new `--lagoon-mist`), and the build fails on a colour literal in a gradient. 863 tokens, 712 contrast checks.
- **Rules:** identity fills (butter, peach, maroon) never carry status; bad news is a plain widget with a status pill.
- **Four new colour families (primitives):** Lagoon (#00ABAB), Vivid mint (#86F09A), Wine (#7A1A2C) and Bronze (#7A5300), each a full tone ramp. Mint and teal fills now use vivid mint and lagoon; band heroes add lagoon (default), wine and bronze; peach tuned to the reference.  Shown on the Colour page.

### Screens and components: module homes (DD-005)
- **Home is a widget board** like Antz Home style 7: board bar (Menu, site picker, add, edit with Undo changes and Done), photo hero, widgets in two columns, quick add, Today, announcements and observation notes. **Add widgets** gallery (categories, search, Default view, On board, then style and size), **All modules** dialog, **Menu** with its filter panel, site picker and account menu. Mobile, tablet and desktop.
- **Module homes** for Animals, Housing, Eggs and Mortality: module bar (back, module switcher, breadcrumb, site and period pickers), module side panel (folds; a strip on phones), hero, widgets and lists.
- **New components:** `.board`, `.board-bar`, `.modbar`, `.module-switch`, `.crumbs`, `.pick`, `.modnav`, `.modhome`, `.hero-strip`, `.glass-stats`, `.meter`, `.list-card`, `.item`, `.rank`, `.activity`, `.donut`, `.legend`, `.trend`, `.dots`, `.notes`, `.popover`, `.picker`, `.filter-panel`, `.dialog--wide`, `.gallery`, `.widget-styles`, `.modules-dialog`, `.menu-btn`, `.round-btn`, `.task-row`; widget fills `--peach`, `--maroon`, `--navy`, `.widget__pill`, `.widget--hero`.
- **New tokens (761):** `--gradient-peach`, `--gradient-maroon`, `--color-peach-text|caption|figure`, `--size-popover`, `--size-popover-lg`, `--size-dialog-wide`, `--size-donut`; 616 contrast checks.
- **Menu panel like style 7:** a head with search and filter tools and a soft divider, then large module tiles (`.module-tile`, four across) under "My order"; search and the filter panel open in place (`data-toggle`). The module switcher keeps its compact grid (`.popover--switch`).
- **Pin modules in the menu:** on hover or keyboard focus a module tile turns white and lifts, and a pin appears; pinned modules keep a green pin (`.module-tile__pin`, aria-pressed, Pin or Unpin). On touch screens the pin always shows. The pushpin icon (`i-pushpin`) is provisional until the icon team draws one (DD-004).
- **Rules review:** bad-news widgets are plain widgets with a status pill (peach is identity only); observation notes are off the celebrate wash; dialogs trap focus; screen markup uses small classes (`.widget__tiles--grid`, `.card--soft`, `.photo-tile--wide`, `.dock--center`, `.menu__item--accent`, `.gallery__default--flat`) instead of inline styles; popovers position themselves.
- **components.js:** popovers, dialogs, pickers, single-choice chips, remove and undo on the board, the two-step gallery, the modules dialog, the folding side panel. Screen previews now suffix id references too, so each device frame works on its own.

### Docs site
- **Home hero:** the photos sit under a 55% black overlay (was 50% deep green), and a holographic iridescent sheen drifts slowly in the bottom-right corner, feathering off towards the left. It stays clear of the text column: the intro holds 6.2:1 on the brightest photo at every point of the drift (6.3:1 without the sheen). The hero's pause button stops it, it is still under reduced motion, and hidden in high contrast. New tokens `--gradient-iridescent` (from the colour scales) and `--gradient-feather-corner` (a mask), 752 tokens.
- **Page banners on dark gradients:** each page's title and tabs sit on one of four dark feature gradients with light text, kept per section: deep green for Getting started and Resources; navy for Foundations, Stat cards and Governance; petrol for Components and Screens; green for Patterns and Content. One continuous gradient runs across the banner and the tabs (no seam). (Tried the soft washes first: too little contrast with the page.)
- **Sidebar on every page:** since the sidebar became a navigation drawer, `tools/docs.mjs` no longer refreshed it on the 51 hand-written pages (its class is now `site-nav navdrawer …`), so those pages lacked the newer links (Colour scales, ANTZ Rounded icons) and showed v1.2.0-beta.3. Fixed, and the tool now fails if any page's sidebar is not regenerated. The docs pages inside the frozen v1.2.0-beta.4 copy keep the old sidebar; its tokens, components and scripts are unaffected.

## 1.2.0-beta.4 (24 November 2026)

Adds the icon system: the ANTZ Rounded set (207 line and filled icons, 30 Primary tiles) with 44 component icons redrawn, 118 animated line icons that play once, and DD-004 on which icons to use where (`--icon-stroke` is now 2). Also adds the colour scales (110 tokens), the floating navigation drawer with its sliding tab, and the redesigned docs sidebar. Upgrade by changing `v1.2.0-beta.3` to `v1.2.0-beta.4`; nothing removed or renamed. Icons render slightly bolder (2px).

### Icons: ANTZ Rounded
- **ANTZ Rounded icon set** imported from the ANTZ Icon Library and Builder (github.com/roshni-draws/icon-library-ads, commit 263fcaf) into `icons/antz-rounded/`: 207 icons in line and filled, 30 animated Primary icons (SVG plus Lottie per colour scheme), the index and style specs. All are **drafts**. The retired #36BC69 in the Primary icons is corrected to #37BD69. The builder app stays in its own repository (`SOURCE.md` has the update steps).
- **Sprite** `icons/antz-rounded/sprite.svg`: `#antz-<name>` (line) and `#antz-<name>-filled`, generated by `node tools/icons.mjs`; the self-test fails if it is out of date.
- **Component icons redrawn:** 44 of the 79 component icons (`#i-*`) now use their ANTZ Rounded equivalent, with no markup change (map in `replacements.json`). 10 with no true equivalent keep their drawing (check, help, home, shield, scan, trend, utensils, chef hat, dashboard, heart).
- **Docs:** new Foundations page, ANTZ Rounded icons, laid out like the ANTZ icon builder's library: Line, Filled and Primary views with counts; search by name, label or old file; module and status filters; icon size; tiles grouped by module. Selecting an icon opens a floating side sheet with a large preview (line or filled, grid and keylines), copy sprite id, name or SVG, status, Material reference, the old mobile files it replaces and notes. Primary view: filled or stroke, play, pause or reduced motion, tiles or wall, per row, group by module, and a tile colour picker built on the colour scales with live contrast. Also the replacement map. Releases now include `icons/`.

- **ANTZ Line animated (proposal):** an outline style for the Primary icons after Flaticon's lineal-colour animated icons (style reference only; original drawings). Slim 1.5px strokes on a 48px grid, shown at 72px; ink `--color-text`; one accent detail in a `--scale-primary-600` to `--scale-secondary-600` gradient (3:1 or more on light and dark); the outline draws on and the accent settles with the elastic ease; final frame under reduced motion. All 30 module icons, 28 interface icons with micro-animations (search, refresh, download, upload, success, delete, favourite, calendar, send, lock, visibility, location, alert, star, camera, add, filter, sort, edit, share, copy, print, log out, link, attach, microphone, folder, bookmark) and 12 animal care icons (vaccine, pill, vital signs, temperature, weight, water, weather, birds, fish, transport, scan tag, map), plus four sets of 12: animals, health and lab, facilities and maintenance, and data, reports and time (118 icons in all). Where elements overlap, the front one knocks out what is behind it with a 1.5px gap (a mask, so it works on any background); generated by `tools/primary-line.mjs`, shown by default in the Primary view with a switch to the Tile icons.

### Icons: play once, and which icons to use
- **Animated line icons play once** (2.8s) and rest on their final frame, instead of looping, so they meet WCAG 2.2.2 without a pause control. `data-icon-replay` (new in `components.js`) replays an icon on hover, keyboard focus or tap; `AntzIcons.replay(el)` from script. Every icon also has a still version in `primary-line/static/`.
- **DD-004 (accepted): icon system.** ANTZ Rounded for interface icons, animated line icons for moments (module navigation, empty states, onboarding, confirmations), one module-navigation style per product, one weight per size: **`--icon-stroke` is now 2** (was 1.8), so every component icon renders at its drawn weight, the icon team owns the drawings, drafts are for prototypes. Shown on the icons page as "Which icons to use" and on Governance.

### Foundations: colour scales
- **Colour scales from the ANTZ Design Library (Figma):** 10 families (primary, secondary, tertiary, error, neutral, neutral variant, success, warning, caution, info), 11 steps each, 50 to 950, as 110 primitive tokens `--scale-<family>-<step>` (750 tokens). Exported to CSS, Figma, MUI (`palette.antz.scale`) and React Native (`antzTheme.scale`). Primary 500 is the pinned brand #37BD69; Figma shows the retired #36BC69 there. Added at the System Owner's request, 2026-11-24.
- **Docs:** new Foundations page, Colour scales. The build generates its swatch grid from the tokens, with the label colour that passes AA on each step. **Theme tester:** a Colour scales tab; select a swatch to copy its variable.

### Components
- **Navigation drawer: sliding tab.** Switching modules, the selected rail tab travels to the new one on the elastic settle (`--ease-elastic`, `--duration-slower`), corners and all, like every other tab indicator. `components.js` adds the moving pieces; without it the drawer keeps the static look. Instant under reduced motion.
- **Floating navigation drawer** (`.navdrawer--floating`): set in from the left, top and bottom with a 24px radius. It slides in with the elastic settle (`--ease-move`, `--duration-slower`) and retracts quickly on `--ease-exit`. A hamburger at the top of the rail (`.navdrawer__top`) retracts it from the corner that opened it. The ✕, Escape and the backdrop still work. Tabs go in a `.navdrawer__tabs` group so the hamburger isn't announced as a tab; the older markup still works.
- **Fix:** closing a drawer or side sheet now waits for the short exit animation, not the longer entrance (it lingered before hiding).

### Fixes
- **Navigation drawer:** the selected rail tab's left corners are now true curves on every tone. The panel gradient no longer shows through outside the radius, which made a corner look square. New token `--gradient-tone-tab-corners` (640 tokens).
- **Docs sidebar:** stays in place while the page scrolls (a later `inset-block` was resetting its top), and sits above the sticky page tabs so its shadow is no longer cut off behind them. The white page-tab bar now runs full width behind it too, like the banners.

### Docs site
- **Home hero photos:** the drawn coat patterns are replaced by ten close-up animal photos from `reference/banner images`: tiger, zebra, leopard, giraffe, elephant skin, blue and red macaw feathers, iridescent plumage, tiger coat and fur. Portrait and square photos are cropped to an 8:3 landscape, and all are compressed to WebP (about 3.4 MB in all, each loaded just before its turn). They sit under a 50% deep-green overlay with the same slow crossfade, about every 7 seconds. A soft dark fade behind the text keeps every slide at AA (headline at least 4.4:1, intro at least 5.4:1). The pause button, still image under reduced motion and plain hero in high contrast are unchanged. Photo credits are in `assets/img/CREDITS.md`.
- **Sidebar is now the floating navigation drawer:** sections are the rail (each with its module tone), pages the menu, with page search in the drawer head. On desktop it floats with rounded corners, set in from the left, top and bottom, and slides in on load with the elastic settle. The top-bar hamburger retracts it (exit animation, the page widens) and restores it. Below 1024px it opens over the page from the hamburger, under the top bar. It loads open on every page. The home hero and page banners run full width behind it, and their text starts where the panel ends, plus the page padding.

## 1.2.0-beta.3 (23 November 2026)

Adds the rendered audit (`tools/audit.mjs`), with what it found fixed: 24px touch targets, blue and teal card text, and a deeper blue gradient. Also adds the home hero animal coats. Upgrade by changing `v1.2.0-beta.2` to `v1.2.0-beta.3`; nothing removed or renamed.

### Tools
- **Rendered audit** (`tools/audit.mjs`, needs Chrome and Node 22, no packages): checks what the browser actually shows. That covers every colour token in all 36 combinations of OS and page settings, every text element on every page in four modes (suspects re-measured on real pixels), reduced motion, links, JavaScript errors and tap targets. Deliberate "don't" examples opt out with `data-audit-ignore`. Now a release step.

### Docs site
- **Home hero animal coats:** tiger, zebra, leopard and giraffe patterns, drawn as original artwork by `tools/patterns.py`, crossfade slowly behind the headline, about every 7 seconds. They are tone-on-tone in the hero green and quieter behind the text. A pause button is included (WCAG 2.2.2); the pattern is still under reduced motion and hidden in high contrast.
- **Audit tool:** serves the site over a local HTTP server, so it sees what visitors see. Under `file://` the browser ignores CSS masks.

### Fixes (found by the audit tool)
- **Blue and teal card meta text** is full white (85% fell to 4.2:1 on the blue).
- **Blue gradient:** deeper under text again, so titles on the sky widget clear 4.5:1.
- **Touch targets reach 24px:** the field help button (20px, 18px in stat labels), chip remove buttons (22px), link buttons such as "View all" (20px tall), the toast "Undo" (19px) and the navigation drawer search field (22px).

## 1.2.0-beta.2 (23 November 2026)

Accessibility and correctness fixes from a full rendered audit (every page in four modes, all 36 theme and contrast combinations, reduced motion, links, tap targets). Upgrade by changing `v1.2.0-beta.1` to `v1.2.0-beta.2`; nothing removed or renamed. Teams on 1.2.0-beta.1 should upgrade: two fixes make text readable again for people using high contrast.

### Fixes
- **Main button in dark high contrast:** the label was white on the light green fill (#7BFCA0), about 1.3:1. Light high contrast sets the label to white for its deep green fill. Dark high contrast changed the fill but not the label, so the browser kept the white. Dark high contrast now sets the label to #00210C (about 15:1).
- **Forced dark plus OS "increase contrast":** with the OS asking for more contrast and the page forced to dark, the page got light high-contrast values: secondary text #0E1512 on the dark background, light-mode accents and borders (20 tokens). A missing CSS rule now applies dark high contrast in that case. Every token now resolves correctly in all 36 combinations of OS colour scheme, OS contrast, page theme and page contrast, verified in the browser.
- **Glow and aurora in dark mode:** `--gradient-glow` and `--gradient-aurora` had no dark values, so light text vanished over their light blobs (glow card, Natality widget, aurora card). Both now have dark versions.
- **Blue gradient:** the area under text is deeper (`--gradient-blue` adds sky 40 and 35 stops). The bright corner stays.
- **Vivid widgets (sky, teal):** small text is full white and inset tiles are darker. 86% white over a light glass tile fell to 3.3:1, against our own "never small white text on blue or teal" rule.
- **Mint widget in high contrast:** text switched to white on pale mint. It now uses the constant dark ink `--color-text-on-bright`.
- **Selected icon tab in dark mode:** white on light green. It now uses the brand fill and its label (`--color-accent` with `--color-text-on-accent`).
- **Aurora card meta text:** secondary text instead of muted (4.45:1 before).
- **Spinner and reduced motion:** the spinner had a fixed 0.7s duration and kept turning under reduced motion. It now uses `--duration-spin`, which drops to 0.
- **Touch targets:** "View details" on the animal card and the docs footer links reach 24px.
- **Docs and tester:** the device buttons in the theme tester have accessible names, and site search has a full keyboard focus ring.
- **Contrast gate matches the browser:** the build now re-declares, for dark high contrast, every token that light high contrast sets. It also fails if the CSS cascade could differ from the mode the gate checks. Before, the gate checked a model without the light high-contrast step, which is why this passed. Only this one token was affected.

## 1.2.0-beta.1 (23 November 2026)

Additive: no token or class removed or renamed (94 tokens added). Upgrade by changing `v1.1.0-beta.1` to `v1.2.0-beta.1` in your links. Visual refinements: elastic motion on movement, thinner selected and drop-zone outlines, softer light washes (from 1.1), the record hero on the deep gradient.

### Components (from the Kitchen and Diet web app, DD-002)
- **Navigation drawer** (`.navdrawer`): the hamburger-opened main menu, with a module rail (icon over label) beside the module's menu (search, group headings, items, and a foot with zoo switcher and user). The white rail parts around the active module, so its tab opens into the panel. The panel and tab take the module's tone and fade between tones when the module changes. `components.js` adds open/close, Escape, backdrop, focus return and arrow keys.
- **Module tones**: seven tones (`--color-module-<tone>-{a,b,ta,tb,ink}`), each with a suggested module. `data-tone` on any element sets the current tone (`--color-tone-*`), and three tone gradients follow it (`--gradient-tone-panel`, `-tab`, `-band`). The build emits these on `[data-tone]`.
- **Module band** (`.module-band`): the soft strip behind a module page header.
- **Launcher**: round module tiles (`.tile-module--round`, `--launch-green|amber|sky|slate|coral`, `--plain`) with labels (`.launcher`). Five new launch gradients keep white icons at 3:1.
- **Display headline gradient** (`.t-gradient`, `--gradient-text-brand`): large text only, with a fallback in high contrast and forced colours.
- **Entity header** (`.entity-head`) on the new petrol gradient: picture, name, scientific name, key figures and quiet actions.
- **Side nav group headings** (`.sidenav__group`).
- **Side sheets** (new docs page): the work drawer now has a **floating** variant (`.drawer--floating`). It is inset from the top, right and bottom edges with large rounded corners, so it reads like a dialog sliding in. It has a meta line over a large title, a section heading (`.drawer__section`) and an evenly split footer (`.drawer__foot--split`). For details and forms. `components.js` opens and closes sheets (`data-drawer-open`, `data-drawer-close`, `data-drawer-backdrop`, Escape, focus return).
- **Record hero** (`.record-hero`): the lead card of a detail sheet, on the green gradient. Key figures sit in an inset strip, and the responsible person has quick actions (`.icon-btn--on-strong`).
- **Party card** (`.party`, `--tint`, `--plain`): a person or animal on a record, with a label, name and call or message actions.
- **Outlined row** (`.row--outlined`) with a labelled quantity (`.row__qty`).
- **Tokens instead of literals:** `--color-text-on-strong-secondary` (86% white) and `--color-text-on-strong-muted` (78% white) replace opacity and colour-mix text in the new headers. `--size-launcher-item` and `--size-entity-text` replace two layout numbers. The record hero moves to `--gradient-deep`, so its secondary text passes AA (5.25:1) across the whole card; on `--gradient-green` it fell to 3.7:1 in the lightest corner.
- 11 new icons: utensils, chef-hat, package, truck, bar-chart, settings, book-open, history, receipt, globe, dashboard.
- Size tokens: `--size-drawer-nav`, `--size-rail`, `--size-rail-tab`, `--size-launcher`. 154 new contrast checks (588 in total), all passing.

### Dashboard pieces (from Antz Home style 7, DD-003)
- **Photo hero** (`.hero-photo`): a photograph under a side scrim (`--gradient-scrim-side`) with a glass tag, title and figures in glass icon squares (`.glass-icon`). A compact version with glass chips (`.glass-chip`) leads module homes.
- **Widgets** (`.widget`, fills `--sky`, `--teal`, `--ink`, `--mint`, `--glow`): head, big figure, and a bar chart (`.bars`), inset stat tiles (`.widget__tiles`) or a split (`.widget__split`). Small period pills (`.segmented--xs`). Edit mode (`.is-editing`) shows remove badges, toggled with `data-board-edit` in `components.js`.
- **Status tiles** (`.status-tile--danger|warning|caution|success`): counts that need action, on flat status colours.
- **Quick add** (`.quick-add`), **photo tiles** in a scrolling strip (`.photo-strip`, `.photo-tile`), **icon tabs** (`.icon-tabs`), **week strip and agenda** (`.week-strip`, `.agenda`), **module grid** (`.module-grid`), **module home** card in the side nav (`.sidenav__home`), **greeting** with weather (`.greeting`), and a **score strip** (`.ticker`, `.score-label`).
- Tokens: glass, glass line and bar colours for media (`--color-media-glass|glass-line|bar`), `--color-figure-warm`, `--gradient-scrim-side`, `--gradient-fade-end` (mask), and sizes for the hero, photo tile, bar, bar height, day, quick-add icon, module item and glass blur. 8 new contrast checks.
- New docs page: Dashboard widgets (Stat cards).

### Refinements
- **Motion gallery** (new docs page, Foundations): every motion in one place, with live demos of 31 motions in five groups plus the seven easing curves drawn and animated. Each demo lists its duration and easing tokens and has a Replay button. Controls: Replay all, Slow motion ×4, and a Reduced motion preview.
- **Fix: `hidden` always hides.** Components that set their own `display` (dialog backdrop, menu and others) could stay visible with the `hidden` attribute. A base rule now makes `hidden` win everywhere.
- **Thinner selected outlines:** selected list rows (`.row.is-selected`, checked rows) and selected choice cards (`.choice`) now have a 0.5px outline on high-density screens (token `--border-width-hairline`) and 1px on standard screens. Before, rows were 1.5px and choice cards 2px. Selection is still shown by the green tint and the checkbox or radio, and the outline colour keeps its 3:1 contrast. Keyboard focus keeps its own thicker ring.
- **Drop zone outline:** the dashed outline of `.dropzone` now has exact 4px dashes and 4px gaps. Browsers choose their own dash lengths for `border: dashed`, so it is drawn as a mask (new tokens `--mask-dash-outline` and `--mask-dash-outline-hairline`) cut from the border colour. It is a 0.5px hairline on high-density screens and 1px on standard screens, where a half pixel can't be drawn. Colour, contrast, dark mode and hover come from the same tokens as before.

- **Elastic motion everywhere it fits:** a new token `--ease-move` (the elastic curve) now drives 26 movements: button lift and press, card, row, tile and photo hovers, the switch knob, priority and animal-card controls, tooltips, menus, dialogs, toasts, floating side sheets, rise-in, accordions and the focus ring. Colour and opacity changes, exits, data bars, loops and edge-attached drawers deliberately keep their easing (no overshoot). Change `--ease-move` to tone it down everywhere at once.

### Tools
- **Antz Design System skill** (`skills/antz-design-system/`): an Agent Skill that makes AI assistants build Antz UI only from the system. Its helper (`scripts/antz.mjs`, no dependencies) reads a pinned release from a local clone or the team site and lists components, classes, tokens, icons and rules. It also runs the guardrail check from any project. Requests outside the system get an approved alternative or a proposal. Includes tests (`evals/`) and a team guide (`skills/README.md`). Releases now include `skills/`.

### Governance
- **System Owner named:** Eugin Robinson is the Antz Design Governance owner, from 22 November 2026. Recorded in `governance/README.md`, the Governance page and as the approver of exception EXC-001. Other roles are still to be assigned.

## 1.1.0-beta.1 (22 November 2026)

Additive: no token or class removed or renamed. Prototypes upgrade by changing `v1.0.0-beta.1` to `v1.1.0-beta.1` in their links and, for motion, adding `components.js`.

### Components
- **Animal card, compact and expanded** (`.animal-card`, `data-state="compact|expanded"`): photo-led card with sex tag, CITES appendix, AAID, facts, age and weight pills; expanded adds the photo header with AAID over a scrim, the latest alert, section and site, and a footer of treatment, lab, vaccination and medicine counts with View details. One markup. Expanding and collapsing animate the real card on `--ease-elastic` over `--duration-slower` (about 9% overshoot, then settle, matching the tabs): the photo resizes (staying framed, never stretched), the card's height follows so neighbouring cards glide, and the text, AAID, pills and footer fade in once the photo is under way. No snapshot cross-fades, so no ghosting; works the same in every browser; instant under reduced motion.
- **Stat panels on a wash** (`.stat-row--wash-primary|celebrate|calm|illustrative`, DD-001): the four washes as backgrounds for boxed figures, chosen by meaning; labels move to secondary text. 72 new contrast checks (figures and labels on every wash stop, four modes). Applied to the existing Key insights card (docs and the Home screen) and the Stat figures panel, which now sit on the Primary wash.
- **Fluid tabs**: tabs and segmented controls (line, pill, block, figure tabs, the docs' page tabs and theme switch) get one indicator that glides to the selected item and settles with a gentle elastic overshoot (about 10%, one bounce, no wobble) on the new `--ease-elastic` token over `--duration-slower`, resizing to the label. Instant under reduced motion; without the script the per-item highlight stays. The docs' page-tab underline now uses `--color-accent-indicator` (was the brand fill).
- **`components.js`** (new, optional, no dependencies): behaviour for the sliding tab indicator and the animal card expand. Load it after `components.css`.
- **Animal card optional parts**: only the sex tag, AAID and name are required; leaving out the photo shows the paw mark (scrim dropped, overlay text turns dark), no media block gives a one-column text card, no footer leaves no gap. Spec: `specs/components/animal-card.md`.
- **Softer washes in light mode**: the four gradient washes are half as strong in the light themes (each reference stop blended 50% with white, new primitives `wash.soft-mint|rose|butter|aqua|sky|pink`). Dark themes keep their current stops. Token names are unchanged, so every wash, stat panel and hero updates on its own; all contrast checks pass, with more margin than before. The original reference stops stay in the palette.
- New icons: maximize, minimize, scale, treatment, test tube, syringe, medicine.
- New tokens: `--color-media-chip`, `--color-media-text` for chips and text over photos; `--ease-elastic` (cubic-bezier(.34, 1.56, .64, 1)) for selection indicators, also in the React Native theme.

## 1.0.0-beta.1

First release of the Antz Design System, the successor to ANTZ Design System Foundation v0.2. Class names are unchanged, so prototypes upgrade by changing their stylesheet links.

### Foundations
- **Brand primary #37BD69** (FD-001), pinned in the token source. On light surfaces it is a fill; brand text uses tone 40 (#006D35), thin indicators tone 50 (#008944), focus tone 40. Lime #52F990 is retired.
- **Secondary teal #00D9C7 and tertiary navy #1F415B** (FD-002). Coral, amber, red and sky are status only. Success has its own olive-green family, so the brand never means a status.
- **Main button**: #37BD69 fill with a #00210C label, 7.07:1 (FD-003, amends Library v2 D1).
- Tonal palettes (tones 0 to 100) generated from the Antz key colours; Antz core neutrals and the green board kept.
- Type scale aligned with the dashboard: 16, 18, 20, 24, 36 and 48px steps replace 15, 17, 19, 22, 38 and 46px. Noto Sans fallbacks for Arabic, Devanagari and CJK.
- **Gradients**: the four reference washes as tokens (`--gradient-wash-primary`, `-celebrate`, `-calm`, `-illustrative`), five module gradients, feature gradients re-anchored on the palettes, a photo scrim. Ad hoc gradients are not allowed.
- **Motion**: exit and symmetric easing added; button lift and press, drawer and dialog entrances, `.anim-*` utilities, `.collapse`. Everything stops under reduced motion.

### Themes
- Light and dark (designed separately), high contrast for both (`data-contrast="high"` or `prefers-contrast: more`), compact density (`data-density="compact"`).

### Components
- Brand-safe indicators for checkbox, radio, switch, progress, tabs, choice cards, rows, calendar and ring.
- New: `.status--caution`, `.alert--caution`, `.status--secondary`, `.status--tertiary`, `.btn--secondary-solid`, `.btn--tertiary`, `.btn--text`, `.btn--caution`, `.btn--outline-brand`, `.wash--*`, `.hero-band`, `.card--navy`, `.tile-module`, `.drawer` (work drawer), touch targets of at least 44px on coarse pointers.
- Focus: inputs and search use the focus colour with a soft glow.

### Platforms
- Generated outputs: designer CSS (`tokens.css`), MUI theme options (`dist/mui`), React Native theme (`dist/react-native`), Tokens Studio sets for Figma (`dist/figma`), resolved DTCG JSON (`dist/tokens`), `colors.json`.

### Governance and tooling
- DTCG 2025.10 token source with validation (raw values, references, collisions, pinned brand).
- Contrast gate: 256 checks across light, dark and both high-contrast modes, all passing.
- Rule register (26 rules, 16 automatic) and guardrail check for any prototype or product; self-test with fixtures; exception register with expiry (EXC-001 covers legacy literals in `components.css` until 31 March 2027).
- Two tiers: immutable, checksummed releases (`tools/release.mjs`), Git tags, pre-commit gate.
- Docs: new pages for How it works, Themes and modes, Gradients, Guardrails, Roles and exceptions, Versions and Developer outputs; nav and chrome managed by `tools/docs.mjs`; high-contrast toggle.
- Theme tester (`tester.html`): any screen in every mode and device, compare light and dark or all four modes, right to left, washes, live contrast audit, token inspector, share links.
- `AGENTS.md` for AI assistants, with `CLAUDE.md` as a short adapter.

### Known limits
- React and React Native component packages are not built yet.
- The MUI and React Native themes are untested against the real Antz apps (their repositories were not available).
- The Foundation brand importer has not been re-validated against the new token names.
