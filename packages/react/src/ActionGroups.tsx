import { useId, type CSSProperties, type HTMLAttributes, type MouseEventHandler } from 'react';
import { Icon, type AntzIconName } from './Icon';
import type { AntzHue } from './IconButton';
import { cx } from './cx';

export interface QuickAction { label: string; href?: string; onClick?: MouseEventHandler<HTMLElement> }
export interface ActionGroup { title: string; icon: AntzIconName; tone: AntzHue; actions: QuickAction[] }
export interface ActionGroupsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  groups: ActionGroup[];
  /** Shows only actions containing this text; groups left empty are hidden. */
  filter?: string;
  /** Heading level of each group's title. */
  headingAs?: 'h2' | 'h3' | 'h4' | 'h5';
}

/** Quick actions, grouped by module, for a dialog on phones (DD-011). CSS: .action-groups, .action-group */
export function ActionGroups({ groups, filter = '', headingAs: H = 'h3', className, ...rest }: ActionGroupsProps) {
  const id = useId();
  const q = filter.trim().toLowerCase();
  return (
    <div className={cx('action-groups', className)} {...rest}>
      {groups.map((g, gi) => {
        const actions = g.actions.filter((a) => !q || a.label.toLowerCase().includes(q));
        if (!actions.length) return null;
        const hid = `${id}-g${gi}`;
        return (
          <section key={g.title} className="action-group" aria-labelledby={hid}>
            <H className="action-group__head" id={hid}>
              <span className="tile-icon" style={{ '--c': `var(--hue-${g.tone}-ink)` } as CSSProperties}><Icon name={g.icon} /></span>{g.title}
            </H>
            <ul className="action-group__list">
              {actions.map((a) => {
                const inner = <><span>{a.label}</span><Icon name="chevron-right" /></>;
                return <li key={a.label}>{a.href
                  ? <a className="action-group__item" href={a.href} onClick={a.onClick}>{inner}</a>
                  : <button type="button" className="action-group__item" onClick={a.onClick}>{inner}</button>}</li>;
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
