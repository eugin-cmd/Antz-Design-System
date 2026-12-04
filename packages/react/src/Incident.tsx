import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';
const SEV: Record<IncidentSeverity, [string, string, string]> = { low: ['severity', 'Low', 'No harm'], medium: ['severity severity--moderate', 'Medium', 'Minor harm'], high: ['severity severity--severe', 'High', 'Serious harm'], critical: ['severity severity--critical', 'Critical', 'Life at risk'] };
/** Incident severity as a word: Low, Medium, High, Critical (DD-023). */
export function IncidentSeverityBadge({ level }: { level: IncidentSeverity }) { return <span className={SEV[level][0]}>{SEV[level][1]}</span>; }

/** Pick one of the four severities. */
export function SeverityPick({ name, value, onChange }: { name: string; value?: IncidentSeverity; onChange?(v: IncidentSeverity): void }) {
  return (
    <fieldset className="severity-pick"><legend className="field__label">Severity</legend>
      {(Object.keys(SEV) as IncidentSeverity[]).map((k) => <label key={k}><input type="radio" name={name} checked={value === k} onChange={() => onChange?.(k)} /><span className={SEV[k][0]}>{SEV[k][1]}</span><small>{SEV[k][2]}</small></label>)}
    </fieldset>
  );
}

export interface TypeGroup { name: string; icon: AntzIconName; types: string[] }
/** Category, then type: groups with one neutral icon each, one choice across them (DD-023). */
export function TypePick({ groups, value, onChange }: { groups: TypeGroup[]; value?: string; onChange?(t: string): void }) {
  return (
    <div className="type-pick">
      {groups.map((g) => (
        <fieldset key={g.name} className="type-pick__group"><legend><Icon name={g.icon} />{g.name}</legend>
          <div className="type-pick__options" role="radiogroup" aria-label={g.name}>{g.types.map((t) => <button key={t} className="chip" type="button" role="radio" aria-checked={t === value} onClick={() => onChange?.(t)}>{t}</button>)}</div>
        </fieldset>
      ))}
    </div>
  );
}

export interface InvolvedItem { name: string; role: string; initials?: string; image?: string; onStatement?(): void }
/** People and animals involved, each with a role and an optional statement. */
export function Involved({ items }: { items: InvolvedItem[] }) {
  return (
    <ul className="involved" aria-label="Involved">
      {items.map((i) => <li key={i.name}>{i.image ? <img src={i.image} alt="" /> : <span className="avatar">{i.initials}</span>}<span className="involved__who"><b>{i.name}</b>{i.role}</span>{i.onStatement ? <button className="btn btn--text btn--sm" type="button" onClick={i.onStatement}>Statement</button> : <span />}</li>)}
    </ul>
  );
}

/** A witness statement: what was said, who, their role, when, and who took it. */
export function Statement({ text, who, role, when, takenBy }: { text: string; who: string; role: string; when: string; takenBy?: string }) {
  return <figure className="statement"><blockquote>{text}</blockquote><figcaption><b>{who}</b>, {role} · {when}{takenBy && ` · taken by ${takenBy}`}</figcaption></figure>;
}

export type CapaState = 'open' | 'overdue' | 'done';
export interface CapaItemProps extends HTMLAttributes<HTMLElement> {
  kind: 'Corrective action' | 'Preventive action';
  what: string;
  owner: { initials: string; name: string };
  due: string;
  state: CapaState;
  /** "Overdue by 6 days", "Done 12 Nov" */
  stateText?: string;
  note?: ReactNode;
  onDone?(): void;
}
const CAPA: Record<CapaState, [string, AntzIconName, string]> = { open: ['in-progress', 'clock', 'Open'], overdue: ['overdue', 'alert', 'Overdue'], done: ['completed', 'check', 'Done'] };
/** A corrective or preventive action: what, who, by when, its state in words, Mark done (DD-023). */
export function CapaItem({ kind, what, owner, due, state, stateText, note, onDone, className, ...rest }: CapaItemProps) {
  const [t, i, w] = CAPA[state];
  return (
    <article className={cx('capa-item', className)} {...rest}>
      <div className="capa-item__head"><span>{kind}</span><span className={`status status--icon status--${t}`}><Icon name={i} />{stateText ?? w}</span></div>
      <p>{what}</p>
      {note && <p className="t-small t-muted" style={{ margin: 0 }}>{note}</p>}
      <div className="capa-item__foot"><span><span className="avatar avatar--sm">{owner.initials}</span>{owner.name}</span><span><Icon name="calendar" />By {due}</span>{state !== 'done' && <button className="btn btn--outline btn--sm" type="button" onClick={onDone}>Mark done</button>}</div>
    </article>
  );
}

export interface LightboxProps { photos: { src: string; alt: string; caption?: string }[]; index: number; onIndex?(i: number): void; onClose?(): void }
/** One photo at a time on a dark ground (DD-023). */
export function Lightbox({ photos, index, onIndex, onClose }: LightboxProps) {
  const p = photos[index];
  return (
    <div className="lightbox" role="dialog" aria-label={`Photo ${index + 1} of ${photos.length}`}>
      <div className="lightbox__bar"><span>{index + 1} of {photos.length}</span><button className="icon-btn icon-btn--on-strong" type="button" aria-label="Close" onClick={onClose}><Icon name="x" /></button></div>
      <div className="lightbox__stage"><img src={p.src} alt={p.alt} /></div>
      <div className="lightbox__bar">
        <button className="icon-btn icon-btn--on-strong" type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => onIndex?.(index - 1)}><Icon name="chevron-left" /></button>
        <span>{p.caption}</span>
        <button className="icon-btn icon-btn--on-strong" type="button" aria-label="Next photo" disabled={index === photos.length - 1} onClick={() => onIndex?.(index + 1)}><Icon name="chevron-right" /></button>
      </div>
    </div>
  );
}
