import type { ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type Outcome = 'ok' | 'flag' | 'fix';
const OUT: Record<Outcome, [AntzIconName, string]> = { ok: ['check', 'OK'], flag: ['alert', 'Flag'], fix: ['x', 'Fix'] };

export interface QuestionProps {
  n: number;
  prompt: string;
  answers: { label: string; outcome: Outcome }[];
  value?: string;
  onAnswer?(label: string): void;
  needs?: string;
  error?: string;
  /** Shown when the chosen answer's outcome is Fix. */
  fix?: ReactNode;
}
/** A numbered prompt with equal answers; the chosen one shows its outcome as icon and word (DD-027). */
export function Question({ n, prompt, answers, value, onAnswer, needs = 'Photo or comment (optional)', error, fix }: QuestionProps) {
  const chosen = answers.find((a) => a.label === value);
  return (
    <article className={cx('question', error && 'question--error')}>
      <p className="question__prompt"><span>{n}</span><span>{prompt}</span></p>
      <div className="question__answers" role="radiogroup" aria-label={prompt}>
        {answers.map((a) => {
          const on = a.label === value;
          return <button key={a.label} type="button" role="radio" aria-checked={on} data-outcome={a.outcome} onClick={() => onAnswer?.(a.label)}>{on && <Icon name={OUT[a.outcome][0]} />}{a.label}{on && ` · ${OUT[a.outcome][1]}`}</button>;
        })}
      </div>
      {chosen?.outcome === 'fix' && fix && <div className="question__fix"><b><Icon name="x" />Fix task</b>{fix}</div>}
      <div className="question__needs"><span>{needs}</span>{error && <span className="question__error"><Icon name="alert" />{error}</span>}</div>
    </article>
  );
}

export interface AnswerRule { answer: string; outcome?: Outcome; hint: string }
/** What each answer does: OK, Flag or Fix; not applicable is not scored (DD-027). */
export function AnswerRules({ rules, onChange }: { rules: AnswerRule[]; onChange?(answer: string, o: Outcome): void }) {
  return (
    <ul className="answer-rules" aria-label="What each answer does">
      {rules.map((r) => (
        <li key={r.answer}><b>{r.answer}</b>
          {r.outcome ? <div className="segmented" role="group" aria-label={`Outcome for ${r.answer}`}>{(Object.keys(OUT) as Outcome[]).map((k) => <button key={k} type="button" aria-pressed={k === r.outcome} onClick={() => onChange?.(r.answer, k)}>{OUT[k][1]}</button>)}</div>
            : <span className="status status--cancelled status--ended">Not scored</span>}
          <small>{r.hint}</small>
        </li>
      ))}
    </ul>
  );
}

/** Score band in words: 90+ Good, 70–89 Needs attention, under 70 Needs work. */
export function scoreBand(pct: number): ['' | 'caution' | 'danger', string] { return pct >= 90 ? ['', 'Good'] : pct >= 70 ? ['caution', 'Needs attention'] : ['danger', 'Needs work']; }
/** The ring, points, what was lost and the band in words (DD-027). */
export function ComplianceScore({ points, of, lost, fixes, who }: { points: number; of: number; lost: number; fixes: string; who: string }) {
  const pct = Math.round((points / (of || 1)) * 100); const [cls, band] = scoreBand(pct);
  const st = cls === '' ? 'completed' : cls === 'caution' ? 'in-progress' : 'rejected';
  return (
    <div className={cx('score', cls && `score--${cls}`)}>
      <span className="ring ring--lg" style={{ ['--value' as string]: pct }} role="img" aria-label={`${pct}%, ${band}`}><span>{pct}%</span></span>
      <div className="score__facts"><span><b>{points}</b> of {of} points · <span className={`status status--icon status--${st}`}>{band}</span></span><span>{lost} points lost · {fixes}</span><span>{who}</span></div>
    </div>
  );
}

/** One scheduled audit: time or repeat, what, where and who; paused says so (DD-027). */
export function ScheduleRow({ time, repeat, name, detail, paused, href = '#' }: { time: string; repeat: string; name: string; detail: string; paused?: boolean; href?: string }) {
  return <a className={cx('schedule-row', paused && 'is-paused')} href={href}><span className="schedule-row__when"><b>{time}</b>{repeat}</span><span className="schedule-row__what"><b>{name}</b>{detail}</span>{paused ? <span className="status status--on-hold">Paused</span> : <Icon name="chevron-right" />}</a>;
}

/** Recurrence said back in a sentence (DD-027). */
export function Recurrence({ summary, children }: { summary: string; children: ReactNode }) {
  return <div className="recur">{children}<p className="recur__summary"><Icon name="calendar" />{summary}</p></div>;
}

export interface PermRow { department: string; view: boolean; do: boolean; build: boolean }
/** Departments by View, Do and Build; stacked on phones (DD-027). */
export function PermMatrix({ rows, onChange, onRemove }: { rows: PermRow[]; onChange?(dept: string, key: 'view' | 'do' | 'build', on: boolean): void; onRemove?(dept: string): void }) {
  const cols: ['view' | 'do' | 'build', string][] = [['view', 'View'], ['do', 'Do'], ['build', 'Build']];
  return (
    <div className="perm-matrix">
      <table>
        <thead><tr><th scope="col">Department</th>{cols.map(([, w]) => <th key={w} scope="col">{w}</th>)}<th scope="col"><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Remove</span></th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.department}><th scope="row">{r.department}</th>
            {cols.map(([k, w]) => <td key={k} data-label={w}><span className="switch"><input type="checkbox" checked={r[k]} aria-label={`${r.department}: ${w}`} onChange={(e) => onChange?.(r.department, k, e.target.checked)} /><span /></span></td>)}
            <td><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Remove ${r.department}`} onClick={() => onRemove?.(r.department)}><Icon name="trash" /></button></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
