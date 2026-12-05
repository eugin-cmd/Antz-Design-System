import { useId, useState } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export type OrganState = 'normal' | 'abnormal';
export interface OrganProps { name: string; system: string; state?: OrganState; text?: string; onChange?(next: { state?: OrganState; text: string }): void }
/** One organ: No abnormality or Abnormal in words, and what was seen; abnormal rows add a side mark (DD-032). */
export function Organ({ name, system, state, text = '', onChange }: OrganProps) {
  const id = useId();
  const [s, setS] = useState<OrganState | undefined>(state);
  const [t, setT] = useState(text);
  const pick = (v: OrganState) => { setS(v); onChange?.({ state: v, text: t }); };
  return (
    <li className={cx('organ', s === 'abnormal' && 'is-abnormal')}>
      <div className="organ__head"><b id={id}>{name}</b><span>{system}</span></div>
      <div className="chips" role="radiogroup" aria-labelledby={id}>
        {([['normal', 'No abnormality'], ['abnormal', 'Abnormal']] as const).map(([v, w]) => (
          <button key={v} className="chip" type="button" role="radio" aria-checked={s === v} onClick={() => pick(v)}>{w}</button>
        ))}
      </div>
      <textarea className="textarea" rows={2} aria-labelledby={id} placeholder="What you saw" value={t} onChange={(e) => { setT(e.target.value); onChange?.({ state: s, text: e.target.value }); }} />
    </li>
  );
}

export interface OrganFinding { name: string; system: string; state?: OrganState; text?: string }
export interface OrganFindingsProps { systems: { name: string; on: boolean }[]; organs: OrganFinding[]; templates: string[]; template?: string; onTemplate?(name: string): void; onSaveTemplate?(): void; onSystems?(on: string[]): void }
/** Organ systems, then one finding per organ, with templates and Save as template (DD-032). */
export function OrganFindings({ systems, organs, templates, template, onTemplate, onSaveTemplate, onSystems }: OrganFindingsProps) {
  const id = useId();
  const [on, setOn] = useState(() => systems.filter((x) => x.on).map((x) => x.name));
  const toggle = (n: string) => { const next = on.includes(n) ? on.filter((x) => x !== n) : [...on, n]; setOn(next); onSystems?.(next); };
  const abnormal = organs.filter((o) => o.state === 'abnormal').length;
  return (
    <div className="organ-findings">
      <div className="organ-findings__bar">
        <div className="select-wrap"><select className="select" aria-label="Findings template" defaultValue={template ?? templates[0]} onChange={(e) => onTemplate?.(e.target.value)}>{templates.map((t) => <option key={t}>{t}</option>)}</select></div>
        <button className="btn btn--text btn--sm" type="button" onClick={onSaveTemplate}><Icon name="file" />Save as template</button>
      </div>
      <div className="organ-findings__pick">
        <span className="field__label" id={id}>Organ systems</span>
        <div className="chips" role="group" aria-labelledby={id}>
          {systems.map((x) => <button key={x.name} className="chip" type="button" aria-pressed={on.includes(x.name)} onClick={() => toggle(x.name)}>{x.name}</button>)}
        </div>
      </div>
      <p className="organ-findings__sum">{organs.length} organs · {abnormal} abnormal</p>
      <ol className="organ-findings__list" aria-label="Findings by organ">{organs.map((o) => <Organ key={o.name} {...o} />)}</ol>
    </div>
  );
}
