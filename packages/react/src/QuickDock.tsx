import type { HTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface QuickDockProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Opens the module sheet (Launcher in a dialog). */
  onModules?: () => void;
  /** Opens quick actions (ActionGroups in a dialog). */
  onQuickActions?: () => void;
  onChat?: () => void;
  /** Unread chat messages; 0 or undefined hides the count. */
  chatCount?: number;
  quickActionsLabel?: string;
  /** Show "Top" over the dock: true once the page has scrolled one screen. */
  showTop?: boolean;
  onTop?: () => void;
}

/** The launcher dock on every phone home (DD-011): Modules, Quick actions, Chat, and Top when scrolled. */
export function QuickDock({ onModules, onQuickActions, onChat, chatCount, quickActionsLabel = 'Quick actions', showTop, onTop, className, ...rest }: QuickDockProps) {
  const unread = chatCount && chatCount > 0 ? chatCount : 0;
  return (
    <nav aria-label="Home" className={cx('quick-dock quick-dock--home', className)} {...rest}>
      {showTop && <button type="button" className="btn btn--secondary btn--sm quick-dock__top" onClick={onTop}><Icon name="chevron-up" />Top</button>}
      <button type="button" className="icon-btn icon-btn--round" aria-label="Modules" onClick={onModules}><Icon name="grid" /></button>
      <button type="button" className="btn btn--secondary" onClick={onQuickActions}><Icon name="zap" />{quickActionsLabel}</button>
      <span className="has-count">
        <button type="button" className="icon-btn icon-btn--round" aria-label={unread ? `Chat, ${unread} unread` : 'Chat'} onClick={onChat}><Icon name="chat" /></button>
        {unread > 0 && <span className="count count--danger" aria-hidden="true">{unread}</span>}
      </span>
    </nav>
  );
}
