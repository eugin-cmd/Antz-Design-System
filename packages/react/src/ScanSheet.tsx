import type { HTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface ScanSlot { code?: string }
export interface ScanSheetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What is being scanned: group and item ("Whole blood", "Blood culture bottle · 10 ml"). */
  group?: string;
  item: string;
  /** One per container or package; a code means it is done. */
  slots: ScanSlot[];
  /** "container" or "package": used in labels. */
  noun?: string;
  /** Typed entry for a slot (always offered: cameras fail in poor light). */
  onEdit?(index: number): void;
  /** The camera feed (a <video>), when the app has one. */
  camera?: ReactNode;
  status?: string;
}

/** The scanning view and its slots, for a dialog (a bottom sheet on phones). */
export function ScanSheet({ group, item, slots, noun = 'container', onEdit, camera, status = 'Scanning for a barcode…', className, ...rest }: ScanSheetProps) {
  const current = slots.findIndex((s) => !s.code);
  return (
    <div className={cx('scan', className)} {...rest}>
      <div className="scan__view" role="img" aria-label="Camera view">{camera}<span className="scan__corners" aria-hidden="true" /><span className="scan__status"><Icon name="scan" />{status}</span></div>
      <p className="scan__target">{group && <small>{group}</small>}<b>{item}</b></p>
      <ol className="scan__slots" aria-label={`${noun[0].toUpperCase()}${noun.slice(1)}s`}>
        {slots.map((s, i) => (
          <li key={i} className={cx('scan-slot', s.code && 'is-done', i === current && 'is-current')}>
            <span className="scan-slot__n">{i + 1}</span>
            <span className="scan-slot__text">{s.code ? <>Scanned<b>{s.code}</b></> : `Scan ${noun} ${i + 1}`}</span>
            <button type="button" className="icon-btn icon-btn--ghost icon-btn--sm" aria-label={s.code ? `Edit code for ${noun} ${i + 1}` : `Type the code for ${noun} ${i + 1}`} onClick={() => onEdit?.(i)}><Icon name="pencil" /></button>
          </li>
        ))}
      </ol>
    </div>
  );
}
