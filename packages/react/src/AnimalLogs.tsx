import { useId } from 'react';
import { Icon } from './Icon';
import { RatingShow } from './Workflow';

export interface SessionCardProps { id: string; title: string; goal: string; animal: string; image: string; session?: number; motivation?: number; who: string; when: string; href?: string }
/** One training session (or any log entry about one animal): ratings as stars with the number, or Not rated (DD-030). */
export function SessionCard({ id, title, goal, animal, image, session, motivation, who, when, href = '#' }: SessionCardProps) {
  return (
    <a className="session-card" href={href}>
      <span className="session-card__head"><span>{id}</span><b>{title}</b>{goal}</span>
      <span className="session-card__animal"><img src={image} alt="" />{animal}</span>
      <span className="session-card__ratings"><RatingShow label="Session" value={session} /><RatingShow label="Motivation" value={motivation} /></span>
      <span className="session-card__foot"><span>{who}</span><span>{when}</span></span>
    </a>
  );
}

export interface ReadingSummaryProps { name: string; latest: string; unit: string; change: string; last: string; previous: string; average: string; lowest: string; highest: string; href?: string }
/** One measured type: the latest with its change in words (neutral), then previous, average, lowest and highest (DD-030). */
export function ReadingSummary({ name, latest, unit, change, last, previous, average, lowest, highest, href = '#' }: ReadingSummaryProps) {
  const stats: [string, string][] = [[previous, 'previous'], [average, 'average'], [lowest, 'lowest'], [highest, 'highest']];
  return (
    <a className="reading-summary" href={href}>
      <span className="reading-summary__head"><b>{name}</b><Icon name="chevron-right" /></span>
      <span className="reading-summary__latest"><b>{latest} {unit}</b><span className="delta">{change}</span><span>{last}</span></span>
      <div className="stat-group stat-group--panel">{stats.map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
    </a>
  );
}

export interface Reading { day: string; month: string; value: string; by: string; note?: string }
/** Each reading with its date once in the gutter, who and when, and a note that opens (DD-030). */
export function ReadingLog({ label, readings }: { label: string; readings: Reading[] }) {
  const uid = useId();
  return (
    <ul className="activity activity--log" aria-label={label}>
      {readings.map((r, i) => (
        <li key={`${uid}-${i}`}>
          <span className="activity__date"><b>{r.day}</b>{r.month}</span>
          <div className="activity__entry"><b>{r.value}</b><small>{r.by}</small>
            {r.note && <details><summary>Note</summary><p className="t-small" style={{ margin: 'var(--space-1) 0 0' }}>{r.note}</p></details>}
          </div>
        </li>
      ))}
    </ul>
  );
}
