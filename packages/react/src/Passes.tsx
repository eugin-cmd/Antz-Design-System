import type { ReactNode } from 'react';
import { Icon } from './Icon';
import type { AntzIconName } from './icons';
import { cx } from './cx';

export type ScanOutcome = 'ok' | 'denied' | 'ended';
const OUTCOME: Record<ScanOutcome, [string, AntzIconName]> = { ok: ['', 'check'], denied: ['scan-result--denied', 'x'], ended: ['scan-result--ended', 'clock'] };
export interface ScanResultProps { outcome: ScanOutcome; word: string; id: string; name: string; org: string; facts: [string, ReactNode][]; carry?: string[]; action?: string; onAction?(): void; onClose?(): void }
/** The screen after a gate scan: outcome as icon, word and ID on workflow tokens; one action or Close (DD-031). */
export function ScanResult({ outcome, word, id, name, org, facts, carry, action, onAction, onClose }: ScanResultProps) {
  const [mod, icon] = OUTCOME[outcome];
  const initials = name.split(' ').slice(0, 2).map((w) => w[0]).join('');
  return (
    <section className={cx('scan-result', mod)} aria-label="Scan result">
      <div className="scan-result__outcome" role="status"><span className="scan-result__mark"><Icon name={icon} /></span><b>{word}</b><span>{id}</span></div>
      <div className="scan-result__person"><span className="avatar avatar--lg">{initials}</span><span><b>{name}</b>{org}</span></div>
      <dl className="kv">{facts.map(([k, v]) => [<dt key={`${k}-t`}>{k}</dt>, <dd key={`${k}-d`}>{v}</dd>])}</dl>
      {carry && carry.length > 0 && <div className="scan-result__carry" aria-label="May carry">{carry.map((c) => <span key={c} className="chip">{c}</span>)}</div>}
      <div className="scan-result__actions">
        {action && <button className="btn btn--primary" type="button" onClick={onAction}>{action}</button>}
        <button className="btn btn--outline" type="button" onClick={onClose}>Close</button>
      </div>
    </section>
  );
}

export interface AccessPassProps { kind: string; state: ReactNode; name: string; org: string; qr: ReactNode; facts: [string, ReactNode][]; id: string; print?: boolean; onDownload?(): void; onShare?(): void }
/** A credential with QR, name, organisation, dates, host and ID; the print variant is plain (DD-031). */
export function AccessPass({ kind, state, name, org, qr, facts, id, print, onDownload, onShare }: AccessPassProps) {
  return (
    <article className={cx('access-pass', print && 'access-pass--print')}>
      <div className="access-pass__head"><span>{kind}</span>{state}</div>
      <div className="access-pass__who"><b>{name}</b>{org}</div>
      <div className="access-pass__qr">{qr}</div>
      <dl className="kv">{facts.map(([k, v]) => [<dt key={`${k}-t`}>{k}</dt>, <dd key={`${k}-d`}>{v}</dd>])}</dl>
      <div className="access-pass__id">{id}</div>
      {!print && (
        <div className="access-pass__actions">
          <button className="btn btn--outline btn--sm" type="button" onClick={onDownload}><Icon name="download" />Download</button>
          <button className="btn btn--outline btn--sm" type="button" onClick={onShare}><Icon name="send" />Share</button>
        </div>
      )}
    </article>
  );
}

export type CoverageState = 'ok' | 'missing' | 'explained' | 'na';
const COV: Record<CoverageState, [AntzIconName, string]> = { ok: ['check', 'On file'], missing: ['alert', 'Missing'], explained: ['info', 'Missing · explained'], na: ['minus', 'Not needed'] };
/** One coverage cell: a mark and a word (DD-031). */
export function CoverageMark({ state }: { state: CoverageState }) {
  return <span className={`cov cov--${state}`}><Icon name={COV[state][0]} />{COV[state][1]}</span>;
}
export interface CoverageRow { name: string; tag?: string; cells: CoverageState[] }
/** Records against required documents, first column pinned, with a legend (DD-031). */
export function Coverage({ label = 'Document coverage', first = 'Record', documents, rows }: { label?: string; first?: string; documents: string[]; rows: CoverageRow[] }) {
  return (
    <>
      <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>
        <table className="table table--pinned">
          <thead><tr><th scope="col">{first}</th>{documents.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.name}><th scope="row">{r.name}{r.tag && <> <span className="chip">{r.tag}</span></>}</th>{r.cells.map((c, i) => <td key={i}><CoverageMark state={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
      <div className="coverage__legend">{(Object.keys(COV) as CoverageState[]).map((k) => <CoverageMark key={k} state={k} />)}</div>
    </>
  );
}

export const RESPONSE_TYPES = ['Short text', 'Number', 'Yes or no', 'Choice', 'Date', 'Photo'];
export interface FieldDefProps { index: number; label: string; type: string; required?: boolean; active?: boolean; types?: string[]; onChange?(next: { label: string; type: string; required: boolean; active: boolean }): void; onDuplicate?(): void; onDelete?(): void }
/** One row of a template builder: drag, label, response type, Required, Active, Duplicate, Delete (DD-031). */
export function FieldDef({ index, label, type, required = true, active = true, types = RESPONSE_TYPES, onChange, onDuplicate, onDelete }: FieldDefProps) {
  const set = (p: Partial<{ label: string; type: string; required: boolean; active: boolean }>) => onChange?.({ label, type, required, active, ...p });
  return (
    <li className={cx('field-def', !active && 'is-inactive')}>
      <span className="field-def__grip" aria-label={`Drag ${label} to reorder`} role="img"><Icon name="menu" /></span>
      <input className="input" type="text" defaultValue={label} aria-label={`Field ${index} label`} onChange={(e) => set({ label: e.target.value })} />
      <div className="select-wrap"><select className="select" aria-label={`Field ${index} response type`} defaultValue={type} onChange={(e) => set({ type: e.target.value })}>{types.map((t) => <option key={t}>{t}</option>)}</select></div>
      <label className="field-def__toggle"><span className="switch"><input type="checkbox" defaultChecked={required} aria-label={`Field ${index} required`} onChange={(e) => set({ required: e.target.checked })} /><span /></span>Required</label>
      <label className="field-def__toggle"><span className="switch"><input type="checkbox" defaultChecked={active} aria-label={`Field ${index} active`} onChange={(e) => set({ active: e.target.checked })} /><span /></span>Active</label>
      <span className="field-def__tools">
        <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Duplicate ${label}`} onClick={onDuplicate}><Icon name="clipboard" /></button>
        <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Delete ${label}`} onClick={onDelete}><Icon name="trash" /></button>
      </span>
    </li>
  );
}
/** The list of field rows (DD-031). */
export function FieldDefs({ label = 'Template fields', children }: { label?: string; children: ReactNode }) {
  return <ul className="field-defs" aria-label={label}>{children}</ul>;
}
