import type { HTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface RecordSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** "8 parameters monitored" */
  meta?: string;
  /** Where View all goes; omit for no link. */
  href?: string;
  linkLabel?: string;
  children: ReactNode;
}
/** A section of a patient record: a card with a title, a count and View all (DD-017). */
export function RecordSection({ title, meta, href, linkLabel = 'View all', className, children, ...rest }: RecordSectionProps) {
  return (
    <section className={cx('record-section', className)} {...rest}>
      <div className="section-head"><span><b>{title}</b>{meta && <small>{meta}</small>}</span>{href && <a href={href}>{linkLabel} <Icon name="chevron-right" /></a>}</div>
      {children}
    </section>
  );
}

/** A row that scrolls sideways (vitals, precautions). */
export function ScrollRow({ label, children, className, ...rest }: HTMLAttributes<HTMLUListElement> & { label: string }) {
  return <ul className={cx('scroll-row', className)} aria-label={label} {...rest}>{children}</ul>;
}

export interface VitalTileProps extends HTMLAttributes<HTMLElement> {
  label: string;
  value: string | number;
  unit?: string;
  /** "Today", "1h ago" */
  when: string;
  /** Recent readings, oldest first; drawn as bars or a line. */
  readings: number[];
  trend?: 'bars' | 'line';
  href?: string;
}
/** One vital sign: the latest reading and a tiny trend (DD-017). */
export function VitalTile({ label, value, unit, when, readings, trend = 'bars', href, className, ...rest }: VitalTileProps) {
  const lo = Math.min(...readings), hi = Math.max(...readings), span = hi - lo || 1;
  const norm = readings.map((r) => 0.15 + 0.85 * (r - lo) / span);
  const shape = trend === 'bars'
    ? <span className="vital__trend vital__bars" aria-hidden="true">{norm.map((v, i) => <i key={i} style={{ ['--v' as string]: v.toFixed(2) }} />)}</span>
    : <svg className="vital__trend" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points={norm.map((v, i) => `${(i * 100) / Math.max(1, norm.length - 1)},${(32 - v * 30).toFixed(1)}`).join(' ')} /></svg>;
  const body = (<>
    <span className="vital__label">{label}{href && <Icon name="chevron-right" />}</span>
    {shape}
    <span className="vital__when">{when}</span>
    <b className="vital__value">{value}{unit && <small>{unit}</small>}</b>
  </>);
  return href
    ? <a className={cx('vital', className)} href={href} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>{body}</a>
    : <div className={cx('vital', className)} {...(rest as HTMLAttributes<HTMLDivElement>)}>{body}</div>;
}

export type SeverityLevel = 'mild' | 'moderate' | 'severe';
const SEV: Record<SeverityLevel, string> = { mild: 'Mild', moderate: 'Moderate', severe: 'Severe' };
/** One scale for symptoms: Mild (neutral), Moderate (caution), Severe (danger) (DD-017). */
export function Severity({ level }: { level: SeverityLevel }) {
  return <span className={cx('severity', level !== 'mild' && `severity--${level}`)}>{SEV[level]}</span>;
}

export interface FindingProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  /** "Day 6 · Improving from Severe" */
  course?: ReactNode;
  /** A severity, or for assessments a plain word (Tentative, Guarded). */
  severity?: SeverityLevel;
  word?: string;
}
/** A symptom or an assessment: its course in words, then its severity or a plain word (DD-017). */
export function Finding({ name, course, severity, word, className, ...rest }: FindingProps) {
  return (
    <div className={cx('finding', className)} {...rest}>
      <span className="finding__text">{name}{course && <small>{course}</small>}</span>
      {severity ? <Severity level={severity} /> : word ? <span className="finding__word">{word}</span> : null}
    </div>
  );
}

export interface MedicationCourseProps extends HTMLAttributes<HTMLElement> {
  medicine: string;
  /** "2 times a day · 2 doses" */
  frequency: string;
  doses: { time: string; amount: string }[];
  /** Show this many dose times, then "+N more". */
  showDoses?: number;
  day?: number;
  days?: number;
  from: string;
  to: string;
  controlled?: boolean;
  route?: string;
  note?: string;
  href?: string;
}
/** A medication course: how often, dose times, the day of the course and its dates (DD-017). */
export function MedicationCourse({ medicine, frequency, doses, showDoses = 3, day, days, from, to, controlled, route, note, href, className, ...rest }: MedicationCourseProps) {
  const shown = doses.slice(0, showDoses), more = doses.length - shown.length;
  return (
    <article className={cx('course', className)} {...rest}>
      <div className="course__head">
        <span className="course__name"><b>{medicine}{controlled && <span className="status status--overline">Controlled</span>}</b>{frequency}</span>
        {href && <a className="icon-btn icon-btn--ghost icon-btn--sm" href={href} aria-label={`Open ${medicine}`}><Icon name="chevron-right" /></a>}
      </div>
      <ul className="dose-times" aria-label="Dose times">
        {shown.map((d, i) => <li key={i}><span>{d.time}</span><b>{d.amount}</b></li>)}
        {more > 0 && <li className="dose-times__more">+{more} more</li>}
      </ul>
      <div className="course__foot">
        {day && days ? <><span>Day <b>{day}</b> of {days}</span><span className="meter" role="img" aria-label={`Day ${day} of ${days}`}><i style={{ ['--v' as string]: (day / days).toFixed(2) }} /></span></> : null}
        <span>{!(day && days) && <Icon name="calendar" />}{from} → {to}</span>
      </div>
      {(route || note) && <div className="course__note">{note && <span><Icon name="info" />{note}</span>}{route && <span>Route <b>{route}</b></span>}</div>}
    </article>
  );
}

export interface PrecautionCardProps extends HTMLAttributes<HTMLElement> {
  medicine: string;
  generic?: string;
  /** "MED-11876/24 · Stopped · 21 Mar 2024" */
  by: string;
  reason?: string;
}
/** A medicine that caused an adverse effect, to avoid (DD-017). */
export function PrecautionCard({ medicine, generic, by, reason = 'Caused an adverse effect', className, ...rest }: PrecautionCardProps) {
  return (
    <article className={cx('precaution', className)} {...rest}>
      <span className="precaution__head">{reason}<span className="precaution__avoid"><Icon name="alert" />Avoid</span></span>
      <span className="precaution__name"><b>{medicine}</b>{generic}</span>
      <span className="precaution__by">{by}</span>
    </article>
  );
}
