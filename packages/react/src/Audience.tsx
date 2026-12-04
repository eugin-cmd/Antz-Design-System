import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface AudienceMember { name: string; detail?: string; image?: string; initials?: string }
export interface AudienceGroupProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** "Sites 23 · Roles 3", "Users 12". */
  title: string;
  /** The first few to show. */
  members: AudienceMember[];
  /** How many more beyond those shown. */
  more?: number;
  moreLabel?: string;
  onAdd?(): void;
  addLabel?: string;
  onRemove?(member: AudienceMember): void;
  onMore?(): void;
}
/** One group of an audience: a few members with remove, then "+N more". */
export function AudienceGroup({ title, members, more = 0, moreLabel = 'more', onAdd, addLabel, onRemove, onMore, className, ...rest }: AudienceGroupProps) {
  return (
    <section className={cx('audience__group', className)} aria-label={title} {...rest}>
      <div className="audience__head"><span>{title}</span>{onAdd && <button type="button" className="icon-btn icon-btn--ghost icon-btn--sm" aria-label={addLabel ?? `Add to ${title}`} onClick={onAdd}><Icon name="plus" /></button>}</div>
      <ul className="audience__list">{members.map((m) => (
        <li key={m.name} className="audience__item">
          {m.image ? <img src={m.image} alt="" /> : <span className="avatar avatar--sm">{m.initials}</span>}
          <span><b>{m.name}</b>{m.detail && <small>{m.detail}</small>}</span>
          <button type="button" className="icon-btn icon-btn--ghost icon-btn--sm" aria-label={`Remove ${m.name}`} onClick={() => onRemove?.(m)}><Icon name="x" /></button>
        </li>))}</ul>
      {more > 0 && <button type="button" className="audience__more" onClick={onMore}>+{more} {moreLabel}</button>}
    </section>
  );
}
/** Who will see something: AudienceGroups. */
export function Audience({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('audience', className)} {...rest}>{children}</div>;
}

export interface PickGroupProps extends Omit<HTMLAttributes<HTMLDetailsElement>, 'title'> {
  title: string;
  /** How many are ticked (shown in the summary). */
  selected: number;
  total: number;
  onSelectAll(all: boolean): void;
  open?: boolean;
  /** The search field, if any. */
  search?: ReactNode;
  /** CheckRows. */
  children: ReactNode;
}
/** A collapsible section of a picker, with its own search and Select all. */
export function PickGroup({ title, selected, total, onSelectAll, open, search, className, children, ...rest }: PickGroupProps) {
  const id = useId(); const all = total > 0 && selected === total;
  return (
    <details className={cx('pick-group', className)} open={open} {...rest}>
      <summary>{title} <small>{selected ? `${selected} selected` : ''}</small></summary>
      <div className="pick-group__body" id={id}>
        <div className="pick-group__tools">{search}<button type="button" className="btn btn--text btn--sm" aria-pressed={all} onClick={() => onSelectAll(!all)}>{all ? 'Clear all' : 'Select all'}</button></div>
        {children}
      </div>
    </details>
  );
}

export interface AudienceSummaryProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** "Announcement sent to" */
  label?: string;
  counts: { label: string; value: number | string }[];
  /** Opens the full recipient list. */
  href?: string;
  onOpen?(): void;
}
/** Who something went to, read-only, as counts; opens the full list. */
export function AudienceSummary({ label = 'Announcement sent to', counts, href, onOpen, className, ...rest }: AudienceSummaryProps) {
  const inner = <><span><small>{label}</small><span className="audience-summary__counts">{counts.map((c) => <span key={c.label}>{c.label} <b>{c.value}</b></span>)}</span></span><Icon name="chevron-right" /></>;
  return href
    ? <a className={cx('audience-summary', className)} href={href} onClick={onOpen} {...rest}>{inner}</a>
    : <button type="button" className={cx('audience-summary', className)} onClick={onOpen} {...(rest as HTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
}
