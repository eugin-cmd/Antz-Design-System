import type { CSSProperties, HTMLAttributes, MouseEventHandler } from 'react';
import { Icon, type AntzIconName } from './Icon';
import type { AntzHue } from './IconButton';
import { cx } from './cx';

export interface LauncherModule {
  label: string;
  icon: AntzIconName;
  /** The module's colour. */
  tone: AntzHue;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}
export interface LauncherProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  modules: LauncherModule[];
  /** Square tiles (default) or rows. */
  view?: 'grid' | 'list';
  /** Shows only modules whose name contains this text. */
  filter?: string;
  label?: string;
}

/** The module sheet: every module as a tile, for a dialog on phones (DD-011). CSS: .launcher--sheet */
export function Launcher({ modules, view = 'grid', filter = '', label = 'Modules', className, ...rest }: LauncherProps) {
  const q = filter.trim().toLowerCase();
  return (
    <nav aria-label={label} className={cx('launcher launcher--sheet', view === 'list' && 'launcher--list', className)} {...rest}>
      {modules.filter((m) => !q || m.label.toLowerCase().includes(q)).map((m) => {
        const inner = <>
          <span className="tile-icon tile-icon--lg" style={{ '--c': `var(--hue-${m.tone}-ink)` } as CSSProperties}><Icon name={m.icon} /></span>
          <span>{m.label}</span>
        </>;
        return m.href
          ? <a key={m.label} className="launcher__item" href={m.href} onClick={m.onClick}>{inner}</a>
          : <button key={m.label} type="button" className="launcher__item" onClick={m.onClick}>{inner}</button>;
      })}
    </nav>
  );
}
