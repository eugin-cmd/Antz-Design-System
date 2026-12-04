import type { HTMLAttributes } from 'react';
import { cx } from './cx';

export interface SelectionBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  count: number;
  /** The action: "Add tests". Off while nothing is picked. */
  actionLabel: string;
  onAction(): void;
  /** Opens the picked list. */
  onShowSelected?(): void;
}

/** Pinned under a multi-select list: how many are picked, and the action. */
export function SelectionBar({ count, actionLabel, onAction, onShowSelected, className, ...rest }: SelectionBarProps) {
  return (
    <div className={cx('selection-bar', className)} {...rest}>
      <button type="button" className="selection-bar__count" disabled={count === 0} onClick={onShowSelected}>{count} selected</button>
      <button type="button" className="btn btn--primary" disabled={count === 0} onClick={onAction}>{actionLabel}</button>
    </div>
  );
}
