import { forwardRef, type SVGProps } from 'react';
import { ICONS, type AntzIconName } from './icons';
import { cx } from './cx';

export type { AntzIconName };
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
  /** An icon from the Antz UI set (the same drawings as the docs and prototypes). */
  name: AntzIconName;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Give a label only when the icon means something on its own; otherwise it is hidden from screen readers. */
  label?: string;
}

/** An Antz UI icon, drawn inline (no sprite needed). Classes: .icon, .icon--xs|sm|lg. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon({ name, size = 'md', label, className, ...rest }, ref) {
  const icon = ICONS[name];
  return (
    <svg ref={ref} className={cx('icon', size !== 'md' && `icon--${size}`, className)} viewBox={icon.viewBox}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      dangerouslySetInnerHTML={{ __html: icon.body }} {...rest} />
  );
});
