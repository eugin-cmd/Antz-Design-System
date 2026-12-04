import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export interface AcknowledgementProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  text: ReactNode;
  /** "Asha Rao · 4 Dec, 09:30" */
  postedBy?: ReactNode;
  /** Acknowledge (safety and rules) or Got it (news). */
  action?: 'Acknowledge' | 'Got it';
  onAcknowledge(): void;
  /** danger for safety alerts (default), info for news. */
  tone?: 'danger' | 'info';
  icon?: AntzIconName;
  /** Heading level of the title (h2 in a modal). */
  titleAs?: 'h2' | 'h3' | 'h4';
}
/** An announcement people must acknowledge. Render it in a modal the user cannot dismiss any other way. */
export function Acknowledgement({ title, text, postedBy, action = 'Acknowledge', onAcknowledge, tone = 'danger', icon, titleAs: H = 'h2', className, ...rest }: AcknowledgementProps) {
  const id = useId();
  return (
    <div className={cx('ack', tone === 'info' && 'ack--info', className)} role="alertdialog" aria-modal="true" aria-labelledby={id} {...rest}>
      <span className="ack__mark"><Icon name={icon ?? (tone === 'info' ? 'megaphone' : 'alert')} /></span>
      <H className="ack__title" id={id}>{title}</H>
      <p className="ack__text">{text}</p>
      {postedBy && <span className="ack__by">Posted by {postedBy}</span>}
      <button type="button" className="btn btn--primary btn--lg" onClick={onAcknowledge}>{action}</button>
    </div>
  );
}
