import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export type TagPriority = 'none' | 'normal' | 'high' | 'critical';
const MARK: Record<TagPriority, string> = { none: '', normal: '!', high: '!!', critical: '!!!' };

export interface TagChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  label: string;
  /** DD-009: the priority picker's scale. High is amber (caution), critical is red (danger). */
  priority?: TagPriority;
  /** A private tag: the arrow shape and a lock. */
  isPrivate?: boolean;
}

/** A label people apply to records (DD-009). */
export const TagChip = forwardRef<HTMLButtonElement, TagChipProps>(function TagChip(
  { label, priority = 'none', isPrivate, type = 'button', className, ...rest }, ref) {
  const said = [isPrivate && 'private tag', priority !== 'none' && `${priority} priority`].filter(Boolean).join(', ');
  return (
    <button ref={ref} type={type} className={cx('tag-chip', isPrivate && 'tag-chip--private', priority !== 'none' && `tag-chip--${priority}`, className)} {...rest}>
      {isPrivate && <span className="tag-chip__lock" aria-hidden="true"><Icon name="lock" /></span>}
      {priority !== 'none' && <span className="tag-chip__mark" aria-hidden="true">{MARK[priority]}</span>}
      <span className="tag-chip__label">{label}</span>
      {said && <span className="sr-only">, {said}</span>}
    </button>
  );
});
