import type { FormEvent, HTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface PlaceProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> { name: string; address?: string; href?: string }
/** A shared location as a card: name and address (the phone's own sharing picks it; no map). */
export function Place({ name, address, href, className, ...rest }: PlaceProps) {
  const inner = <><Icon name="pin" /><span><b>{name}</b>{address && <small>{address}</small>}</span></>;
  return href ? <a className={cx('place', className)} href={href} {...rest}>{inner}</a> : <span className={cx('place', className)} {...rest}>{inner}</span>;
}

export interface CommentProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  author: { name: string; initials: string; avatar?: ReactNode };
  /** Shown time ("12:30") and machine time. */
  time: string;
  dateTime?: string;
  text?: ReactNode;
  /** Photos, a Place, or other attachments. */
  attachments?: ReactNode;
  reply?: boolean;
  onReply?(): void;
  /** The menu button (edit, delete). */
  menu?: ReactNode;
}
/** One comment: who and when, the text, attachments, Reply and a menu. */
export function Comment({ author, time, dateTime, text, attachments, reply, onReply, menu, className, ...rest }: CommentProps) {
  return (
    <article className={cx('comment', reply && 'comment--reply', className)} {...rest}>
      {author.avatar ?? <span className="avatar avatar--sm">{author.initials}</span>}
      <div className="comment__body">
        <div className="comment__head"><b>{author.name}</b><time dateTime={dateTime}>{time}</time></div>
        {text && <p className="comment__text">{text}</p>}
        {attachments}
        <button type="button" className="comment__reply" onClick={onReply}>Reply</button>
      </div>
      {menu ?? <span />}
    </article>
  );
}

export interface CommentsProps extends HTMLAttributes<HTMLDivElement> {
  /** Groups by day: [{ day: 'Today', comments: <>…</> }]. */
  days: { day: string; comments: ReactNode }[];
}
/** A comment thread with date dividers. */
export function Comments({ days, className, ...rest }: CommentsProps) {
  return <div className={cx('comments', className)} aria-label="Comments" {...rest}>{days.map((d) => <div key={d.day} style={{ display: 'contents' }}><p className="comments__day">{d.day}</p>{d.comments}</div>)}</div>;
}

export interface ComposerProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onChange'> {
  value: string;
  onChange(value: string): void;
  onSend(value: string): void;
  onAttach?(): void;
  /** Photos waiting to be sent. */
  queue?: { src: string; alt: string }[];
  onRemove?(index: number): void;
  placeholder?: string;
}
/** The comment box, pinned to the foot of the page: attach, write, send. */
export function Composer({ value, onChange, onSend, onAttach, queue = [], onRemove, placeholder = 'Add a comment…', className, ...rest }: ComposerProps) {
  const send = (e: FormEvent) => { e.preventDefault(); if (value.trim() || queue.length) onSend(value); };
  return (
    <form className={cx('composer', className)} aria-label="Add a comment" onSubmit={send} {...rest}>
      {queue.length > 0 && <ul className="composer__queue" aria-label="Photos to send">{queue.map((q, i) => <li key={i}><img src={q.src} alt={q.alt} /><button type="button" className="icon-btn" aria-label={`Remove photo ${i + 1}`} onClick={() => onRemove?.(i)}><Icon name="x" /></button></li>)}</ul>}
      <div className="composer__row">
        <button type="button" className="icon-btn icon-btn--ghost" aria-label="Attach" onClick={onAttach}><Icon name="clip" /></button>
        <textarea className="composer__input" rows={1} aria-label="Comment" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="submit" className="icon-btn icon-btn--solid" aria-label="Send"><Icon name="send" /></button>
      </div>
    </form>
  );
}
