import { Icon, type AntzIconName } from './Icon';

export interface AgeBucket { range: string; count: number; level?: 'ageing' | 'old'; href?: string }
/** Waiting-time ranges with counts and bars; the oldest in words (DD-026). */
export function AgeBuckets({ label, buckets }: { label: string; buckets: AgeBucket[] }) {
  const mx = Math.max(...buckets.map((b) => b.count), 1);
  return (
    <ul className="age-buckets" aria-label={label}>
      {buckets.map((b) => <li key={b.range}><a href={b.href ?? '#'} className={b.level ? `is-${b.level}` : undefined}><span>{b.range}</span><span className="meter" aria-hidden="true"><i style={{ ['--v' as string]: (b.count / mx).toFixed(2) }} /></span><b>{b.count}</b></a></li>)}
    </ul>
  );
}

/** "11/21" with a thin meter; opens the breakdown (DD-026). */
export function ProgressChip({ done, total, what, onOpen }: { done: number; total: number; what: string; onOpen?(): void }) {
  return <button className="progress-chip" type="button" aria-label={`${what}: ${done} of ${total} done, show breakdown`} onClick={onOpen}><b>{done}/{total}</b><span className="meter" aria-hidden="true"><i style={{ ['--v' as string]: (done / (total || 1)).toFixed(2) }} /></span></button>;
}

/** Waiting time in words; caution then overdue by threshold (DD-026). */
export function Wait({ days, ageingAfter = 5, lateAfter = 8 }: { days: number; ageingAfter?: number; lateAfter?: number }) {
  const level = days > lateAfter ? ' wait--late' : days > ageingAfter ? ' wait--ageing' : '';
  return <span className={`wait${level}`}><Icon name={days > lateAfter ? 'alert' : 'clock'} />Pending for {days} {days === 1 ? 'day' : 'days'}</span>;
}

export type FlagKind = 'high' | 'low' | 'normal';
const FLAG: Record<FlagKind, [AntzIconName, string]> = { high: ['arrow-up-right', 'High'], low: ['chevron-down', 'Low'], normal: ['check', 'Normal'] };
/** A result's flag in words (DD-026). */
export function ResultFlagBadge({ kind }: { kind: FlagKind }) { const [i, w] = FLAG[kind]; return <span className={`result-flag result-flag--${kind}`}><Icon name={i} />{w}</span>; }

export interface ResultRow { test: string; sample: string; value: string; units: string[]; range: string; flag?: FlagKind; method: string; auth: string }
/** Entering results on a large screen (DD-026). */
export function ResultGrid({ rows, onValue }: { rows: ResultRow[]; onValue?(i: number, v: string): void }) {
  return (
    <div className="result-grid" role="region" aria-label="Results to enter" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Test</th><th scope="col">Value</th><th scope="col">Reference range</th><th scope="col">Flag</th><th scope="col">Method</th><th scope="col">Authorisation</th></tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={r.test}><th scope="row">{r.test}<small>{r.sample}</small></th>
            <td><div className="measure"><input className="input" type="number" inputMode="decimal" defaultValue={r.value} aria-label={r.test} onChange={(e) => onValue?.(i, e.target.value)} /><div className="select-wrap"><select className="select" aria-label={`${r.test}, unit`}>{r.units.map((u) => <option key={u}>{u}</option>)}</select></div></div></td>
            <td className="is-range">{r.range}</td><td>{r.flag ? <ResultFlagBadge kind={r.flag} /> : <span className="t-muted">—</span>}</td><td>{r.method}</td><td><span className="status status--plain">{r.auth}</span></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

/** A report file with its kind, request, who and when; print and download (DD-026). */
export function ReportRow({ name, kind, detail, onPrint, onDownload }: { name: string; kind: string; detail: string; onPrint?(): void; onDownload?(): void }) {
  return (
    <div className="report-row">
      <span className="file-tile file-tile--pdf" style={{ width: 'var(--size-control-lg)' }}><span className="file-tile__thumb"><Icon name="file" /></span></span>
      <span className="report-row__body"><b>{name} <span className="status status--plain">{kind}</span></b>{detail}</span>
      <span className="report-row__actions"><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Print ${name}`} onClick={onPrint}><Icon name="file" /></button><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Download ${name}`} onClick={onDownload}><Icon name="download" /></button></span>
    </div>
  );
}
