import { Icon } from './Icon';

export interface RadiologyReportProps {
  findings: { region: string; text: string }[];
  impression: string[];
  recommendations: string[];
  comparison?: string;
  limitations?: string;
  template?: string;
  disclaimer?: string;
  /** Edit the findings as text fields. */
  editing?: boolean;
  onFinding?(region: string, text: string): void;
}
/** A structured imaging report: findings by region, numbered impression and recommendations, a disclaimer (DD-029). */
export function RadiologyReport({ findings, impression, recommendations, comparison, limitations, template, disclaimer = 'Added automatically: this report is for the attending veterinarian and is read with the clinical record.', editing, onFinding }: RadiologyReportProps) {
  return (
    <div className="report">
      {template && <span className="chip report__template"><Icon name="file" />Template: {template}</span>}
      <section><h4 style={{ margin: '0 0 var(--space-2)' }}>Findings</h4>
        <dl className="report__findings">{findings.map((f, i) => [
          <dt key={f.region + 't'}>{editing ? <label htmlFor={`rr-${i}`}>{f.region}</label> : f.region}</dt>,
          <dd key={f.region + 'd'}>{editing ? <textarea className="textarea" id={`rr-${i}`} rows={2} defaultValue={f.text} onChange={(e) => onFinding?.(f.region, e.target.value)} /> : f.text}</dd>,
        ])}</dl>
      </section>
      {comparison && <section><h4 style={{ margin: '0 0 var(--space-1)' }}>Comparison</h4><p className="t-small" style={{ margin: 0 }}>{comparison}</p></section>}
      {limitations && <section><h4 style={{ margin: '0 0 var(--space-1)' }}>Limitations</h4><p className="t-small" style={{ margin: 0 }}>{limitations}</p></section>}
      <section><h4 style={{ margin: '0 0 var(--space-1)' }}>Impression</h4><ol className="report__list">{impression.map((x) => <li key={x}>{x}</li>)}</ol></section>
      <section><h4 style={{ margin: '0 0 var(--space-1)' }}>Recommendations</h4><ol className="report__list">{recommendations.map((x) => <li key={x}>{x}</li>)}</ol></section>
      <p className="report__disclaimer">{disclaimer}</p>
    </div>
  );
}
