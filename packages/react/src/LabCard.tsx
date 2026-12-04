import type { HTMLAttributes, ReactNode } from 'react';
import type { TagPriority } from './TagChip';
import { cx } from './cx';

const MARKS = { normal: '!', high: '!!', critical: '!!!' } as const;
export interface LabCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** The type above the ID: "Clinical", "Self drop". */
  kind: ReactNode;
  /** The ID or name: "LT11-00023". */
  title: ReactNode;
  /** Who, where and when. */
  meta?: ReactNode;
  priority?: Exclude<TagPriority, 'none'>;
  /** Instead of priority marks: an icon tile (packages, sampling points). */
  lead?: ReactNode;
  /** The state badge and menu. */
  end?: ReactNode;
  /** The animal or sampling point: an image or tile, then lines. */
  subject?: { media: ReactNode; title: ReactNode; detail?: ReactNode };
  /** Progress or facts along the foot. */
  foot?: ReactNode;
  children?: ReactNode;
}

/** A request, a package or a sampling point in a list. */
export function LabCard({ kind, title, meta, priority, lead, end, subject, foot, className, children, ...rest }: LabCardProps) {
  return (
    <article className={cx('lab-card', priority && `lab-card--${priority}`, className)} {...rest}>
      <div className="lab-card__head">
        {priority ? <span className="lab-card__prio"><span aria-hidden="true">{MARKS[priority]}</span><span className="sr-only">{priority[0].toUpperCase() + priority.slice(1)} priority</span></span> : lead}
        <span className="lab-card__id"><small>{kind}</small><b>{title}</b></span>
        {end && <span className="lab-card__end">{end}</span>}
        {meta && <p className="lab-card__meta">{meta}</p>}
      </div>
      {subject && <div className="lab-card__subject">{subject.media}<div><b>{subject.title}</b>{subject.detail && <span>{subject.detail}</span>}</div></div>}
      {children}
      {foot && <div className="lab-card__foot">{foot}</div>}
    </article>
  );
}
