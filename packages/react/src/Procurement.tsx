import { Icon } from './Icon';

/** ₹ with Indian grouping; the minus goes before the symbol (−₹53,943) (DD-025). */
export function formatINR(n: number): string {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  let out = s;
  if (s.length > 3) {
    let head = s.slice(0, -3); const parts: string[] = [];
    while (head.length > 2) { parts.unshift(head.slice(-2)); head = head.slice(0, -2); }
    if (head) parts.unshift(head);
    out = parts.join(',') + ',' + s.slice(-3);
  }
  return (neg ? '−' : '') + '₹' + out;
}

/** An amount, tabular, with an optional sub-line such as GST. */
export function Money({ value, sub }: { value: number; sub?: string }) {
  return <span className="money"><b>{formatINR(value)}</b>{sub && <small>{sub}</small>}</span>;
}

export interface BillLine { item: string; category?: string; quantity: number; unit: string; rate: number; gst: number }
/** Items with quantity, rate, tax and amount; subtotal, GST and total (DD-025). */
export function BillLines({ lines }: { lines: BillLine[] }) {
  const sub = lines.reduce((t, l) => t + l.quantity * l.rate, 0);
  const tax = lines.reduce((t, l) => t + (l.quantity * l.rate * l.gst) / 100, 0);
  return (
    <div className="bill-lines" role="region" aria-label="Bill lines" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Item</th><th scope="col">Quantity</th><th scope="col">Rate</th><th scope="col">GST</th><th scope="col">Amount</th></tr></thead>
        <tbody>{lines.map((l) => <tr key={l.item}><th scope="row">{l.item}{l.category && <small>{l.category}</small>}</th><td>{l.quantity} {l.unit}</td><td>{formatINR(l.rate)}</td><td>{l.gst}%</td><td>{formatINR(l.quantity * l.rate)}</td></tr>)}</tbody>
        <tfoot>
          <tr><th scope="row" colSpan={4}>Subtotal</th><td>{formatINR(sub)}</td></tr>
          <tr><th scope="row" colSpan={4}>GST (CGST + SGST)</th><td>{formatINR(tax)}</td></tr>
          <tr><th scope="row" colSpan={4}>Total</th><td>{formatINR(sub + tax)}</td></tr>
        </tfoot>
      </table>
    </div>
  );
}

export interface AmountRow { name: string; note?: string; value: number }
/** What we pay: the bill, what is taken off, and To pay (DD-025). */
export function AmountStack({ rows }: { rows: AmountRow[] }) {
  const total = rows.reduce((t, r) => t + r.value, 0);
  return (
    <ul className="amount-stack" aria-label="What we pay">
      {rows.map((r) => <li key={r.name}><span>{r.name}{r.note && <small>{r.note}</small>}</span><Money value={r.value} /></li>)}
      <li className="amount-stack__total"><span>To pay</span><Money value={total} /></li>
    </ul>
  );
}

/** Three-way match: PO, receipt and bill (DD-025). */
export function Match({ ok, difference }: { ok: boolean; difference?: string }) {
  return ok
    ? <span className="match match--ok"><Icon name="check" />Matches PO · receipt · bill</span>
    : <span className="match match--off"><Icon name="alert" />Doesn’t match{difference && <small> {difference}</small>}</span>;
}

/** How far into the payment term, and how late, in words (DD-025). */
export function Ageing({ day, term }: { day: number; term: number }) {
  const late = day > term;
  return (
    <div className={`ageing${late ? ' ageing--late' : ''}`}>
      <b>Day {day} of {term}</b>
      <span className="meter" role="img" aria-label={`Day ${day} of a ${term}-day term`}><i style={{ ['--v' as string]: Math.min(1, day / (term * 2)).toFixed(2) }} /></span>
      <small><Icon name={late ? 'alert' : 'clock'} />{late ? `${day - term} days overdue` : `${term - day} days left`}</small>
    </div>
  );
}

export interface Vendor { initials: string; name: string; msme?: boolean; detail: string }
/** Vendors with MSME and GST flags and open contracts (DD-025). */
export function VendorPick({ vendors, selected, onSelect }: { vendors: Vendor[]; selected?: string; onSelect?(name: string): void }) {
  return (
    <div className="vendor-pick">
      <label className="search"><Icon name="search" /><input type="search" placeholder="Search vendors" aria-label="Search vendors" /></label>
      <ul role="listbox" aria-label="Vendors" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', margin: 0, padding: 0, listStyle: 'none' }}>
        {vendors.map((v) => (
          <li key={v.name}><button type="button" role="option" aria-selected={v.name === selected} onClick={() => onSelect?.(v.name)}>
            <span className="avatar avatar--sm">{v.initials}</span>
            <span><b>{v.name}{v.msme && <> <span className="status status--plain">MSME</span></>}</b>{v.detail}</span>
            {v.name === selected ? <Icon name="check" /> : null}
          </button></li>
        ))}
      </ul>
    </div>
  );
}

export interface QuoteRow { item: string; quantity: string; quotes: { vendor: string; price: number; warning?: string }[] }
/** Quotes per item, lowest first; one picked per item (DD-025). */
export function QuoteGrid({ rows, picks, onPick }: { rows: QuoteRow[]; picks: number[]; onPick?(row: number, quote: number): void }) {
  const cols = Math.max(...rows.map((r) => r.quotes.length));
  return (
    <div className="quote-grid" role="region" aria-label="Quotes" tabIndex={0}>
      <table>
        <thead><tr><th scope="col">Item</th>{Array.from({ length: cols }, (_, i) => <th key={i} scope="col">{i === 0 ? 'L1 (lowest)' : `L${i + 1}`}</th>)}</tr></thead>
        <tbody>{rows.map((r, n) => (
          <tr key={r.item}><th scope="row">{r.item}<small>{r.quantity}</small></th>
            {r.quotes.map((q, i) => <td key={q.vendor}><label><input type="radio" name={`qg-${n}`} checked={picks[n] === i} aria-label={`${r.item}: ${q.vendor}, ${formatINR(q.price)} each`} onChange={() => onPick?.(n, i)} /><b>{formatINR(q.price)}</b><small>{q.vendor}</small>{q.warning && <span className="quote-grid__warn"><Icon name="alert" />{q.warning}</span>}</label></td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
