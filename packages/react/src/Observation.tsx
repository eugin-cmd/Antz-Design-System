import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Icon } from './Icon';
import type { TagPriority } from './TagChip';
import { cx } from './cx';

const MARKS = { normal: '!', high: '!!', critical: '!!!' } as const;
export interface ObservationProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  title: ReactNode;
  titleAs?: 'h2' | 'h3' | 'h4' | 'h5';
  /** Shown text ("03 Sep") and the machine date ("2026-09-03"). */
  date: string;
  dateTime?: string;
  priority?: Exclude<TagPriority, 'none'>;
  image: string;
  imageAlt: string;
  /** The animal or place the note is about, and how many more. */
  subject: { id: ReactNode; name: ReactNode; image?: string; href?: string; more?: number };
  tags?: string[];
  text: ReactNode;
  author: { name: string; initials: string };
  likes?: number;
  comments?: number;
  onLike?: MouseEventHandler<HTMLButtonElement>;
  onComments?: MouseEventHandler<HTMLButtonElement>;
}

/** An observation note on a phone home (DD-011). CSS: .observation; several in .observations */
export function Observation({ title, titleAs: H = 'h3', date, dateTime, priority, image, imageAlt, subject, tags = [], text, author, likes = 0, comments = 0, onLike, onComments, className, ...rest }: ObservationProps) {
  const who = <>{subject.image && <img src={subject.image} alt="" />}<span><b>{subject.id}</b><small>{subject.name}</small></span>
    {subject.more ? <span className="observation__more">+{subject.more}<span className="sr-only"> more animals</span></span> : null}</>;
  return (
    <article className={cx('observation', priority && `observation--${priority}`, className)} {...rest}>
      <div className="observation__media">
        <img src={image} alt={imageAlt} />
        {priority && <span className="observation__prio"><span aria-hidden="true">{MARKS[priority]}</span><span className="sr-only">{priority[0].toUpperCase() + priority.slice(1)} priority</span></span>}
        {subject.href ? <a className="observation__subject" href={subject.href}>{who}</a> : <span className="observation__subject">{who}</span>}
      </div>
      <div className="observation__body">
        <div className="observation__head"><H className="observation__title">{title}</H><time className="observation__date" dateTime={dateTime}>{date}</time></div>
        {tags.length > 0 && <ul className="observation__tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>}
        <p className="observation__text">{text}</p>
      </div>
      <div className="observation__foot">
        <span className="observation__by"><span className="avatar avatar--sm">{author.initials}</span><span>{author.name}</span></span>
        <button type="button" className="btn btn--ghost btn--sm" aria-label={`Like, ${likes} likes`} onClick={onLike}><Icon name="heart" />{likes}</button>
        <button type="button" className="btn btn--ghost btn--sm" aria-label={`Comments, ${comments}`} onClick={onComments}><Icon name="chat" />{comments}</button>
      </div>
    </article>
  );
}
