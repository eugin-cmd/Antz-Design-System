import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { Barcodes } from './Barcode';
import { cx } from './cx';

export interface ContainerRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  name: string;
  /** "2 ml" */
  volume: string;
  /** A number shows the − and + control; undefined shows Add (onAdd). */
  quantity?: number;
  onQuantityChange?(n: number): void;
  onAdd?(): void;
  /** Something at the end instead (a state badge, a menu). */
  end?: ReactNode;
  scanned?: { done: number; codes: string[] };
}

/** One container in a sample: name and volume, quantity, scan progress and codes. */
export function ContainerRow({ name, volume, quantity, onQuantityChange, onAdd, end, scanned, className, ...rest }: ContainerRowProps) {
  return (
    <div className={cx('container-row', className)} {...rest}>
      <span className="container-row__name">{name} <small>· {volume}</small></span>
      {end ?? (quantity !== undefined
        ? <span className="qty"><button type="button" className="icon-btn" aria-label={`One fewer ${name.toLowerCase()}`} onClick={() => onQuantityChange?.(Math.max(0, quantity - 1))}><Icon name="minus" /></button>
            <output aria-label={name}>{quantity}</output>
            <button type="button" className="icon-btn" aria-label={`One more ${name.toLowerCase()}`} onClick={() => onQuantityChange?.(quantity + 1)}><Icon name="plus" /></button></span>
        : <button type="button" className="btn btn--secondary btn--sm" onClick={onAdd}><Icon name="plus" />Add</button>)}
      {scanned && <div className="container-row__scan"><span>Scanned {scanned.done} of {quantity ?? scanned.codes.length}</span>{scanned.codes.length > 0 && <Barcodes codes={scanned.codes} />}</div>}
    </div>
  );
}

export interface SampleProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** "3 tests" */
  subtitle?: ReactNode;
  /** A StatusBadge. */
  state?: ReactNode;
  /** Short facts: "Tests 0/3 completed", "2 departments". */
  facts?: ReactNode[];
  titleAs?: 'h3' | 'h4' | 'h5';
  /** ContainerRows. */
  children?: ReactNode;
}

/** One sample type with its containers. */
export function Sample({ title, subtitle, state, facts, titleAs: H = 'h4', className, children, ...rest }: SampleProps) {
  const id = useId();
  return (
    <section className={cx('sample', className)} aria-labelledby={id} {...rest}>
      <div className="sample__head"><H className="sample__title" id={id}><b>{title}</b>{subtitle && <small>{subtitle}</small>}</H>{state}</div>
      {facts && facts.length > 0 && <p className="sample__facts">{facts.map((f, i) => <span key={i}>{f}</span>)}</p>}
      {children}
    </section>
  );
}
