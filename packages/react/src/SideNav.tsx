import type { MouseEventHandler, ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface SideNavLink {
  label: string;
  href: string;
  icon?: AntzIconName;
  /** A number at the end of the row (unread, waiting). */
  count?: number;
  /** 'danger' for a count that needs attention; otherwise neutral. */
  countTone?: 'neutral' | 'danger';
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}
/** A thin line between groups of links. */
export interface SideNavSeparator { separator: true }
export type SideNavItem = SideNavLink | SideNavSeparator;

export interface SideNavProps {
  /** The accessible name of the navigation, e.g. "Main". */
  label: string;
  items: SideNavItem[];
  /** The href of the page being shown. It gets the soft tint, the accent text and aria-current="page". */
  current?: string;
  /** 'light' (default) or 'deep' green. Use one treatment per product. */
  tone?: 'light' | 'deep';
  /** Optional product mark and name above the links. */
  brand?: ReactNode;
  className?: string;
}

/** The side nav: a product's main areas, one link each. Classes: .sidenav, .sidenav--deep, .sidenav__brand, .sidenav__item, .sidenav__sep (Navigation page).
    The current page is marked by the component; never restyle it. It has no nested items: a module's own pages go in the module panel or the navigation drawer. */
export function SideNav({ label, items, current, tone = 'light', brand, className }: SideNavProps): ReactNode {
  return (
    <nav className={cx('sidenav', tone === 'deep' && 'sidenav--deep', className)} aria-label={label}>
      {brand != null && <div className="sidenav__brand">{brand}</div>}
      {items.map((it, i) => 'separator' in it
        ? <div key={`sep-${i}`} className="sidenav__sep" />
        : (
          <a key={it.href} className="sidenav__item" href={it.href} onClick={it.onClick} aria-current={it.href === current ? 'page' : undefined}>
            {it.icon && <Icon name={it.icon} />}
            {it.label}
            {it.count != null && <span className={cx('count', it.countTone === 'danger' && 'count--danger')}>{it.count}</span>}
          </a>
        ))}
    </nav>
  );
}
