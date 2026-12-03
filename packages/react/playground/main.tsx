import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, IconButton, TextField, SearchField, SegmentedControl, StatusBadge, WORKFLOW_STATES, Chip, TagChip, type WorkflowState } from '../src';

function Mode() {
  const [m, setM] = useState<'light' | 'dark' | 'hc'>('light');
  const set = (v: 'light' | 'dark' | 'hc') => { setM(v); const r = document.documentElement; r.dataset.theme = v === 'dark' ? 'dark' : 'light'; r.dataset.contrast = v === 'hc' ? 'high' : 'standard'; };
  return <SegmentedControl label="Colour mode" role="buttons" variant="pill" value={m} onChange={set}
    options={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'hc', label: 'High contrast' }]} />;
}

function App() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'pending' | 'shipped' | 'disputes'>('pending');
  const [period, setPeriod] = useState<'7d' | '30d' | 'all'>('7d');
  const [filters, setFilters] = useState<Record<string, boolean>>({ All: true, Medical: false, Lab: false, Pharmacy: false });
  const [weight, setWeight] = useState('');
  const [saving, setSaving] = useState(false);
  const [clicks, setClicks] = useState(0);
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

        <section id="status"><h2>Status badge and workflow states</h2>
          <div className="pg-panel">
            <div className="pg-row">{states.map((s) => <StatusBadge key={s} state={s} icon />)}</div>
            <div className="pg-row">{states.map((s) => <StatusBadge key={s} state={s} />)}</div>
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
