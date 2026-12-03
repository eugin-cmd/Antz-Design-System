import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

export type StatTone = 'caution' | 'danger' | 'success' | 'warning';
export interface StatProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The formatted figure: "2,411", "₹62,500". */
  value: ReactNode;
  label: ReactNode;
  /** plain (default), glass (on photos), tone (a status colour), chart (a big figure with something below). */
  surface?: 'plain' | 'glass' | 'tone' | 'chart';
  /** With surface 'tone'. */
  tone?: StatTone;
  /** With surface 'tone': a line under the figure ("Waiting to be admitted"). */
  caption?: ReactNode;
  /** Plain surface only. */
  size?: 'md' | 'lg' | 'hero';
  /** Plain surface only: the figure in the accent colour. */
  accent?: boolean;
  /** Chart surface: what sits below (a chart, a status badge, a note). */
  children?: ReactNode;
}

/** One figure with its label (RFC-004). Spec draft: specs/components/stat.md */
export function Stat({ value, label, surface = 'plain', tone = 'caution', caption, size = 'md', accent, className, children, ...rest }: StatProps) {
  if (surface === 'glass') return <div className={cx('stat stat--glass', className)} {...rest}><b>{value}</b><small>{label}</small></div>;
  if (surface === 'tone') return <div className={cx('stat stat--tone', `stat--${tone}`, className)} {...rest}><small>{label}</small><b>{value}</b>{caption != null && <span>{caption}</span>}</div>;
  if (surface === 'chart') return <div className={cx('stat stat--chart', className)} {...rest}><b>{value}</b><small>{label}</small>{children}</div>;
  return (
    <div className={cx('stat', size !== 'md' && `stat--${size}`, accent && 'stat--accent', className)} {...rest}>
      <span className="stat__value">{value}</span><span className="stat__label">{label}</span>
    </div>
  );
}

export interface StatGroupItem { value: ReactNode; label: ReactNode }
export interface StatGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** row: Stats side by side (pass Stat children); panel: figures on a sunken panel with dividers; meters: glass figures on a photo. */
  setting?: 'row' | 'panel' | 'meters';
  /** For panel and meters. */
  items?: StatGroupItem[];
  /** Panel on a photo. */
  glass?: boolean;
  /** Row options. */
  boxed?: boolean;
  center?: boolean;
  wash?: 'primary' | 'calm' | 'celebrate' | 'illustrative';
  /** For row: the Stats. */
  children?: ReactNode;
}

/** Several Stats laid out together (RFC-004). Spec draft: specs/components/stat.md */
export function StatGroup({ setting = 'row', items = [], glass, boxed, center, wash, className, children, ...rest }: StatGroupProps) {
  if (setting === 'row') {
    return <div className={cx('stat-group stat-group--row', boxed && 'stat-group--boxed', center && 'stat-group--center', wash && `stat-group--wash-${wash}`, className)} {...rest}>{children}</div>;
  }
  const cell = setting === 'meters' ? 'glass-stat' : undefined;
  return (
    <div className={cx('stat-group', `stat-group--${setting}`, setting === 'panel' && glass && 'stat-group--glass', className)} {...rest}>
      {items.map((it, i) => <div key={i} className={cell}><b>{it.value}</b><small>{it.label}</small></div>)}
      {children}
    </div>
  );
}
