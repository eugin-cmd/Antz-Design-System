# @eugin-cmd/antz-react (imported as @antz/react)

React components for the Antz Design System (TD-004). They render the system's own CSS classes, so a React screen
looks exactly like the CSS components on the docs site and like Style 7 (DD-010). The components add the typed API
from the specs, correct markup and accessibility, and behaviour (keyboard, states).

Install (needs a GitHub token with `read:packages` in `GITHUB_TOKEN`, and an `.npmrc` with
`@eugin-cmd:registry=https://npm.pkg.github.com` and `//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}`):

```sh
npm install @antz/react@npm:@eugin-cmd/antz-react@1.2.0-beta.23 react
```

```tsx
import '@antz/react/tokens.css';        // the CSS ships in the package, at the same version
import '@antz/react/components.css';
import { Button, StatusBadge, TextField } from '@antz/react';

<Button variant="primary" icon="check">Approve</Button>
<StatusBadge state="awaiting-review" icon />
<TextField label="Weight" unit="kg" required error={err} onChange={setWeight} />
```

Colour modes follow `data-theme` (`light` | `dark`) and `data-contrast` (`standard` | `high`) on `<html>`.
They work inside MUI apps; the generated MUI theme (`@antz/design-system/mui`) still styles MUI's own components.

| Component | Spec |
| --- | --- |
| `Button` | `specs/components/button.md` (core variants) |
| `IconButton` | `specs/components/icon-button.md` (draft) |
| `TextField` | `specs/components/text-field.md` (draft) |
| `SearchField` | `specs/components/search-field.md` (draft) |
| `SegmentedControl` | `specs/components/segmented-control.md` (draft); tabs move with the arrow keys |
| `SideNav` | The side nav on the Navigation page: light or deep green, the current page marked by the component, counts and separators |
| `StatusBadge`, `WORKFLOW_STATES` | `specs/components/status-badge.md` (draft), RFC-006 and RFC-007 workflow states; `solid` for sample states |
| `Chip` | RFC-005 |
| `TagChip` | DD-009 |
| `Hero` | `specs/components/hero.md` (draft), RFC-003: eight settings |
| `Stat`, `StatGroup` | `specs/components/stat.md` (draft), RFC-004 |
| `Icon` | The system's UI icon set, drawn inline (no sprite) |
| `QuickDock` | DD-011: the launcher dock on every phone home (Modules, Quick actions, Chat, Top) |
| `Launcher` | DD-011: the module sheet, grid or list, for a dialog |
| `ActionGroups` | DD-011: quick actions grouped by module, for a dialog |
| `HomeHeader` | DD-011: the phone home header that folds its greeting on scroll |
| `Observation` | DD-011: an observation note with photo, priority and reactions |
| `Result`, `Results` | DD-012: a value against its reference range, High or Low in words, optional trend |
| `Barcode`, `Barcodes` | DD-012: sample, container and package codes |
| `Sample`, `ContainerRow` | DD-012: a sample type with its containers, quantity and scan progress |
| `ScanSheet` | DD-012: scanning view and slots, with typed entry |
| `SelectionBar` | DD-012: count and action under a multi-select list |
| `LabCard` | DD-012: a request, package or sampling point in a list |
| `SwipeRow` | DD-012: swipe actions, always also in the row's menu |
| `Comment`, `Comments`, `Composer`, `Place` | DD-013: the comment thread, the comment box and a shared place |
| `Audience`, `AudienceGroup`, `PickGroup` | DD-013: who will see something, and the picker group with Select all |
| `Acknowledgement` | DD-013: an announcement people must acknowledge (Acknowledge or Got it) |
| `Carousel` | DD-013: photos with a counter and dots on a fade; `contain` shows photos whole; `cards` for the announcement deck |
| `AudienceSummary` | DD-013: who an announcement went to, as counts; opens the full list |
| `CountCheck` | DD-014: what was counted, then Match and Mismatch as equal choices |
| `Breakdown` | DD-014: one row per state with share, count and a bar |
| `Attestation` | DD-014: a signed statement for any sign-off (audits, necropsy, dispensing) |
| `SwipeRow` `startActions` | DD-014: two-sided swipe (match and mismatch) |
| `TreatmentCard` | DD-015: one animal's treatment: due, overdue, given, skipped or stopped, with its record |
| `DoseCalc` | DD-015: weight in, the dose of each medicine out |
| `MeasureField`, `RateField`, `DoseRate` | DD-015: an amount with its unit; a rate (10 ml per kg); the rate as a chip |
| `FromNowField`, `addFromNow` | DD-015: a number and days, weeks or months, and the date it works out to |
| `Stock` | DD-015: availability per store |
| `PatientCard` | DD-016: one patient row for every hospital stage, with a facts slot, actions and the reason |
| `VisitType`, `Condition`, `Stay` | DD-016: visit category, health condition, length of stay |
| `ListGroup` | DD-016: a title and a count that open to their rows |
| `RecordSection`, `ScrollRow` | DD-017: a patient record section with View all; a row that scrolls sideways |
| `VitalTile` | DD-017: one vital sign, the latest reading and a tiny trend (bars or line) |
| `Severity`, `Finding` | DD-017: Mild, Moderate, Severe; a symptom or assessment with its course in words |
| `MedicationCourse` | DD-017: how often, dose times, the day of the course, dates, route and note |
| `PrecautionCard` | DD-017: a medicine that caused an adverse effect, to avoid |
| `SectionTabs` | DD-019: many record sections in a scrolling strip with an all-sections menu |
| `MonitorCard` | DD-019: one monitored parameter: schedule, latest reading, normal range and trend |
| `TimeGrid`, `Slot` | DD-019: a day by the hour; dose states Given, Due, Missed, Skipped |
| `NoteEditor` | DD-019: a clinical note with bold, italic, lists, files and dictation |
| `TaxonLadder`, `TaxonPath` | DD-020: taxonomy root first; the ranks above a species in one line |
| `IucnStatus`, `IucnPicker` | DD-020: IUCN code and name; pick a status with its meaning |
| `AddSelect` | DD-020: a counted list of chosen items with add, remove and +N more |
| `ParentPair` | DD-020: a hybrid's parents joined by × |
| `EggCard`, `EggCondition`, `EggStage` | DD-021: an egg; condition on signal tones; stage on workflow states |
| `CountGrid` | DD-021: counts by condition and warmth; the total feeds the button |
| `ShareSplit`, `ParentSlot` | DD-021: probable parents' shares (100%); Mother or Father, confirmed or probable |
| `LineChart` | DD-021: actual against ideal, the ideal range shaded |
| `Pedigree` | DD-018: a family tree with highlight, generations and zoom |
| `PedigreeNode`, `PedigreePlaceholder` | DD-018: one animal; an unknown parent to add |
| `PedigreeStem`, `PedigreePill`, `PedigreePair`, `Litter`, `PedigreeRef` | DD-018: links, pairs, litters and references |
| `Kinship` | DD-018: inbreeding and kinship figures |
| `ClutchCard`, `EggState` | DD-021: a clutch that opens to egg rows; Fresh, Fertile, Discard, Hatched |
| `RouteSteps` | DD-022: one stage tracker for routes, approvals, sign-off, levels, pipelines and wizards |
| `ChangeDiff` | DD-022: what a request changes, Was → Now |
| `OrderLine`, `OrderLines` | DD-022: items of a request with several |
| `LocationPicker` | DD-022: Site › Section › Enclosure › Animal, stop at any level |
| `DayDivider` | DD-022: a list grouped by day |
| `Rating`, `RatingShow` | DD-022: one to five stars; Not rated in words |
| `Slider` | DD-022: a value or a range on a track |
| `IncidentSeverityBadge`, `SeverityPick` | DD-023: Low, Medium, High, Critical in words |
| `TypePick` | DD-023: category, then type |
| `Involved`, `Statement` | DD-023: people and animals involved; witness statements |
| `CapaItem` | DD-023: a corrective or preventive action |
| `Lightbox` | DD-023: one photo at a time |
| `FeedBand` | DD-024: one feeding time and its items, to edit |
| `RationTable` | DD-024: amounts by feeding time and band |
| `Nutrition` | DD-024: energy and grouped figures |
| `ScopeLadder` | DD-024: which diet applies at each level |
| `formatINR`, `Money` | DD-025: ₹ with Indian grouping; −₹ |
| `BillLines`, `AmountStack` | DD-025: bill lines with totals; what we pay |
| `Match`, `Ageing` | DD-025: three-way match; days into the term and how late |
| `VendorPick`, `QuoteGrid` | DD-025: vendors with flags; quotes per item |
| `AgeBuckets`, `Wait` | DD-026: waiting-time ranges; pending for n days |
| `ProgressChip` | DD-026: done of total with a meter |
| `ResultGrid`, `ResultFlagBadge` | DD-026: desktop result entry; High, Low, Normal |
| `ReportRow` | DD-026: a report file with print and download |
| `Question` | DD-027: a question with equal answers and its outcome in words |
| `AnswerRules` | DD-027: what each answer does |
| `ComplianceScore`, `scoreBand` | DD-027: the score ring and its band in words |
| `ScheduleRow`, `Recurrence` | DD-027: scheduled audits; repeats said in a sentence |
| `PermMatrix` | DD-027: departments by View, Do and Build |
| `DeviceCard` | DD-028: a device; connection and mapping apart |
| `ThresholdAssessment` | DD-028: a value against its safe range, with an agreeing sentence |
| `SplitBar` | DD-028: online and offline in one bar |
| `RadiologyReport` | DD-029: findings by region, numbered impression and recommendations |
| `SessionCard` | DD-030: a training session with ratings, or Not rated |
| `ReadingSummary` | DD-030: latest reading with its change in words and the four figures |
| `ReadingLog` | DD-030: readings with the date once and a note that opens |
| `ScanResult` | DD-031: the outcome after a gate scan, one action or Close |
| `AccessPass` | DD-031: a credential with QR; `print` for the plain variant |
| `Coverage`, `CoverageMark` | DD-031: documents against needs, a mark and a word per cell |
| `FieldDef`, `FieldDefs` | DD-031: template builder rows |
| `OrganFindings`, `Organ` | DD-032: organ systems and one finding per organ in words |

## Charts (`@antz/react/charts`, DD-033, TD-006)

A separate entry point, so the main package stays dependency-free. Install the chart peers in the app:
`npm install @mui/x-charts @mui/material @emotion/react @emotion/styled`, then
`import { Bars, Lines, Donut, Sparkline, GaugeChart, Scatter } from '@antz/react/charts'`.

| Component | Use |
|---|---|
| `ChartFrame` | Title, description, legend and the Chart/Table switch around any chart |
| `Bars` | Columns or bars: grouped, stacked, 100%, with a target line |
| `Lines` | Line, area, stacked area, step line, normal-range band, target |
| `Donut` | Seven named parts and Other, the total in the middle |
| `Sparkline` | A small trend for figure tiles; `label` says the trend in words |
| `GaugeChart` | One reading against its range; the status in words |
| `Scatter` | Two measures per record; three series at most |
| `Lollipop` | A ranking, biggest first, on thin stems |
| `Bullet` | Actual against target within poor, fair and good ranges |
| `Histogram` | How records spread across ranges of one measure |
| `BoxPlot` | Quartiles, median and outliers per group, with a reference range |
| `Bubble` | Scatter with a third measure as dot area |
| `Funnel` | Stages of a process with the share carried on |
| `Waterfall` | From a start through increases and decreases to a total |
| `CalendarHeatmap` | A value per day across months |
| `PopulationPyramid` | Animals by age band and sex |
| `Survivorship` | Share still alive by age, with the half-way line |
| `Treemap` | Many parts of a whole as rectangles, biggest first |
| `Waffle` | A few parts of a whole as a hundred squares |
| `Sankey` | Flows between places or stages, sized by amount |
| `Timeline` | Spans and milestones over dates (Gantt), with today |
| `PunchCard` | Amounts by weekday and hour as dot area |
| `Radar` | One profile across measures on a shared scale |
| `SmallMultiples` | The same small chart per animal or site, one scale |

Colours come from the chart tokens (`--color-chart-series-1..7`, `-other`), so charts follow light, dark and high contrast.

## Working on it

```sh
cd packages/react
npm ci
npm run build        # icons, then TypeScript to dist/ (ESM and types)
npm run playground   # bundles playground/main.tsx; open playground/index.html in Chrome
```

Tests: `cd tests/browser && npx playwright test react` (behaviour, accessibility, colour tokens in three modes, and
parity with the CSS components).

Publishing (TD-005): `.github/workflows/publish-react.yml` publishes to GitHub Packages on every release tag, after the
system's gates, with GitHub's own token. The version always equals the system's `VERSION`.
