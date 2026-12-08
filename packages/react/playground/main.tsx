import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, IconButton, TextField, SearchField, SegmentedControl, SideNav, StatusBadge, WORKFLOW_STATES, Chip, TagChip, Hero, Stat, StatGroup, Icon, QuickDock, Launcher, ActionGroups, HomeHeader, Observation, Result, Results, Barcodes, Sample, ContainerRow, ScanSheet, SelectionBar, LabCard, SwipeRow, Comment, Comments, Composer, Place, Audience, AudienceGroup, PickGroup, Acknowledgement, Carousel, AudienceSummary, CountCheck, Breakdown, Attestation, TreatmentCard, DoseCalc, RateField, DoseRate, FromNowField, Stock, PatientCard, VisitType, Condition, Stay, ListGroup, RecordSection, ScrollRow, VitalTile, Severity, Finding, MedicationCourse, PrecautionCard, SectionTabs, MonitorCard, TimeGrid, NoteEditor, TaxonLadder, TaxonPath, IucnStatus, IucnPicker, AddSelect, ParentPair, EggCard, EggCondition, EggStage, CountGrid, ShareSplit, ParentSlot, LineChart, Pedigree, PedigreeNode, PedigreePlaceholder, PedigreeStem, PedigreePill, PedigreePair, Litter, PedigreeRef, Kinship, RouteSteps, ChangeDiff, OrderLine, OrderLines, LocationPicker, DayDivider, Rating, RatingShow, Slider, IncidentSeverityBadge, SeverityPick, TypePick, Involved, Statement, CapaItem, Lightbox, FeedBand, RationTable, Nutrition, ScopeLadder, Money, BillLines, AmountStack, Match, Ageing, VendorPick, QuoteGrid, AgeBuckets, ProgressChip, Wait, ResultGrid, ReportRow, Question, AnswerRules, ComplianceScore, ScheduleRow, PermMatrix, DeviceCard, ThresholdAssessment, SplitBar, RadiologyReport, SessionCard, ReadingSummary, ReadingLog, ScanResult, AccessPass, Coverage, FieldDef, FieldDefs, OrganFindings, type FromNowUnit, type WorkflowState } from '../src';

const IMG = '../../../assets/img/';

function Mode() {
  const [m, setM] = useState<'light' | 'dark' | 'hc'>('light');
  const set = (v: 'light' | 'dark' | 'hc') => { setM(v); const r = document.documentElement; r.dataset.theme = v === 'dark' ? 'dark' : 'light'; r.dataset.contrast = v === 'hc' ? 'high' : 'standard'; };
  return <SegmentedControl label="Colour mode" role="buttons" variant="pill" value={m} onChange={set}
    options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'hc', label: 'High contrast' }]} />;
}

function App() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'pending' | 'shipped' | 'disputes'>('pending');
  const [nav, setNav] = useState('#dashboard');
  const [period, setPeriod] = useState<'7d' | '30d' | 'all'>('7d');
  const [filters, setFilters] = useState<Record<string, boolean>>({ All: true, Medical: false, Lab: false, Pharmacy: false });
  const [weight, setWeight] = useState('');
  const [saving, setSaving] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [modQ, setModQ] = useState('');
  const [actQ, setActQ] = useState('');
  const [dockClicks, setDockClicks] = useState('');
  const [tubes, setTubes] = useState(2);
  const [picked, setPicked] = useState(2);
  const [labLog, setLabLog] = useState('');
  const [draft, setDraft] = useState('');
  const [annLog, setAnnLog] = useState('');
  const [auLog, setAuLog] = useState('');
  const [w1, setW1] = useState('22.5');
  const [fnN, setFnN] = useState(2);
  const [fnU, setFnU] = useState<FromNowUnit>('weeks');
  const [rate, setRate] = useState('10');
  const [picked1, setPicked1] = useState(false);
  const [eggCounts, setEggCounts] = useState<Record<string, Record<string, number>>>({ Intact: { Warm: 2 }, Cracked: { Warm: 2 }, 'Thin shelled': { Warm: 2, Cold: 2 } });
  const [auNote, setAuNote] = useState('');
  const [sites, setSites] = useState<Record<string, boolean>>({ 'North camp': true, 'River park': true, 'Wetland reserve': false, 'Hill station': false });
  const states = Object.keys(WORKFLOW_STATES) as WorkflowState[];
  return (
    <>
      <div className="pg-top"><b>Antz React · playground</b><Mode /></div>
      <main className="pg">
        <h1>React components</h1>
        <p className="pg-lead">Every component here is the React version, rendering the system's own CSS. Try them with the mouse and the keyboard, in each colour mode.</p>

        <section id="button"><h2>Button</h2><p className="pg-lead">Core variants from the button spec. Clicked: <span data-testid="clicks">{clicks}</span></p>
          <div className="pg-panel">
            <div className="pg-row">
              <Button variant="primary" onClick={() => setClicks((c) => c + 1)}>Approve</Button>
              <Button variant="secondary">See details</Button>
              <Button variant="outline" icon="pencil">Edit</Button>
              <Button>Cancel</Button>
              <Button variant="ghost">Decline</Button>
              <Button variant="text">View all</Button>
              <Button variant="tertiary">Done</Button>
              <Button variant="danger" icon="trash">Delete file</Button>
            </div>
            <div className="pg-row">
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="lg">Large</Button>
              <Button variant="primary" pill>Pill</Button>
              <Button variant="primary" disabled>Disabled</Button>
              <Button variant="primary" data-testid="save" loading={saving} onClick={() => setSaving(true)}>{saving ? 'Saving' : 'Save (shows loading)'}</Button>
              {saving && <Button variant="ghost" size="sm" onClick={() => setSaving(false)}>Reset</Button>}
            </div>
          </div>
        </section>

        <section id="icon-button"><h2>Icon button</h2>
          <div className="pg-panel"><div className="pg-row">
            <IconButton icon="bell" label="Notifications, 3 new" dot />
            <IconButton icon="pencil" label="Edit" variant="ghost" />
            <IconButton icon="plus" label="Add" variant="round" />
            <IconButton icon="check" label="Confirm" variant="solid" />
            <IconButton icon="filter" label="Filter" variant="tint" tone="teal" />
            <IconButton icon="sliders" label="Settings" variant="line" />
            <IconButton icon="search" label="Search" size="sm" />
            <IconButton icon="trash" label="Delete" disabled />
            <span className="pg-band"><IconButton icon="more" label="More" variant="on-strong" /></span>
          </div></div>
        </section>

        <section id="text-field"><h2>Text field</h2>
          <div className="pg-panel pg-grid2">
            <TextField label="Weight" unit="kg" value={weight} onChange={setWeight} inputMode="decimal"
              error={weight && isNaN(Number(weight)) ? 'Enter a weight in kg, e.g. 42.5' : undefined} hint="As measured today." required />
            <TextField label="Display name" placeholder="e.g. Asha" hint="Shown to your team." optional />
            <TextField label="Animal" icon="paw" placeholder="Name or AAID" endAction={{ icon: 'scan', label: 'Scan a tag', onClick: () => {} }} />
            <TextField label="Batch number" defaultValue="B-2026-114" status="success" hint="Matches the pharmacy record." />
            <TextField label="Company" defaultValue="Riverside Zoo" disabled />
            <TextField label="Notes" variant="filled" size="lg" placeholder="Large, filled" />
          </div>
        </section>

        <section id="search-field"><h2>Search field</h2>
          <div className="pg-panel pg-grid2">
            <SearchField label="Search animals" placeholder="Search animals, IDs or enclosures" value={q} onChange={setQ} shortcut="/" />
            <SearchField label="Search requests" placeholder="Search requests" variant="pill" value={q} onChange={setQ} />
          </div>
          <p className="pg-out">Value: <span data-testid="search-value">{q || '(empty)'}</span></p>
        </section>

        <section id="segmented"><h2>Segmented control</h2><p className="pg-lead">As tabs, the arrow keys move between them.</p>
          <div className="pg-panel">
            <SegmentedControl label="Requests" value={tab} onChange={setTab}
              options={[{ value: 'pending', label: 'Pending', count: 8 }, { value: 'shipped', label: 'Shipped' }, { value: 'disputes', label: 'Disputes' }]} />
            <SegmentedControl label="Period" role="buttons" variant="xs" value={period} onChange={setPeriod}
              options={[{ value: '7d', label: '7D' }, { value: '30d', label: '30D' }, { value: 'all', label: '30+' }]} />
            <SegmentedControl label="Section" variant="line" value={tab} onChange={setTab}
              options={[{ value: 'pending', label: 'Pending' }, { value: 'shipped', label: 'Shipped' }, { value: 'disputes', label: 'Disputes' }]} />
            <p className="pg-out">Selected: <span data-testid="tab-value">{tab}</span> · period <span data-testid="period-value">{period}</span></p>
          </div>
        </section>

        <section id="side-nav"><h2>Side nav</h2><p className="pg-lead">The current page is marked by the component: a soft tint and accent text on light, a glass tint on deep green.</p>
          <div className="pg-panel pg-grid2">
            <SideNav label="Main" current={nav} items={[
              { label: 'Dashboard', href: '#dashboard', icon: 'home', onClick: () => setNav('#dashboard') },
              { label: 'Species management', href: '#species', icon: 'paw', onClick: () => setNav('#species') },
              { label: 'Team', href: '#team', icon: 'users', count: 1, countTone: 'danger', onClick: () => setNav('#team') },
              { separator: true },
              { label: 'Settings', href: '#settings', icon: 'settings', onClick: () => setNav('#settings') },
            ]} />
            <SideNav label="Main, deep green" tone="deep" brand="ANTZ" current={nav} items={[
              { label: 'Dashboard', href: '#dashboard', icon: 'home', onClick: () => setNav('#dashboard') },
              { label: 'Species management', href: '#species', icon: 'paw', onClick: () => setNav('#species') },
            ]} />
          </div>
          <p className="pg-out">Current: <span data-testid="nav-value">{nav}</span></p>
        </section>

        <section id="status"><h2>Status badge and workflow states</h2>
          <div className="pg-panel">
            <div className="pg-row">{states.map((s) => <StatusBadge key={s} state={s} icon />)}</div>
            <div className="pg-row">{states.map((s) => <StatusBadge key={s} state={s} />)}</div>
            <div className="pg-row" data-status="solid">{(['received', 'in-progress', 'not-received', 'rejected'] as WorkflowState[]).map((s) => <StatusBadge key={s} state={s} icon solid />)}</div>
            <div className="pg-row">
              <StatusBadge kind="success">Connected</StatusBadge><StatusBadge kind="info" live>Working</StatusBadge>
              <StatusBadge kind="warning">Waiting</StatusBadge><StatusBadge kind="danger">Failed</StatusBadge>
              <StatusBadge state="completed" icon>Dispensed</StatusBadge>
              <StatusBadge kind="highlight" variant="overline">New</StatusBadge><StatusBadge variant="overline">Template</StatusBadge>
            </div>
          </div>
        </section>

        <section id="chip"><h2>Chip</h2>
          <div className="pg-panel"><div className="pg-row">
            {Object.keys(filters).map((f) => <Chip key={f} selected={filters[f]} onSelectedChange={(v) => setFilters({ ...filters, [f]: v })}>{f}</Chip>)}
            <Chip icon="plug" variant="outline" selected={false}>Integrations</Chip>
            <Chip disabled>Devices</Chip>
          </div></div>
        </section>


        <section id="hero"><h2>Hero</h2><p className="pg-lead">One Hero, eight settings (RFC-003). Each example uses the same content as its docs page.</p>
          <div className="pg-panel">
            <div className="shell-host" data-hero="photo"><Hero setting="photo" image={IMG + 'banners/fur.webp'} title="Every species, every site" subtitle="Track every animal across all your sites"
              overline={<span className="tag tag--glass"><Icon name="paw" />Species management</span>}
              figures={[{ value: '2,411', label: 'Species', icon: 'paw' }, { value: '110,020', label: 'Animals', icon: 'paw' }, { value: '9', label: 'Sites', icon: 'pin' }]} /></div>
            <div className="shell-host" data-hero="foot"><Hero setting="photo" variant="foot" image={IMG + 'banners/elephant.webp'} overline="All sites" title="All site insights" spread
              figures={[{ value: '341', label: 'Sites' }, { value: '781', label: 'Sections' }, { value: '2,171', label: 'Enclosures' }, { value: '26,214', label: 'Animals' }]}
              foot={{ icon: 'grid', text: '8 clusters', link: { label: 'View all sites', href: '#' } }} /></div>
            <div className="shell-host" data-hero="banner"><Hero setting="photo" variant="banner" image={IMG + 'banners/tiger.webp'} title="Care for every animal, every day." subtitle="Live counts across all 10 sites"
              overline={<span className="tag tag--glass">Medical · animal health</span>}>
              <div className="widget__chips"><Stat surface="glass" value="2,904" label="Animals sick" /><Stat surface="glass" value="160" label="Species" /></div></Hero></div>
            <div className="shell-host" data-hero="app"><Hero setting="photo" variant="app" image={IMG + 'banners/tiger.webp'} back={{ label: 'Animals', href: '#' }} barEnd={<IconButton icon="more" label="More" />}
              overline="AAID 000482 · Male · 4 years" title="Sheru" subtitle="Bengal tiger · Tiger enclosure 2">
              <div className="tag-strip"><Icon name="tag" /><TagChip label="Aggressive" priority="critical" /><TagChip label="In transit" isPrivate priority="high" /></div></Hero></div>
            <div className="shell-host" data-hero="band"><Hero setting="band" tone="navy" title="Necropsy queue" overline="Waiting for necropsy · all centres" open={{ label: 'Open', href: '#' }}
              figure={{ value: '67', caption: 'carcasses received · 27 high priority' }}
              actions={<button type="button" className="glass-btn">Start the next one<Icon name="arrow-right" /></button>} /></div>
            <div className="shell-host" data-hero="split"><Hero setting="split" image={IMG + 'banners/giraffe.webp'} overline="Today · 24 Nov 2026" title={<>Today's egg collection: <em>0 eggs</em></>} subtitle="Collected at Adirampattinam so far today" /></div>
            <div className="shell-host" data-hero="record"><Hero setting="record" titleAs="h3" overline="From" title="Adirampattinam central pharmacy" figures={[{ value: '1', label: 'medicines' }, { value: '1', label: 'total quantity' }]} /></div>
            <div className="shell-host" data-hero="entity"><Hero setting="entity" titleAs="h4" icon="paw" title="Indian Leopard" subtitle="Panthera pardus fusca" meta="Taxonomy ID: 63258"
              figures={[{ value: '31', label: 'Animals held' }, { value: '6', label: 'Sites' }, { value: '4', label: 'Diets' }]}
              actions={<><Button variant="ghost" size="sm" icon="image">Photos</Button><Button variant="ghost" size="sm" icon="history">Diet history</Button></>} /></div>
            <div className="shell-host" data-hero="row"><Hero setting="row" titleAs="h4" className="wash wash--primary" overline="Good morning" title="Every species, every site" subtitle="Animal management across 9 sites"
              figures={[{ value: '2,411', label: 'Species' }, { value: '110,020', label: 'Animals' }, { value: '9', label: 'Sites' }]} /></div>
            <div className="shell-host" data-hero="lg"><Hero setting="lg" icon="medicine" title="Your pharmacy today" subtitle="Your shelf, your counter and your requests to Central."
              figures={[{ value: '2', label: 'Expired medicines', icon: 'alert', danger: true }, { value: '12', label: 'Requests from doctors', icon: 'send' }, { value: '4', label: 'Medicines received', icon: 'package' }]} /></div>
          </div>
        </section>

        <section id="stat"><h2>Stat and Stat group</h2><p className="pg-lead">One figure component and three layouts (RFC-004).</p>
          <div className="pg-panel">
            <div className="pg-row" data-stat="plain"><Stat value="658" label="across 4 sites" /><Stat size="lg" value="210" label="Accessions" /></div>
            <div className="pg-row" data-stat="tone"><Stat surface="tone" tone="danger" label="Emergencies incoming" value="2" caption="Waiting to be admitted" /><Stat surface="tone" tone="caution" label="Prescriptions due" value="7" caption="Before 6 pm" /></div>
            <div className="pg-row" data-stat="chart"><Stat surface="chart" value="₹62,500" label="worth of medicines received in 12 months"><span className="tag tag--soft">Busiest month · Oct 2026</span></Stat></div>
            <div data-stat="row"><StatGroup setting="row" boxed center wash="primary"><Stat accent value="24" label="Births" /><Stat accent value="6" label="Transfers" /><Stat accent value="1" label="Deaths" /></StatGroup></div>
            <div data-stat="panel"><StatGroup setting="panel" items={[{ value: '100', label: 'Animals' }, { value: '1', label: 'Species' }, { value: 'Ravi', label: 'Keeper' }]} /></div>
            <div className="pg-band" data-stat="glass"><div className="pg-row"><Stat surface="glass" value="29" label="Our collection" /></div>
              <StatGroup setting="panel" glass items={[{ value: '35', label: 'Species' }, { value: '9,044', label: 'Animals' }, { value: '15', label: 'Sections' }, { value: '104', label: 'Enclosures' }]} />
              <StatGroup setting="meters" items={[{ value: '2', label: 'medicines' }, { value: '5', label: 'total quantity' }]} /></div>
          </div>
        </section>

        <section id="phone-home"><h2>Phone home</h2><p className="pg-lead">The launcher dock, module sheet, quick actions, folding header and observation card (DD-011). Dock pressed: <span data-testid="dock">{dockClicks}</span></p>
          <div className="pg-panel">
            <div className="pg-row" data-phone="dock" style={{ paddingTop: 56 }}><QuickDock chatCount={3} showTop onModules={() => setDockClicks('modules')} onQuickActions={() => setDockClicks('actions')} onChat={() => setDockClicks('chat')} onTop={() => setDockClicks('top')} style={{ position: 'relative', bottom: 'auto' }} /></div>
            <div data-phone="launcher" style={{ maxWidth: 390 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}><SearchField label="Search modules" value={modQ} onChange={setModQ} />
                <SegmentedControl label="Show as" role="buttons" value={view} onChange={setView} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} /></div>
              <Launcher view={view} filter={modQ} modules={[
                { label: 'Pharmacy', icon: 'medicine', tone: 'coral', href: '#phone-home' }, { label: 'Lab', icon: 'test-tube', tone: 'amber', href: '#phone-home' },
                { label: 'Animals', icon: 'paw', tone: 'green', href: '#phone-home' }, { label: 'Housing', icon: 'home', tone: 'teal', href: '#phone-home' },
                { label: 'Diet', icon: 'chef-hat', tone: 'sky', href: '#phone-home' }, { label: 'Audit', icon: 'clipboard', tone: 'violet', href: '#phone-home' },
                { label: 'Help desk', icon: 'help', tone: 'navy', href: '#phone-home' }, { label: 'Announcements', icon: 'megaphone', tone: 'teal', href: '#phone-home' },
                { label: 'Users', icon: 'users', tone: 'navy', href: '#phone-home' }]} /></div>
            <div data-phone="actions" style={{ maxWidth: 390 }}>
              <SearchField label="Search actions" value={actQ} onChange={setActQ} />
              <ActionGroups headingAs="h5" filter={actQ} groups={[
                { title: 'Lab', icon: 'test-tube', tone: 'amber', actions: [{ label: 'New lab request', href: '#phone-home' }, { label: 'Lab requests', href: '#phone-home' }, { label: 'Collect samples', href: '#phone-home' }, { label: 'Stored samples', href: '#phone-home' }] },
                { title: 'Medical', icon: 'medicine', tone: 'coral', actions: [{ label: 'Animal medical record', href: '#phone-home' }, { label: 'Dispense medicine', href: '#phone-home' }, { label: 'Admit to hospital', href: '#phone-home' }] }]} /></div>
            <div data-phone="head" style={{ maxWidth: 390 }}>
              {[false, true].map((f) => <HomeHeader key={String(f)} folded={f} style={{ position: 'relative' }}
                greeting={<div className="greeting"><span className="avatar avatar--lg" style={{ '--av-bg': 'var(--hue-amber-soft)', '--av-fg': 'var(--hue-amber-ink)' } as React.CSSProperties}>AR</span><span className="greeting__text"><small>Good afternoon,</small><b>Asha Rao</b></span>
                  <span className="greeting__weather"><Icon name="sun" />27°<small>Sunny</small></span><IconButton icon="bell" label="Notifications" variant="ghost" /></div>}
                account={<a className="avatar" href="#phone-home" aria-label="Your account" style={{ '--av-bg': 'var(--hue-amber-soft)', '--av-fg': 'var(--hue-amber-ink)' } as React.CSSProperties}>AR</a>}
                search={<><label className="search"><Icon name="search" /><input type="search" placeholder="Search" aria-label={f ? 'Search, folded header' : 'Search'} /></label><IconButton icon="scan" label="Scan to find a record" variant="round" /></>} />)}</div>
            <div className="observations" data-phone="observation" aria-label="Observation notes" style={{ maxWidth: 720 }}>
              <Observation titleAs="h4" priority="critical" image={IMG + 'species/sloth-bear.webp'} imageAlt="Sloth bear in its night house"
                subject={{ id: 'AAID 190317', name: 'Sloth bear', image: IMG + 'species/sloth-bear.webp', href: '#phone-home', more: 2 }}
                title="Deep flank wound" date="03 Sep" dateTime="2026-09-03" tags={['Open wound', 'Bleeding']}
                text="A 6cm cut on the left flank at the morning check, still bleeding lightly. Moved to the night house and called the duty vet. Needs cleaning and a suture before it goes back out."
                author={{ name: 'Meera Kulkarni', initials: 'MK' }} likes={12} comments={4} />
              <Observation titleAs="h4" priority="normal" image={IMG + 'species/chital.webp'} imageAlt="Chital grazing"
                subject={{ id: 'AAID 169095', name: 'Chital', image: IMG + 'species/chital.webp', href: '#phone-home', more: 3 }}
                title="Coat thinning on the shoulders" date="30 Aug" dateTime="2026-08-30" tags={['Grooming', 'Routine check']}
                text="Slight thinning on four of the herd, most likely the seasonal moult. Skin is clean with no scratching. A photo each week will tell a moult from a problem."
                author={{ name: 'Joel Bhatt', initials: 'JB' }} likes={5} comments={2} />
            </div>
          </div>
        </section>

        <section id="lab"><h2>Lab parts</h2><p className="pg-lead">Results, samples, scanning, selection, lab cards and swipe rows. Last action: <span data-testid="lab">{labLog}</span></p>
          <div className="pg-panel">
            <div data-lab="results" style={{ maxWidth: 420 }}><Results aria-label="Results">
              <Result name="pH" reference="6.5–8.5" value="7.1" flag="normal" />
              <Result name="Total dissolved solids" reference="< 500 mg/L" value="612" unit="mg/L" flag="high" />
              <Result name="Total dissolved solids" reference="< 500 mg/L" value="612" unit="mg/L" flag="high" trend={{ values: [380, 410, 450, 520, 612], low: 0, high: 500 }} />
            </Results></div>
            <div data-lab="sample" style={{ maxWidth: 420 }}><Sample title="Whole blood" subtitle="3 tests" state={<StatusBadge state="in-progress" />}
              facts={[<>Tests <b>0/3</b> completed</>, <><b>2</b> departments</>]}>
              <ContainerRow name="Lavender top tube" volume="2 ml" quantity={tubes} onQuantityChange={setTubes} scanned={{ done: 2, codes: ['SMP-250043-1', 'SMP-250043-2'] }} />
              <ContainerRow name="Blood culture bottle" volume="10 ml" onAdd={() => setLabLog('add container')} />
            </Sample></div>
            <div data-lab="scan" style={{ maxWidth: 390 }}><ScanSheet group="Whole blood" item="Blood culture bottle · 10 ml" slots={[{ code: 'SMP-250102-1' }, {}]} onEdit={(i) => setLabLog(`edit ${i + 1}`)} /></div>
            <div data-lab="select" style={{ maxWidth: 390 }}><SelectionBar style={{ position: 'relative' }} count={picked} actionLabel="Add tests" onAction={() => setLabLog('add tests')} />
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicked(0)}>Clear picks</button></div>
            <div data-lab="card" style={{ maxWidth: 420 }}><LabCard priority="high" kind="Clinical" title="LT11-00023" meta="Central lab · Asha Rao · 6 Oct 2026, 12:24"
              end={<><StatusBadge state="in-progress" /><IconButton icon="more-v" label="More for LT11-00023" variant="ghost" size="sm" /></>}
              subject={{ media: <img src={IMG + 'species/indian-leopard.webp'} alt="" />, title: 'AID 1182/24 · Leopard', detail: 'Big cat enclosure 2' }}
              foot={<><span>Tests <b>2/13</b> completed</span><span>Samples <b>1/4</b> received</span></>} /></div>
            <div data-lab="swipe" style={{ maxWidth: 390 }}><SwipeRow actions={[{ label: 'Change', icon: 'swap', kind: 'change', onClick: () => setLabLog('change') }, { label: 'Delete', icon: 'trash', kind: 'delete', onClick: () => setLabLog('delete') }]}>
              <ContainerRow name="Plain red top tube" volume="5 ml" end={<IconButton icon="more-v" label="More for plain red top tube" variant="ghost" size="sm" />} /></SwipeRow></div>
            <div data-lab="codes"><Barcodes codes={['SMP-250042-1']} /></div>
          </div>
        </section>

        <section id="announcements"><h2>Comments and announcements</h2><p className="pg-lead">Comments, the comment box, the audience, the acknowledgement and the carousel. Last action: <span data-testid="ann">{annLog}</span></p>
          <div className="pg-panel">
            <div data-ann="comments" style={{ maxWidth: 390 }}><Comments days={[{ day: 'Today', comments: <>
              <Comment author={{ name: 'Meera Kulkarni', initials: 'MK' }} time="12:30" dateTime="2026-12-04T12:30" text="Thanks for the update. The keepers at the aviary have the new times." onReply={() => setAnnLog('reply')} menu={<IconButton icon="more-v" label="More for Meera Kulkarni's comment" variant="ghost" size="sm" />} />
              <Comment author={{ name: 'Joel Bhatt', initials: 'JB' }} time="18:23" text="Meeting point for the walk:" attachments={<Place name="Sector 24, north gate" address="Near the elephant camp service road" href="#announcements" />} menu={<IconButton icon="more-v" label="More for Joel Bhatt's comment" variant="ghost" size="sm" />} />
            </> }]} />
              <Composer style={{ position: 'relative' }} value={draft} onChange={setDraft} onSend={(v) => { setAnnLog('sent: ' + v); setDraft(''); }} onAttach={() => setAnnLog('attach')} /></div>
            <div data-ann="audience" style={{ maxWidth: 390 }}><Audience aria-label="Who can see this announcement">
              <AudienceGroup title="Sites 23 · Roles 3" members={[{ name: 'North camp', detail: 'Site manager, Super admin', image: IMG + 'species/chital.webp' }, { name: 'River park', detail: 'Site manager, Super admin', image: IMG + 'species/gaur.webp' }, { name: 'Wetland reserve', detail: 'Site manager, Super admin', image: IMG + 'species/sarus-crane.webp' }]} more={20} moreLabel="more sites" onAdd={() => setAnnLog('add sites')} addLabel="Add sites and roles" onRemove={(m) => setAnnLog('remove ' + m.name)} />
            </Audience>
              <PickGroup open title="Choose sites" selected={Object.values(sites).filter(Boolean).length} total={4} onSelectAll={(all) => setSites(Object.fromEntries(Object.keys(sites).map((k) => [k, all])))}>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>{Object.keys(sites).map((k) => <li key={k} className="check-row"><label className="check"><input type="checkbox" checked={sites[k]} onChange={(e) => setSites({ ...sites, [k]: e.target.checked })} aria-label={k} /></label><span className="check-row__text"><b>{k}</b></span><span /></li>)}</ul>
              </PickGroup></div>
            <div data-ann="ack" style={{ maxWidth: 360 }}><div className="dialog"><Acknowledgement titleAs="h4" title="Animal health alert in enclosure B-12" text="A tiger in enclosure B-12 is having trouble breathing. Keep the service path closed and do not enter the night house until the vet team says so." postedBy={<><b>Asha Rao</b> · 4 Dec, 09:30</>} onAcknowledge={() => setAnnLog('acknowledged')} /></div></div>
            <div data-ann="summary" style={{ maxWidth: 390 }}><AudienceSummary href="#announcements" counts={[{ label: 'Sites', value: 4 }, { label: 'Roles', value: 4 }, { label: 'Users', value: 256 }]} /></div>
            <div data-ann="contain" style={{ maxWidth: 390 }}><Carousel label="Photos, whole" contain><img src={IMG + 'species/sarus-crane.webp'} alt="Sarus crane, portrait" /><img src={IMG + 'banners/elephant.webp'} alt="Elephant herd, landscape" /><img src={IMG + 'species/hill-myna.webp'} alt="Hill myna" /></Carousel></div>
            <div data-ann="carousel" style={{ maxWidth: 390 }}><Carousel label="Photos"><img src={IMG + 'species/indian-leopard.webp'} alt="Leopard on a rock" /><img src={IMG + 'species/sloth-bear.webp'} alt="Sloth bear" /><img src={IMG + 'species/gaur.webp'} alt="Gaur herd" /></Carousel></div>
          </div>
        </section>

        <section id="audits"><h2>Audits</h2><p className="pg-lead">Count check, breakdown, attestation and the two-sided swipe. Last action: <span data-testid="au">{auLog}</span></p>
          <div className="pg-panel">
            <div data-au="count" style={{ maxWidth: 390 }}><CountCheck onMatch={() => setAuLog('match')} onMismatch={() => setAuLog('mismatch')} onSkip={() => setAuLog('skip')}
              lines={[{ name: 'Rose-ringed parakeet', scientific: 'Psittacula krameri', image: IMG + 'species/rose-ringed-parakeet.webp', count: 32, split: [{ label: 'Male', value: 12 }, { label: 'Female', value: 14 }, { label: 'Unknown', value: 4 }, { label: 'Tagged', value: 30 }] },
                { name: 'Hill myna', scientific: 'Gracula religiosa', image: IMG + 'species/hill-myna.webp', count: 64, split: [{ label: 'Male', value: 30 }, { label: 'Female', value: 28 }, { label: 'Unknown', value: 6 }, { label: 'Tagged', value: 60 }] }]}
              totals={[{ label: 'In transit', value: 4 }, { label: 'In hospital', value: 4 }, { label: 'Total animals', value: 104 }]} /></div>
            <div data-au="breakdown" style={{ maxWidth: 390 }}><Breakdown aria-label="Enclosure audit status" rows={[{ state: 'unverified', label: 'Unverified', share: 24, count: 3237, href: '#audits' }, { state: 'approved', label: 'Verified', share: 64, count: 7343, href: '#audits' }, { state: 'discrepancy', label: 'Discrepancy', share: 12, count: 2141, href: '#audits' }]} /></div>
            <div data-au="attest" style={{ maxWidth: 420 }}><div className="dialog"><div className="dialog__body" style={{ paddingTop: 8 }}><Attestation titleAs="h4" outcome="mismatch" note={auNote} onNoteChange={setAuNote}
              statement={<>I, <b>Asha Rao</b>, certify that I personally inspected enclosure <b>A-104</b> and counted <b>100 animals</b>, which does <b>not</b> match the official record of 104.</>}
              facts={[{ label: 'Inspected by', value: 'Asha Rao' }, { label: 'Date', value: '4 Dec 2026' }, { label: 'Enclosure', value: 'A-104' }, { label: 'Section', value: 'Lion den' }, { label: 'Site', value: 'North camp' }]} /></div></div></div>
            <div data-au="swipe" style={{ maxWidth: 390 }}><SwipeRow startActions={[{ label: 'Match', icon: 'check', kind: 'match', onClick: () => setAuLog('swipe match') }]} actions={[{ label: 'Mismatch', icon: 'alert', kind: 'mismatch', onClick: () => setAuLog('swipe mismatch') }]}>
              <ContainerRow name="MK000" volume="2 species, 20 animals" end={<IconButton icon="more-v" label="More for MK000: match or mismatch" variant="ghost" size="sm" />} /></SwipeRow></div>
          </div>
        </section>

        <section id="treatments"><h2>Treatments</h2><p className="pg-lead">Treatment card, dose calculator, rate field, dose rate, date from now and stock.</p>
          <div className="pg-panel">
            <div data-tr="due" style={{ maxWidth: 390 }}><TreatmentCard state="due" animal={{ id: 'AID 1182/24', species: 'Leopard', detail: 'Big cat enclosure 2 · 1 y 3 m', image: IMG + 'species/indian-leopard.webp' }} caseId="VAC-09642" when="Due 22 Dec 2026" weight="20 kg" dose="200 ml" selected={picked1} onSelect={setPicked1} onAddWeight={() => undefined} /></div>
            <div data-tr="upcoming" style={{ maxWidth: 390 }}><TreatmentCard state="upcoming" animal={{ id: 'AID 1190/24', species: 'Leopard', detail: 'Big cat enclosure 2 · 2 y', image: IMG + 'species/indian-leopard.webp' }} caseId="MED-00023" when="Follow-up on 18 Dec 2026" weight="20 kg" dose="—" selected={false} onSelect={() => undefined}
              actions={<><Button variant="text" size="sm" icon="x">Cancel follow-up</Button><Button variant="outline" size="sm" icon="calendar">Reschedule</Button></>} /></div>
            <div data-tr="given" style={{ maxWidth: 390 }}><TreatmentCard state="given" animal={{ id: 'AID 1189/22', species: 'Chital', detail: 'Deer paddock · 2 y', image: IMG + 'species/chital.webp' }} caseId="VAC-09642" when="Given on 4 Dec 2026" weight="20 kg" dose="200 ml"
              record={<dl className="kv"><dt>Dose given</dt><dd>200 ml for 20 kg</dd></dl>} /></div>
            <div data-tr="calc" style={{ maxWidth: 390 }}><DoseCalc animal={{ id: 'AID 1182/24', species: 'Leopard', image: IMG + 'species/indian-leopard.webp' }} weight={w1} onWeightChange={setW1} medicines={[{ name: 'Ivermectin', rate: 10 }, { name: 'Praziquantel', rate: 20 }]} /></div>
            <div data-tr="rate" style={{ maxWidth: 390 }}><RateField amount={rate} onAmountChange={setRate} unit="ml" per="kg" /><p><DoseRate rate="20 ml / kg" previous="10 ml / kg" /></p></div>
            <div data-tr="fromnow" style={{ maxWidth: 390 }}><FromNowField base={new Date('2026-12-04T00:00:00')} value={fnN} unit={fnU} onChange={(n, u) => { setFnN(n); setFnU(u); }} /></div>
            <div data-tr="stock"><Stock items={[{ store: 'Local', count: 20 }, { store: 'Central', count: 0 }, { store: 'Others', count: 5650 }]} /></div>
          </div>
        </section>

        <section id="hospital"><h2>Hospital</h2><p className="pg-lead">Patient card, condition, visit type, stay and the list group.</p>
          <div className="pg-panel">
            <div data-ho="incoming" style={{ maxWidth: 810 }}><PatientCard animal={{ tag: '123456', aid: '87546/24', species: 'Leopard', site: 'North camp', image: IMG + 'species/indian-leopard.webp' }}
              facts={<span className="patient__line"><VisitType kind="checkup" /><span>MED-12345</span></span>}
              actions={<><Button variant="outline" size="sm">Reject</Button><Button variant="primary" size="sm">Admit</Button></>}
              reason={<><span><b>Reason:</b> acute eye pain and swelling; needs admission to prevent the vision getting worse.</span><span><b>Asked by:</b> Asha Rao · 4 Dec 2026, 09:20</span></>} /></div>
            <div data-ho="under" style={{ maxWidth: 810 }}><PatientCard animal={{ tag: '123457', aid: '87547/24', species: 'Leopard', site: 'North camp', image: IMG + 'species/indian-leopard.webp' }}
              facts={<><span className="patient__line"><Condition kind="recovering" /><span>MED-12346</span></span><Stay days={9} since="20 May 2026" /></>} /></div>
            <div data-ho="group" style={{ maxWidth: 810 }}><ListGroup open title="Leopard" subtitle="Panthera pardus" image={IMG + 'species/indian-leopard.webp'} count={3}>
              <PatientCard animal={{ tag: '123456', aid: '87546/24', species: 'Leopard', site: 'North camp', image: IMG + 'species/indian-leopard.webp' }} facts={<span className="patient__line"><VisitType kind="emergency" /><span>MED-12350</span></span>} />
            </ListGroup></div>
          </div>
        </section>

        <section id="patient-record"><h2>Patient record</h2><p className="pg-lead">Record sections, vitals tiles, severity and findings, medication courses and the precaution card.</p>
          <div className="pg-panel">
            <div data-rec="vitals" style={{ maxWidth: 520 }}><RecordSection title="Monitoring" meta="8 parameters monitored" href="#"><ScrollRow label="Vital signs">
              <li><VitalTile label="Weight" value="215.2" unit="kg" when="Today" readings={[214, 214.5, 214.2, 214.8, 215, 214.9, 215.1, 215.2]} href="#" /></li>
              <li><VitalTile label="Temperature" value="38" unit="°C" when="1 h ago" readings={[38.6, 38.9, 38.4, 38.2, 38.3, 38.0]} trend="line" href="#" /></li>
              <li><VitalTile label="Heart rate" value="72" unit="bpm" when="1 h ago" readings={[80, 78, 76, 74, 75, 72]} trend="line" href="#" /></li>
              <li><VitalTile label="Food intake" value="6.5" unit="kg" when="Yesterday" readings={[3, 4, 4.5, 5, 6, 6.5]} href="#" /></li>
            </ScrollRow></RecordSection></div>
            <div data-rec="findings" style={{ maxWidth: 520 }}><div className="pg-row"><Severity level="mild" /><Severity level="moderate" /><Severity level="severe" /></div>
              <Finding name="Reduced appetite" course={<>Day 2 · <em>new</em></>} severity="severe" />
              <Finding name="Closed fracture, right radius" course="Since 14 Jun 2026" word="Prognosis guarded" /></div>
            <div data-rec="course" style={{ maxWidth: 520 }}><MedicationCourse medicine="Ibuprofen" frequency="3 times a day · 3 doses" doses={[{ time: '07:00', amount: '500 mg' }, { time: '15:00', amount: '500 mg' }, { time: '23:00', amount: '500 mg' }]} day={3} days={7} from="18 Jun" to="24 Jun" href="#" /></div>
            <div data-rec="followup" style={{ maxWidth: 520 }}><MedicationCourse medicine="Meloxicam 1.5 mg/ml" frequency="Every 3 days" controlled doses={[{ time: '10:00', amount: '1 ml' }, { time: '13:00', amount: '1 ml' }, { time: '20:00', amount: '1 ml' }, { time: '22:00', amount: '1 ml' }]} from="5 Feb" to="11 Feb" route="Oral" note="Give it with water" href="#" /></div>
            <div data-rec="precaution" style={{ maxWidth: 520 }}><ScrollRow label="Precautions"><li><PrecautionCard medicine="Dolo 650 mg" generic="Paracetamol" by="MED-11876/24 · stopped 21 Mar 2024" /></li></ScrollRow></div>
          </div>
        </section>

        <section id="hospital-detail"><h2>Hospital detail</h2><p className="pg-lead">Section tabs, monitoring card, time grid and note editor.</p>
          <div className="pg-panel">
            <div data-hd="tabs" style={{ maxWidth: 810 }}><SectionTabs active="Clinical assessment" sections={['Overview', 'Clinical assessment', 'Symptoms', 'Clinical notes', 'Monitoring', 'Treatments', 'Prescriptions', 'Lab', 'Surgery']} /></div>
            <div data-hd="monitor" style={{ maxWidth: 320 }}><MonitorCard name="Temperature" every="2 h" next="16:00" value="38.4" unit="°C" when="1 h ago" normal="37.5–39.2" readings={[38.9, 39.4, 38.8, 38.6, 38.2, 38.4]} range={[37.5, 39.2]} scale={[37.5, 39.6]} days={['12 Jun', '15 Jun', '18 Jun']} href="#" /></div>
            <div data-hd="overdue" style={{ maxWidth: 320 }}><MonitorCard name="Heart rate" every="4 h" next="14:00" overdue value="72" unit="bpm" when="5 h ago" normal="60–90" readings={[96, 88, 84, 78, 74, 72]} range={[60, 90]} scale={[55, 100]} days={['12 Jun', '15 Jun', '18 Jun']} href="#" /></div>
            <div data-hd="grid" style={{ maxWidth: 810 }}><TimeGrid label="Doses today" rowHeading="Medicine" times={['07:00', '11:00', '15:00', '19:00', '23:00']} rows={[
              { name: 'Ibuprofen', sub: '500 mg', cells: ['given', 'given', 'due', null, <span className="t-muted" aria-label="Not scheduled">—</span>] },
              { name: 'Amoxicillin', sub: '250 mg', cells: ['given', 'missed', 'due', <span className="t-muted" aria-label="Not scheduled">—</span>, null] },
              { name: 'Meloxicam', sub: '1 ml', cells: ['skipped', null, 'due', null, null] }]} /></div>
            <div data-hd="note" style={{ maxWidth: 560 }}><NoteEditor initial="<p>Responded well to today’s fluid therapy.</p>" /></div>
          </div>
        </section>

        <section id="species"><h2>Species</h2><p className="pg-lead">Taxonomy ladder and path, IUCN status, add-and-select list and hybrid parents.</p>
          <div className="pg-panel">
            <div data-sp="ladder" style={{ maxWidth: 390 }}><TaxonLadder levels={[{ rank: 'Class', common: 'Mammals', latin: 'Mammalia' }, { rank: 'Order', common: 'Carnivores', latin: 'Carnivora' }, { rank: 'Family', common: 'Cats', latin: 'Felidae' }, { rank: 'Genus', common: 'Big cats', latin: 'Panthera' }, { rank: 'Species', common: 'Leopard', latin: 'Panthera pardus' }]} /></div>
            <div data-sp="path"><TaxonPath names={['Mammalia', 'Carnivora', 'Felidae', 'Panthera']} /></div>
            <div data-sp="iucn" className="pg-row"><IucnStatus code="en" /><IucnStatus code="ex" /></div>
            <div data-sp="picker" style={{ maxWidth: 390 }}><IucnPicker value="lc" onChange={() => undefined} /></div>
            <div data-sp="morphs" style={{ maxWidth: 390 }}><AddSelect title="23 morphs" addLabel="Add a morph" items={['Albino', 'Melanistic', 'Leucistic', ...Array.from({ length: 20 }, (_, i) => `Morph ${i + 4}`)].map((name) => ({ name }))} /></div>
            <div data-sp="hybrid" style={{ maxWidth: 390 }}><ParentPair parents={[1, 2, 3].map((i) => <div key={i} className="field"><label className="field__label" htmlFor={`pg-hy-${i}`}>Parent {i}</label><input className="input" id={`pg-hy-${i}`} placeholder="Choose a species" /></div>)} /></div>
          </div>
        </section>

        <section id="eggs"><h2>Eggs</h2><p className="pg-lead">Egg card, condition and stage, count grid, parentage shares, parent slot and line chart.</p>
          <div className="pg-panel">
            <div data-eg="card" style={{ maxWidth: 520 }}><EggCard id="EGG-2024-0123" species="Rainbow lorikeet" image={IMG + 'species/rose-ringed-parakeet.webp'} condition="intact" warmth="Warm" facts={['Laid 5 May 2024 · clutch 3A', 'Mother MAC226194 · Father MAC226195']} href="#" /></div>
            <div data-eg="hatched" style={{ maxWidth: 520 }}><EggCard id="EGG-2024-0101" species="Hill myna" image={IMG + 'species/hill-myna.webp'} condition="intact" warmth="Warm" facts={['Hatched 2 Jun 2024']} stage="hatched" animalIds={['AID 2201/24', 'AID 2202/24']} /></div>
            <div data-eg="states" className="pg-row"><EggCondition kind="cracked" /><EggStage kind="discarded" /></div>
            <div data-eg="grid" style={{ maxWidth: 390 }}><CountGrid rows={['Intact', 'Cracked', 'Thin shelled']} columns={['Warm', 'Cold']} values={eggCounts} onChange={(r, c, v) => setEggCounts({ ...eggCounts, [r]: { ...eggCounts[r], [c]: v } })} /></div>
            <div data-eg="share" style={{ maxWidth: 390 }}><ShareSplit who="mother" parents={[{ id: 'BI23000123', detail: 'Nanday conure · Aviary 2', sex: 'F' }, { id: 'BI23000124', detail: 'Nanday conure · Aviary 2', sex: 'F' }, { id: 'BI23000131', detail: 'Nanday conure · Aviary 4', sex: 'F' }]} /></div>
            <div data-eg="slot" style={{ maxWidth: 390 }}><ParentSlot role="Mother" probable={5} animal={{ id: 'BI23000123', species: 'Nanday conure', image: IMG + 'species/rose-ringed-parakeet.webp' }} /></div>
            <div data-eg="chart" className="card" style={{ maxWidth: 520 }}><LineChart label="Egg weight, actual against ideal" actual={[18, 17.6, 17.1, 16.5, 16.2, 15.6]} ideal={[18, 17.5, 17, 16.5, 16, 15.5]} band={0.4} scale={[14.5, 18.5]} ticks={['Day 1', 'Day 4', 'Day 7', 'Day 10', 'Day 13', 'Day 16']} legend={['Actual weight', 'Ideal weight']} /></div>
          </div>
        </section>

        <section id="pedigree"><h2>Pedigree</h2><p className="pg-lead">Family tree with highlight, generations and zoom; nodes, pairs, litters, references and kinship.</p>
          <div className="pg-panel">
            <div data-pd="node" style={{ maxWidth: 320 }}><PedigreeNode name="Raja" aid="NZP-T-001" sex="M" origin="Captive" date="DOB 2 Mar 2004" image={IMG + 'species/asiatic-lion.webp'} parentage="confirmed" relation="Sire" onMenu={() => undefined} /></div>
            <div data-pd="placeholder" style={{ maxWidth: 320 }}><PedigreePlaceholder role="Sire" note="Unresolved · 3 candidates" /></div>
            <div data-pd="kin"><Kinship figures={[{ label: 'Inbreeding (F)', value: '6.25%', note: 'Pedigree known 72% · 4 generations' }, { label: 'Mean kinship', value: '12.1%', note: 'Over-represented in this population' }, { label: 'Pairing with Sundari', value: 'F 6.25%', note: <span className="status status--icon status--caution"><Icon name="alert" />Inbred: half cousins</span> }]} /></div>
            <div data-pd="tree"><Pedigree label="Family tree of Prabhas" highlights={[{ key: 'parents', label: 'Parents' }, { key: 'litter-1', label: 'Litter' }]}
              top={<><div className="ped-gen"><PedigreePair a={<PedigreeNode name="Raja" aid="NZP-T-001" sex="M" origin="Captive" date="DOB 2 Mar 2004" image={IMG + 'species/asiatic-lion.webp'} parentage="confirmed" relation="Sire" keys="parents" />} b={<PedigreeNode name="Rani" aid="NZP-T-002" sex="F" origin="Rescue" date="DOB 9 Aug 2005" image={IMG + 'species/indian-leopard.webp'} parentage="probable" relation="Dam" keys="parents" />} /><PedigreeStem /><PedigreePill label="Prabhas’s parents" /></div>
                <div className="ped-gen"><PedigreeStem /><PedigreeNode name="Prabhas" aid="NZP-T-003" sex="M" origin="Captive" date="DOB 24 Sep 2011" image={IMG + 'species/asiatic-lion.webp'} kind="focus" keys="parents litter-1" /><PedigreeStem /></div></>}
              generations={[<Litter key="1" date="24 Feb 2020" keys="litter-1"><PedigreeNode name="Santosh" aid="NZP-T-010" sex="M" origin="Zoo born" date="DOB 24 Feb 2020" image={IMG + 'species/asiatic-lion.webp'} parentage="confirmed" keys="litter-1" /><PedigreeNode name="Surya" aid="NZP-T-011" sex="M" origin="Zoo born" date="DOB 24 Feb 2020" image={IMG + 'species/asiatic-lion.webp'} parentage="confirmed" keys="litter-1" /></Litter>,
                <div key="2" className="ped-row"><PedigreeRef name="Sundari" relation="Santosh’s cousin ↑" image={IMG + 'species/indian-leopard.webp'} /><PedigreePill label="with Sundari · Inbred F 6.25%" inbred /></div>]} /></div>
          </div>
        </section>

        <section id="workflow"><h2>Workflow parts</h2><p className="pg-lead">Stage tracker, change diff, request lines, location picker, day divider, rating and slider.</p>
          <div className="pg-panel">
            <div data-wf="route" style={{ maxWidth: 720 }}><RouteSteps label="Bill route" steps={[{ name: 'Uploaded', state: 'done', note: 'Asha Rao · 2 Dec' }, { name: 'Head review', state: 'done', note: 'Kiran Iyer · 3 Dec' }, { name: 'Finance check', state: 'current', note: 'Waiting 2 days' }, { name: 'CEO approval' }, { name: 'Paid' }]} /></div>
            <div data-wf="diff" style={{ maxWidth: 560 }}><ChangeDiff rows={[{ what: 'Chicken, boneless', sub: 'Morning feed · 08:00', was: '2.0 kg', now: '2.5 kg' }, { what: 'Beef liver', sub: 'Evening feed · 17:00', was: '500 g', now: '300 g' }, { what: 'Calcium supplement', sub: 'Morning feed', now: '10 g', kind: 'added' }, { what: 'Goat meat on bone', sub: 'Sundays', was: '3 kg', kind: 'stopped' }]} /></div>
            <div data-wf="order" style={{ maxWidth: 560 }}><OrderLines><OrderLine icon="scan" name="CT scan" details="Thorax and abdomen" who="Dr Kiran Iyer" time="Today, 14:00" logistics="Transfer required" /><OrderLine icon="scan" name="X-ray" details="Right foreleg, two views" who="Dr Kiran Iyer" time="Today, 15:30" logistics="No transfer" /><OrderLine icon="clipboard" name="Complete blood count" details="Blood, 2 ml EDTA" who="Dr Meera K" time="Tomorrow, 08:00" logistics="No transfer" /></OrderLines></div>
            <div data-wf="loc" style={{ maxWidth: 420 }}><LocationPicker chosen={[{ rank: 'Site', name: 'North camp' }, { rank: 'Section', name: 'Reptile house' }]} hint="Pick an enclosure, or stop here." options={[{ name: 'Enclosure R-01', meta: '4 animals · 2 devices' }, { name: 'Enclosure R-02', meta: '6 animals · 1 device' }, { name: 'Quarantine R-Q', meta: 'Empty' }]} /></div>
            <div data-wf="rating" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}><Rating name="pg-rate" label="Session" value={4} /><RatingShow label="Session" value={4} /><RatingShow label="Motivation" /></div>
            <div data-wf="slider" style={{ maxWidth: 390 }}><Slider label="Safe range" unit="°C" min={15} max={40} value={[24, 30]} /></div>
            <div data-wf="day"><DayDivider>Today, 5 Dec</DayDivider></div>
          </div>
        </section>

        <section id="incidents"><h2>Incidents</h2><p className="pg-lead">Severity, type, involved, statements, actions and the photo viewer.</p>
          <div className="pg-panel">
            <div data-in="sev" style={{ maxWidth: 520 }}><SeverityPick name="pg-sev" value="high" /></div>
            <div data-in="type" style={{ maxWidth: 520 }}><TypePick value="Fire / short circuit" groups={[{ name: 'People', icon: 'user', types: ['Injury', 'Near miss', 'Rule not followed'] }, { name: 'Animal', icon: 'paw', types: ['Bite or scratch', 'Escape', 'Injury'] }, { name: 'Fire and hazards', icon: 'alert', types: ['Fire / short circuit', 'Chemical spill'] }, { name: 'Site and equipment', icon: 'grid', types: ['Damage', 'Power failure'] }]} /></div>
            <div data-in="involved" style={{ maxWidth: 420 }}><Involved items={[{ name: 'Anita Desai', role: 'Facility manager · reported it', initials: 'AD', onStatement: () => undefined }, { name: 'Raja · NZP-T-001', role: 'Lion · not hurt', image: IMG + 'species/asiatic-lion.webp' }, { name: 'Kiran Varma', role: 'Keeper · witness', initials: 'KV', onStatement: () => undefined }]} /></div>
            <div data-in="statement"><Statement text="I saw sparks at the junction box near the water trough and switched off the main board straight away. The animals were moved to the back paddock." who="Kiran Varma" role="keeper" when="4 Nov, 16:40" takenBy="Anita Desai" /></div>
            <div data-in="capa" style={{ maxWidth: 420 }}><CapaItem kind="Corrective action" what="Replace the junction box and seal the trough cable." owner={{ initials: 'AD', name: 'Anita Desai' }} due="8 Nov" state="overdue" stateText="Overdue by 6 days" /></div>
            <div data-in="photo" style={{ maxWidth: 520 }}><Lightbox index={0} photos={[{ src: IMG + 'species/indian-leopard.webp', alt: 'Junction box near the water trough, scorched', caption: 'Junction box, Shelter A' }, { src: IMG + 'species/asiatic-lion.webp', alt: 'Trough', caption: 'Trough' }, { src: IMG + 'species/gaur.webp', alt: 'Shelter', caption: 'Shelter' }]} /></div>
            <div className="pg-row"><IncidentSeverityBadge level="critical" /></div>
          </div>
        </section>

        <section id="diet"><h2>Diet</h2><p className="pg-lead">Feeding band, ration table, nutrition and scope ladder.</p>
          <div className="pg-panel">
            <div data-dt="band" style={{ maxWidth: 820 }}><FeedBand time="07:00 – 10:00" items={[{ item: 'Carrot', prep: 'Washed · cubes 2 cm', days: 'Every day', amount: 300 }, { item: 'Beans', prep: 'Fresh · whole', days: 'Every day', amount: 150 }, { item: 'Spinach', prep: 'Washed · shredded', days: 'Mon, Wed, Fri', amount: 100 }]} /></div>
            <div data-dt="ration" style={{ maxWidth: 720 }}><RationTable label="Daily amounts by weight" bandHeading="Daily amount by weight" bands={['Under 7 kg', '7–9 kg', 'Over 9 kg']} times={[{ time: '07:00 – 10:00', rows: [{ item: 'Carrot', prep: 'Washed · cubes 2 cm', note: 'Leave the green tops on.', days: 'Daily', amounts: ['240 g', '300 g', '360 g'] }, { item: 'Beans', prep: 'Fresh · whole', days: 'Daily', amounts: ['120 g', '150 g', '180 g'] }] }, { time: '16:00 – 18:00', rows: [{ item: 'Maize', prep: 'Raw · whole', days: 'Daily', amounts: ['80 g', '100 g', '120 g'] }] }]} /></div>
            <div data-dt="nutrition" style={{ maxWidth: 720 }}><Nutrition energy="1,240 kcal" asFed="1.9 kg" groups={[{ title: 'Macronutrients', rows: [['Protein', '14.2%'], ['Fat', '3.1%'], ['Fibre', '9.8%'], ['Water', '81%']] }, { title: 'Minerals', rows: [['Calcium', '0.62%'], ['Phosphorus', '0.41%'], ['Ca : P', '1.5 : 1'], ['Sodium', '0.08%']] }, { title: 'Vitamins', rows: [['Vitamin A', '9,800 IU'], ['Vitamin D3', '1,100 IU'], ['Vitamin E', '86 mg']] }]} /></div>
            <div data-dt="scope" style={{ maxWidth: 520 }}><ScopeLadder selected={3} levels={[{ rank: 'Species', name: 'Coypu', diet: 'Year-round coypu diet', count: '24 animals' }, { rank: 'Site', name: 'North camp', diet: 'Uses the species diet', count: '18' }, { rank: 'Section', name: 'Wetland zone', diet: 'Uses the species diet', count: '12' }, { rank: 'Enclosure', name: 'Pond 6', diet: 'Short-term coypu diet', count: '5' }, { rank: 'Animal', name: 'NZP-C-014', diet: 'By weight · 8.2 kg', count: '1' }]} /></div>
          </div>
        </section>

        <section id="procurement"><h2>Procurement</h2><p className="pg-lead">Money, bill lines, what we pay, match, ageing, vendors and quotes.</p>
          <div className="pg-panel">
            <div data-pr="money" className="pg-row"><Money value={127822} sub="GST ₹19,966" /><Money value={-53943} /></div>
            <div data-pr="lines" style={{ maxWidth: 720 }}><BillLines lines={[{ item: 'Lucerne hay', category: 'Fodder · bale', quantity: 20, unit: 'bales', rate: 520, gst: 5 }, { item: 'Wheat bran', category: 'Feed · 50 kg bag', quantity: 12, unit: 'bags', rate: 1450, gst: 5 }, { item: 'Mineral lick', category: 'Supplement', quantity: 6, unit: 'blocks', rate: 380, gst: 12 }]} /></div>
            <div data-pr="pay" className="card" style={{ maxWidth: 520 }}><AmountStack rows={[{ name: 'Bill OT-5530', note: 'incl. GST ₹19,966', value: 130891 }, { name: 'Debit note DBN-0102', note: 'Rejected goods on GRN-26-0102', value: -2415 }, { name: 'Late fee', note: 'GRN-26-0102 · 1 day late · 0.5%', value: -654 }]} /></div>
            <div data-pr="match" className="pg-row"><Match ok /><Match ok={false} difference="+₹606 against receipts" /></div>
            <div data-pr="ageing" style={{ maxWidth: 320 }}><Ageing day={86} term={45} /></div>
            <div data-pr="vendor" style={{ maxWidth: 420 }}><VendorPick selected="Om Traders" vendors={[{ initials: 'OT', name: 'Om Traders', msme: true, detail: 'GSTIN 29AABCO1234F1Z5 · 2 open contracts' }, { initials: 'NA', name: 'Nutrifeed Agro', detail: 'GSTIN 29AACCN5678K1Z2 · 1 open contract' }, { initials: 'HH', name: 'Hygiene Hub', msme: true, detail: 'GSTR-2B not filed this month' }]} /></div>
            <div data-pr="quotes" style={{ maxWidth: 640 }}><QuoteGrid picks={[0, 1]} rows={[{ item: 'Lucerne hay', quantity: '20 bales', quotes: [{ vendor: 'Om Traders', price: 520 }, { vendor: 'Nutrifeed Agro', price: 545 }, { vendor: 'Green Fields', price: 560 }] }, { item: 'Wheat bran', quantity: '12 bags', quotes: [{ vendor: 'Hygiene Hub', price: 1390, warning: 'GSTR-2B not filed' }, { vendor: 'Nutrifeed Agro', price: 1450 }, { vendor: 'Om Traders', price: 1480 }] }]} /></div>
          </div>
        </section>

        <section id="lab-dashboard"><h2>Lab dashboard</h2><p className="pg-lead">Age buckets, progress chips, waiting time, result grid and report rows.</p>
          <div className="pg-panel">
            <div data-lb="age" className="card" style={{ maxWidth: 480 }}><AgeBuckets label="Pending requests by waiting time" buckets={[{ range: '0–2 days', count: 42 }, { range: '3–5 days', count: 18 }, { range: '6–8 days', count: 9, level: 'ageing' }, { range: 'Over 8 days', count: 6, level: 'old' }]} /></div>
            <div data-lb="chips" className="pg-row"><ProgressChip done={11} total={21} what="Samples" /><Wait days={29} /><Wait days={6} /></div>
            <div data-lb="grid" style={{ maxWidth: 960 }}><ResultGrid rows={[{ test: 'Haemoglobin', sample: 'Blood · EDTA', value: '13.2', units: ['g/dL'], range: '12.0–16.0', flag: 'normal', method: 'Analyser · auto', auth: 'L2 done' }, { test: 'White cells', sample: 'Blood · EDTA', value: '14.8', units: ['×10⁹/L'], range: '5.5–12.5', flag: 'high', method: 'Analyser · auto', auth: 'L1 done' }, { test: 'Platelets', sample: 'Blood · EDTA', value: '98', units: ['×10⁹/L'], range: '150–450', flag: 'low', method: 'Analyser · auto', auth: 'Waiting' }, { test: 'Creatinine', sample: 'Serum', value: '', units: ['mg/dL', 'µmol/L'], range: '0.8–1.8', method: 'Analyser · auto', auth: 'Not entered' }]} /></div>
            <div data-lb="report" style={{ maxWidth: 560 }}><ReportRow name="CBC · Leopard NZP-L-004" kind="Final" detail="LR-26-0412 · blood · Dr Meera K · today, 11:20" /></div>
          </div>
        </section>

        <section id="questionnaire"><h2>Questionnaires</h2><p className="pg-lead">Question, answer rules, compliance score, schedule row and permissions.</p>
          <div className="pg-panel">
            <div data-gr="q" style={{ maxWidth: 420 }}><Question n={2} prompt="Double-door entry closes behind each door" answers={[{ label: 'Yes', outcome: 'ok' }, { label: 'No', outcome: 'fix' }]} value="Yes" /></div>
            <div data-gr="rules" style={{ maxWidth: 480 }}><AnswerRules rules={[{ answer: 'Yes', outcome: 'ok', hint: 'Nothing more happens.' }, { answer: 'No', outcome: 'fix', hint: 'A fix task is raised for the department chosen.' }, { answer: 'Not applicable', hint: 'Left out of the score.' }]} /></div>
            <div data-gr="score"><ComplianceScore points={15} of={20} lost={5} fixes="1 fix task" who="Anita Rao · 4 Dec, 16:25" /></div>
            <div data-gr="sched" style={{ maxWidth: 480 }}><ScheduleRow time="07:00" repeat="Every day" name="Bird aviary inspection" detail="Parakeet aviary 3 · Anita Rao" href="#" /></div>
            <div data-gr="perm" style={{ maxWidth: 560 }}><PermMatrix rows={[{ department: 'Keepers', view: true, do: true, build: false }, { department: 'Maintenance', view: true, do: true, build: false }, { department: 'Vets', view: true, do: true, build: true }, { department: 'Security', view: true, do: false, build: false }]} /></div>
          </div>
        </section>

        <section id="iot"><h2>IoT devices</h2><p className="pg-lead">Device card, offline sensor, threshold assessment and split bar.</p>
          <div className="pg-panel">
            <div data-io="device" style={{ maxWidth: 560 }}><DeviceCard name="Water Monitor 05" kind="Water quality" id="TB-4468" sensors={3} seen="last seen 3 days ago" online={false} offlineFor="3 days" battery={14} signal={0} /></div>
            <div data-io="sensor" style={{ maxWidth: 360 }}><MonitorCard name="pH" every="15 min" next="10:15" value="8.9" when="3 days ago" offline="No readings in 3 days · last 8.9" readings={[8, 8.2, 8.6, 8.9]} range={[6.5, 8.5]} scale={[6, 9.5]} days={['12 Jun', '15 Jun', '18 Jun']} uses="Used by 2 assessments" href="#" /></div>
            <div data-io="assess" style={{ maxWidth: 420 }}><ThresholdAssessment name="Dissolved oxygen" place="Reptile house R-01" safe="5–9 mg/L" value="4.1" unit="mg/L" state="low" sentence="Below range for the last 2.5 hours; 4 times in 24 hours." device="AQ Monitor 07" /></div>
            <div data-io="split" style={{ maxWidth: 420 }}><SplitBar label="North camp" online={11} offline={2} /></div>
          </div>
        </section>

        <section id="radiology"><h2>Radiology</h2><p className="pg-lead">The structured report.</p>
          <div className="pg-panel">
            <div data-rd="report" className="card" style={{ maxWidth: 560 }}><RadiologyReport template="CT abdomen, felid" findings={[{ region: 'Liver', text: 'Normal size and attenuation; no focal lesion.' }, { region: 'Spleen', text: 'Mildly enlarged, 11.8 cm, homogeneous.' }, { region: 'Kidneys', text: 'Both normal in size; no stones or hydronephrosis.' }, { region: 'Bones', text: 'Healing fracture of the right radius with callus.' }]} comparison="CT of 12 May 2026: spleen was 10.2 cm." limitations="Mild motion at the diaphragm." impression={['Mild splenomegaly, likely reactive.', 'Healing right radial fracture, alignment kept.']} recommendations={['Repeat ultrasound of the spleen in 4 weeks.', 'Keep the cast for 2 more weeks.']} /></div>
          </div>
        </section>

        <section id="animal-logs"><h2>Animal logs</h2><p className="pg-lead">Session cards, the reading summary and the reading log.</p>
          <div className="pg-panel">
            <div data-lg="sessions" style={{ display: 'grid', gap: 'var(--space-2)', maxWidth: 480 }}>
              <SessionCard id="TRN-0412" title="Target training" goal="Touch the target pole and hold for 5 seconds" animal="Prabhas · leopard" image={IMG + 'species/indian-leopard.webp'} session={4} motivation={5} who="Asha Rao" when="Today, 09:30" />
              <SessionCard id="TRN-0409" title="Crate training" goal="Walk into the crate and wait for the door" animal="Asha · leopard" image={IMG + 'species/indian-leopard.webp'} who="Kiran Iyer" when="Yesterday, 16:10" />
            </div>
            <div data-lg="summary" style={{ maxWidth: 480 }}><ReadingSummary name="Weight" latest="215.2" unit="kg" change="↑ 0.4 kg since last" last="Last weighed today" previous="214.8" average="214.6" lowest="213.9" highest="215.2" /></div>
            <div data-lg="log" style={{ maxWidth: 420 }}><ReadingLog label="Weight readings" readings={[{ day: '5', month: 'Dec', value: '215.2 kg', by: 'Asha Rao · 09:30', note: 'Weighed before the morning feed.' }, { day: '3', month: 'Dec', value: '214.8 kg', by: 'Kiran Iyer · 08:50' }, { day: '1', month: 'Dec', value: '214.1 kg', by: 'Asha Rao · 09:10', note: 'Ate less the evening before.' }]} /></div>
          </div>
        </section>

        <section id="passes"><h2>Passes and exchanges</h2><p className="pg-lead">Scan result, access pass, coverage and field rows.</p>
          <div className="pg-panel">
            <div data-ps="scan" style={{ maxWidth: 420 }}><ScanResult outcome="ok" word="Valid pass" id="VP-26-0412" name="Ravi Menon" org="Visitor · Green Valley School" facts={[['Valid', 'Today, 09:00–18:00'], ['Host', 'Dr Asha Rao'], ['Gate', 'North gate']]} carry={['Camera', 'Laptop']} action="Allow entry" /></div>
            <div data-ps="denied" style={{ maxWidth: 420 }}><ScanResult outcome="denied" word="Entry denied" id="VP-26-0398" name="Neha Shah" org="Vendor · Fresh Feeds" facts={[['Reason', "Not on today's list"], ['Gate', 'North gate']]} /></div>
            <div data-ps="pass"><AccessPass kind="Visitor pass" state={<span className="status status--completed status--live">Active</span>} name="Ravi Menon" org="Green Valley School" qr={<svg viewBox="0 0 21 21" role="img" aria-label="QR code for VP-26-0412" fill="currentColor"><path d="M0 0h7v7h-7z M14 0h7v7h-7z M0 14h7v7h-7z" /></svg>} facts={[['Valid', '5 Dec 2026, 09:00–18:00'], ['Host', 'Dr Asha Rao, Hospital'], ['Gate', 'North gate']]} id="VP-26-0412" /></div>
            <div data-ps="coverage" style={{ maxWidth: 820 }}><Coverage first="Exchange" documents={['NOC', 'CITES permit', 'Health certificate', 'Quarantine', 'Transport']} rows={[{ name: 'EX-26-014 · Asian elephant', tag: 'App I', cells: ['ok', 'ok', 'ok', 'missing', 'na'] }, { name: 'EX-26-017 · Indian rhinoceros', tag: 'App I', cells: ['ok', 'explained', 'ok', 'ok', 'ok'] }, { name: 'EX-26-021 · Spotted deer', cells: ['ok', 'na', 'missing', 'missing', 'ok'] }]} /></div>
            <div data-ps="fields" style={{ maxWidth: 820 }}><FieldDefs><FieldDef index={1} label="Visitor name" type="Short text" /><FieldDef index={2} label="Number of people" type="Number" /><FieldDef index={3} label="Carrying a camera" type="Yes or no" required={false} /><FieldDef index={4} label="Vehicle number" type="Short text" required={false} active={false} /></FieldDefs></div>
          </div>
        </section>

        <section id="organ-findings"><h2>Organ findings</h2><p className="pg-lead">Organ systems and one finding per organ.</p>
          <div className="pg-panel">
            <div data-og="findings" style={{ maxWidth: 720 }}><OrganFindings templates={['Mammal standard', 'Felid', 'Cervid']} systems={[['Cardiovascular', true], ['Respiratory', true], ['Digestive', true], ['Urinary', false], ['Reproductive', false], ['Nervous', false], ['Musculoskeletal', true], ['Skin and coat', false], ['Lymphatic', false]].map(([name, on]) => ({ name: name as string, on: on as boolean }))} organs={[{ name: 'Heart', system: 'Cardiovascular', state: 'normal', text: 'Normal size; valves smooth; no clots.' }, { name: 'Lungs', system: 'Respiratory', state: 'abnormal', text: 'Both lungs firm and dark red in the lower lobes; froth in the trachea.' }, { name: 'Liver', system: 'Digestive', state: 'normal', text: 'Normal size and colour; sharp edges.' }, { name: 'Stomach', system: 'Digestive', state: 'abnormal', text: 'Empty; two shallow ulcers near the pylorus.' }, { name: 'Bones and joints', system: 'Musculoskeletal', state: 'normal' }]} /></div>
          </div>
        </section>

        <section id="tag-chip"><h2>Tag chip</h2>
          <div className="pg-panel"><div className="pg-row">
            <TagChip label="Quarantine" />
            <TagChip label="Check weight" isPrivate />
            <TagChip label="Quarantine" priority="normal" />
            <TagChip label="Quarantine" priority="high" />
            <TagChip label="Quarantine" priority="critical" />
            <TagChip label="Check weight" isPrivate priority="critical" />
          </div></div>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
