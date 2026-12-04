import { useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { StatusBadge } from './StatusBadge';
import { cx } from './cx';

export interface CountLine { name: string; scientific?: string; image?: string; count: number; split?: { label: string; value: number }[] }
export interface CountCheckProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  lines: CountLine[];
  /** Totals at the foot: In transit, In hospital, Total. The last one is the total row. */
  totals?: { label: string; value: number }[];
  onMatch(): void;
  onMismatch(): void;
  onSkip?(): void;
  skipLabel?: string;
}
/** What was counted, then Match and Mismatch as equal choices and a quiet Skip (DD-014). */
export function CountCheck({ lines, totals = [], onMatch, onMismatch, onSkip, skipLabel = 'Skip to enclosure details', className, ...rest }: CountCheckProps) {
  return (
    <section className={cx('count-check', className)} {...rest}>
      <ul className="count-check__rows">
        {lines.map((l) => (
          <li key={l.name} className="count-row">
            {l.image && <img src={l.image} alt="" />}
            <span className="count-row__name"><b>{l.name}</b>{l.scientific && <i>{l.scientific}</i>}</span>
            <span className="count-row__n">{l.count}</span>
            {l.split && <span className="count-row__split">{l.split.map((s) => <span key={s.label}>{s.label} <b>{s.value}</b></span>)}</span>}
          </li>))}
        {totals.map((t, i) => <li key={t.label} className={cx('count-row', i === totals.length - 1 && 'count-row--total')}><span className="count-row__name"><b>{t.label}</b></span><span className="count-row__n">{t.value}</span></li>)}
      </ul>
      <div className="count-check__choices">
        <button type="button" className="btn btn--outline btn--lg" onClick={onMismatch}><Icon name="alert" />Count doesn't match</button>
        <button type="button" className="btn btn--outline btn--lg" onClick={onMatch}><Icon name="check" />Count matches</button>
      </div>
      {onSkip && <button type="button" className="btn btn--text count-check__skip" onClick={onSkip}>{skipLabel}<Icon name="chevron-right" /></button>}
    </section>
  );
}

export type BreakdownState = 'approved' | 'discrepancy' | 'unverified';
export interface BreakdownRow { state: BreakdownState; label: string; share: number; count: number; href?: string }
/** One row per state: badge, share, count and a bar in the state's colour (DD-014). */
export function Breakdown({ rows, className, ...rest }: { rows: BreakdownRow[] } & Omit<HTMLAttributes<HTMLUListElement>, 'children'>) {
  return (
    <ul className={cx('breakdown', className)} {...rest}>
      {rows.map((r) => {
        const inner = <>
          <StatusBadge state={r.state} icon>{r.label}</StatusBadge>
          <span className="breakdown__share">{r.share}%</span>
          <span className="breakdown__count">{r.count.toLocaleString('en-IN')}</span>
          <span className="breakdown__bar" aria-hidden="true"><i style={{ '--share': `${r.share}%` } as CSSProperties} /></span>
        </>;
        const cls = `breakdown__row breakdown__row--${r.state}`;
        return <li key={r.state}>{r.href ? <a className={cls} href={r.href}>{inner}</a> : <div className={cls}>{inner}</div>}</li>;
      })}
    </ul>
  );
}

export interface AttestationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: string;
  /** The signed statement, with the name and key values in <b>. */
  statement: ReactNode;
  outcome: 'match' | 'mismatch';
  outcomeLabel?: string;
  facts: { label: string; value: ReactNode }[];
  note: string;
  onNoteChange(v: string): void;
  titleAs?: 'h2' | 'h3' | 'h4';
}
/** A signed statement for any sign-off: who certifies what, the facts, the outcome, a note (DD-014). Put Cancel and Certify in the dialog foot. */
export function Attestation({ title = 'Audit certification', statement, outcome, outcomeLabel, facts, note, onNoteChange, titleAs: H = 'h2', className, ...rest }: AttestationProps) {
  const id = useId(); const mm = outcome === 'mismatch';
  return (
    <div className={cx('attest', mm && 'attest--mismatch', className)} {...rest}>
      <div className="attest__head"><span className="tile-icon"><Icon name="shield" /></span><H id={`${id}-t`}>{title}</H></div>
      <p className="attest__statement">{statement}</p>
      <div className="attest__outcome"><b><Icon name={mm ? 'alert' : 'check'} />{outcomeLabel ?? (mm ? "Count doesn't match" : 'Count matches')}</b>
        <dl className="kv">{facts.map((f) => <div key={f.label} style={{ display: 'contents' }}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl></div>
      <div className="field"><label className="field__label" htmlFor={`${id}-n`}>Note {mm ? '(required)' : '(optional)'}</label>
        <textarea className="textarea" id={`${id}-n`} rows={2} required={mm} value={note} onChange={(e) => onNoteChange(e.target.value)} /></div>
    </div>
  );
}
