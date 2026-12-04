import type { HTMLAttributes } from 'react';
import { cx } from './cx';

/** A sample, container or package code, in tabular figures. */
export function Barcode({ code, className, ...rest }: { code: string } & Omit<HTMLAttributes<HTMLLIElement>, 'children'>) {
  return <li className={cx('barcode', className)} {...rest}>{code}</li>;
}
/** Several codes. */
export function Barcodes({ codes, className, ...rest }: { codes: string[] } & Omit<HTMLAttributes<HTMLUListElement>, 'children'>) {
  return <ul className={cx('barcodes', className)} {...rest}>{codes.map((c) => <Barcode key={c} code={c} />)}</ul>;
}
