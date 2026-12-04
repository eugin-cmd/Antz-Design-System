import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type VisitKind = 'checkup' | 'planned' | 'opd' | 'followup' | 'emergency';
const VISIT: Record<VisitKind, [string, AntzIconName]> = { checkup: ['Check-up', 'clipboard'], planned: ['Planned', 'calendar'], opd: ['OPD', 'user'], followup: ['Follow-up', 'refresh'], emergency: ['Emergency', 'alert'] };
/** Visit type: a category, a quiet label with an icon; only Emergency is in danger (DD-016). */
export function VisitType({ kind, label }: { kind: VisitKind; label?: string }) {
  const [w, i] = VISIT[kind];
  return <span className={cx('visit', kind === 'emergency' && 'visit--emergency')}><Icon name={i} />{label ?? w}</span>;
}

export type ConditionKind = 'critical' | 'recovering' | 'improving' | 'stable';
const COND: Record<ConditionKind, [string, string]> = { critical: ['danger', 'Critical'], recovering: ['caution', 'Recovering'], improving: ['info', 'Improving'], stable: ['success', 'Stable'] };
/** A patient's condition, on the status colours with its own words; Critical is the only red (DD-016). */
export function Condition({ kind }: { kind: ConditionKind }) {
  const [k, w] = COND[kind];
  return <span className={`status status--${k}`}>{w}</span>;
}

/** Length of stay: "3 days since 26 May 2026". */
export function Stay({ days, since }: { days: number; since: string }) {
  return <span className="stay"><Icon name="calendar" /><b>{days} {days === 1 ? 'day' : 'days'}</b> since {since}</span>;
}

export interface PatientCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  animal: { tag: string; aid: string; species: string; site: string; image: string };
  /** What this stage shows: visit type and record, condition and stay, discharge, necropsy. */
  facts: ReactNode;
  /** Reject and Admit, Revert, Discharge. */
  actions?: ReactNode;
  /** The reason and who asked; shown when opened. */
  reason?: ReactNode;
  reasonLabel?: string;
}
/** One patient row for every hospital stage (DD-016). */
export function PatientCard({ animal, facts, actions, reason, reasonLabel = 'Reason', className, ...rest }: PatientCardProps) {
  return (
    <article className={cx('patient', className)} {...rest}>
      <div className="patient__main">
        <div className="patient__animal"><img src={animal.image} alt="" /><span className="patient__id"><b>Ear tag {animal.tag}</b><span>{animal.species}</span><span>AID {animal.aid} · {animal.site}</span></span></div>
        <div className="patient__facts">{facts}</div>
        {actions && <div className="patient__actions">{actions}</div>}
      </div>
      {reason && <details className="patient__more"><summary>{reasonLabel} <Icon name="chevron-down" /></summary><div>{reason}</div></details>}
    </article>
  );
}

export interface ListGroupProps extends Omit<HTMLAttributes<HTMLDetailsElement>, 'title'> {
  title: string;
  subtitle?: string;
  image?: string;
  count: number;
  countLabel?: string;
  open?: boolean;
  children: ReactNode;
}
/** A title and a count that open to their rows (DD-016). */
export function ListGroup({ title, subtitle, image, count, countLabel = 'animals', open, className, children, ...rest }: ListGroupProps) {
  return (
    <details className={cx('list-group', className)} open={open} {...rest}>
      <summary>{image && <img src={image} alt="" />}<span className="list-group__title"><b>{title}</b>{subtitle && <i>{subtitle}</i>}</span><span className="list-group__count">{count} {countLabel}</span><Icon name="chevron-down" /></summary>
      <div className="list-group__body">{children}</div>
    </details>
  );
}
