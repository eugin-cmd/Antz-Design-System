import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface SectionTabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  sections: string[];
  active: string;
  onChange?(section: string): void;
  /** Opens the menu of all sections. */
  onMenu?(): void;
}
/** Many record sections in a strip that scrolls, with a menu of all sections before it (DD-019). */
export function SectionTabs({ sections, active, onChange, onMenu, className, ...rest }: SectionTabsProps) {
  return (
    <div className={cx('section-tabs', className)} {...rest}>
      <button className="icon-btn icon-btn--ghost" type="button" aria-label="All sections" onClick={onMenu}><Icon name="menu" /></button>
      <div className="segmented segmented--scroll" role="tablist" aria-label="Record sections">
        {sections.map((s) => <button key={s} type="button" role="tab" aria-selected={s === active} onClick={() => onChange?.(s)}>{s}</button>)}
      </div>
    </div>
  );
}

export interface MonitorCardProps extends HTMLAttributes<HTMLElement> {
  name: string;
  /** "2 h" */
  every: string;
  /** "16:00"; when overdue, since when. */
  next: string;
  overdue?: boolean;
  value?: string | number;
  unit?: string;
  /** "1 h ago" */
  when?: string;
  /** "37.5–39.2" */
  normal?: string;
  /** Readings, oldest first, with the normal range: draws the trend and the band. */
  readings?: number[];
  range?: [number, number];
  scale?: [number, number];
  days?: string[];
  /** A text parameter: the last note. */
  note?: string;
  href?: string;
  onAdd?(): void;
  /** Offline: the last value greyed and the gap in words (DD-028). */
  offline?: string;
  /** "Used by 2 assessments" (DD-028). */
  uses?: string;
}
/** One monitored parameter: schedule, latest reading, normal range and trend (DD-019). */
export function MonitorCard({ name, every, next, overdue, value, unit, when, normal, readings, range, scale, days = [], note, href, onAdd, offline, uses, className, ...rest }: MonitorCardProps) {
  const empty = !note && !(readings && readings.length);
  let chart: ReactNode = null;
  if (readings && readings.length && range) {
    const [lo, hi] = scale ?? [Math.min(...readings, range[0]), Math.max(...readings, range[1])];
    const sp = hi - lo || 1; const n = Math.max(1, readings.length - 1);
    const y = (v: number) => 40 - ((v - lo) / sp) * 36 - 2;
    chart = (
      <svg className="monitor__chart" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <rect className="monitor__range" x="0" y={y(range[1]).toFixed(1)} width="100" height={(y(range[0]) - y(range[1])).toFixed(1)} />
        <polyline points={readings.map((v, i) => `${((i * 100) / n).toFixed(0)},${y(v).toFixed(1)}`).join(' ')} />
      </svg>
    );
  }
  return (
    <article className={cx('monitor', overdue && 'monitor--overdue', offline && 'monitor--offline', className)} {...rest}>
      <div className="monitor__head">
        <span><b>{name}</b><span className="monitor__schedule"><Icon name="clock" />{overdue ? <>Every {every} · <b>Overdue</b> since {next}</> : <>Every {every} · next {next}</>}</span></span>
        {href && <a className="icon-btn icon-btn--ghost icon-btn--sm" href={href} aria-label={`History of ${name.toLowerCase()}`}><Icon name="chevron-right" /></a>}
      </div>
      {empty ? (
        <><div className="empty"><b>No readings yet</b><span>Add the first {name.toLowerCase()} reading.</span></div>
          <button className="btn btn--outline btn--sm" type="button" onClick={onAdd}><Icon name="plus" />Add reading</button></>
      ) : note ? (
        <><div className="monitor__latest"><span>Last monitored {when}</span></div><p className="monitor__note">{note}</p></>
      ) : (
        <><div className="monitor__latest"><b className="monitor__value">{value}{unit && <small>{unit}</small>}</b><span>{offline ?? <>{when}{normal && <> · normal {normal}</>}</>}</span></div>
          {chart}
          {days.length > 0 && <div className="monitor__axis">{days.map((d) => <span key={d}>{d}</span>)}</div>}</>
      )}
      {uses && <span className="monitor__uses">{uses}</span>}
    </article>
  );
}

export type SlotState = 'given' | 'due' | 'missed' | 'skipped';
const SLOT: Record<SlotState, [AntzIconName, string]> = { given: ['check', 'Given'], due: ['clock', 'Due'], missed: ['alert', 'Missed'], skipped: ['pause', 'Skipped'] };
/** A dose state in a time grid: icon and word on the workflow colours. */
export function Slot({ state }: { state: SlotState }) {
  const [i, w] = SLOT[state];
  return <span className={`slot slot--${state}`}><Icon name={i} />{w}</span>;
}

export interface TimeGridProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  /** First column heading: "Medicine", "Parameter". */
  rowHeading: string;
  times: string[];
  rows: { name: string; sub?: string; cells: (ReactNode | SlotState | null)[] }[];
}
const isSlot = (c: unknown): c is SlotState => typeof c === 'string' && c in SLOT;
/** A day by the hour; the first column stays put while the times scroll (DD-019). */
export function TimeGrid({ label, rowHeading, times, rows, className, ...rest }: TimeGridProps) {
  return (
    <div className={cx('time-grid', className)} role="region" aria-label={label} tabIndex={0} {...rest}>
      <table>
        <thead><tr><th scope="col">{rowHeading}</th>{times.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.name}><th scope="row">{r.name}{r.sub && <small>{r.sub}</small>}</th>
            {r.cells.map((c, i) => <td key={i}>{isSlot(c) ? <Slot state={c} /> : c ?? <span className="t-muted">·</span>}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export interface NoteEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSubmit'> {
  /** Starting HTML of the note. */
  initial?: string;
  files?: ReactNode;
  submitLabel?: string;
  onSubmit?(html: string): void;
  onCancel?(): void;
  onAttach?(): void;
  onDictate?(): void;
}
const CMDS: [string, string, ReactNode][] = [['bold', 'Bold', <b key="b">B</b>], ['italic', 'Italic', <i key="i">I</i>], ['insertUnorderedList', 'Bulleted list', '•≡'], ['insertOrderedList', 'Numbered list', '1≡']];
/** A clinical note: bold, italic, lists, files and dictation (DD-019). */
export function NoteEditor({ initial = '', files, submitLabel = 'Add note', onSubmit, onCancel, onAttach, onDictate, className, ...rest }: NoteEditorProps) {
  const body = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<Record<string, boolean>>({});
  // The note's text belongs to the browser once typing starts; React only sets the starting text.
  useEffect(() => { if (body.current) body.current.innerHTML = initial; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const state = () => setOn(Object.fromEntries(CMDS.map(([c]) => { try { return [c, document.queryCommandState(c)]; } catch { return [c, false]; } })));
  const run = (cmd: string) => { body.current?.focus(); try { document.execCommand(cmd); } catch { /* unsupported */ } state(); };
  return (
    <div className={cx('note-editor', className)} {...rest}>
      <div className="note-editor__toolbar" role="toolbar" aria-label="Formatting">
        {CMDS.map(([cmd, label, glyph]) => <button key={cmd} type="button" aria-pressed={!!on[cmd]} aria-label={label} onMouseDown={(e) => e.preventDefault()} onClick={() => run(cmd)}>{glyph}</button>)}
      </div>
      <div ref={body} className="note-editor__body" contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Clinical note" data-placeholder="Write the note" onKeyUp={state} onMouseUp={state} />
      {files && <div className="note-editor__files">{files}</div>}
      <div className="note-editor__foot">
        <button className="icon-btn icon-btn--ghost" type="button" aria-label="Attach a file" onClick={onAttach}><Icon name="clip" /></button>
        <button className="icon-btn icon-btn--ghost" type="button" aria-label="Dictate" onClick={onDictate}><Icon name="mic" /></button>
        <button className="btn btn--outline" type="button" onClick={onCancel}>Cancel</button>
        <button className="btn btn--primary" type="button" onClick={() => onSubmit?.(body.current?.innerHTML ?? '')}>{submitLabel}</button>
      </div>
    </div>
  );
}
