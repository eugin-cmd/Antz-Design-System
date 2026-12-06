import { useId, useState, type ReactNode } from 'react';

export interface LegendItem { label: string; color: string; kind?: 'fill' | 'line' | 'dash' | 'band' }
export interface ChartTable { caption?: string; columns: string[]; rows: (string | number)[][] }

export interface ChartFrameProps {
  title: string;
  /** One line: what the chart shows and over what period. */
  description?: string;
  /** Shown for two or more series; a single series is named by the title. */
  legend?: LegendItem[];
  /** The same numbers as a table: every chart can be read without seeing colour. */
  table: ChartTable;
  /** Actions or filters for the chart, top right (one row). */
  actions?: ReactNode;
  children: ReactNode;
}

/** The frame every Antz chart sits in: title, one-line description, legend, and a Chart/Table switch (DD-033). */
export function ChartFrame({ title, description, legend, table, actions, children }: ChartFrameProps) {
  const id = useId();
  const [view, setView] = useState<'chart' | 'table'>('chart');
  return (
    <figure className="chart" aria-labelledby={`${id}-t`}>
      <div className="chart__head">
        <div className="chart__title">
          <b id={`${id}-t`}>{title}</b>
          {description && <span>{description}</span>}
        </div>
        <div className="chart__actions">
          {actions}
          <div className="segmented segmented--sm" role="group" aria-label={`${title}: view`}>
            <button type="button" aria-pressed={view === 'chart'} onClick={() => setView('chart')}>Chart</button>
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button>
          </div>
        </div>
      </div>
      {legend && legend.length > 1 && view === 'chart' && (
        <ul className="chart-legend chart__legend" aria-label="Legend">
          {legend.map((l) => <li key={l.label}><i className={l.kind === 'line' ? 'is-line' : l.kind === 'dash' ? 'is-avg' : l.kind === 'band' ? 'is-band' : undefined} style={l.kind === 'dash' ? undefined : ({ background: l.color, ['--c' as string]: l.color })} aria-hidden="true" />{l.label}</li>)}
        </ul>
      )}
      <div className="chart__body" hidden={view !== 'chart'}>{children}</div>
      {view === 'table' && (
        <div className="table-wrap chart__table" role="region" aria-label={`${title}: table`} tabIndex={0}>
          <table className="table table--compact">
            {table.caption && <caption>{table.caption}</caption>}
            <thead><tr>{table.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
            <tbody>{table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      )}
    </figure>
  );
}
