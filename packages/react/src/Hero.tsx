import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type HeroSetting = 'photo' | 'band' | 'split' | 'sheet' | 'record' | 'entity' | 'row' | 'lg';
export type HeroTone = 'lagoon' | 'navy' | 'ink' | 'wine' | 'bronze' | 'maroon' | 'deep' | 'petrol';
export interface HeroFigure { value: ReactNode; label: ReactNode; icon?: AntzIconName; danger?: boolean }

export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  setting: HeroSetting;
  title: ReactNode;
  /** The heading level: h2 by default (h1 for the page's main heading). */
  titleAs?: 'h1' | 'h2' | 'h3' | 'h4';
  /** Text gives the standard overline; an element (e.g. a glass StatusBadge) is placed as given. */
  overline?: ReactNode;
  subtitle?: ReactNode;
  /** Photo and split: the background photo (decorative). */
  image?: string;
  /** Photo options. */
  variant?: 'default' | 'site' | 'foot' | 'banner' | 'app';
  /** Band: the module tone (lagoon by default). */
  tone?: HeroTone;
  /** App photo hero: the back link in the top bar. */
  back?: { label: string; href: string };
  /** App photo hero: the action at the end of the top bar (e.g. an IconButton). */
  barEnd?: ReactNode;
  /** Glass figures (photo, lg), plain figures (record, entity, row). */
  figures?: HeroFigure[];
  /** Photo foot: spread the figures across the width. */
  spread?: boolean;
  /** Photo foot: the bar along the bottom. */
  foot?: { icon?: AntzIconName; text: ReactNode; link: { label: string; href: string } };
  /** Band: the one big figure, its caption, the open link and the action. */
  figure?: { value: ReactNode; caption?: ReactNode };
  open?: { label: string; href: string };
  /** Entity: the avatar icon; Large: the art icon. */
  icon?: AntzIconName;
  /** Entity: the meta line under the subtitle. */
  meta?: ReactNode;
  /** Entity and band: actions (buttons). */
  actions?: ReactNode;
  /** Anything else, placed where the setting expects it (a tag strip, a contact, a period picker, a party). */
  children?: ReactNode;
}

/** The big header of a page, sheet or record (RFC-003). One per page. Spec draft: specs/components/hero.md */
export function Hero(props: HeroProps) {
  const { setting, title, titleAs = 'h2', overline, subtitle, image, variant = 'default', tone, back, barEnd, figures = [], spread, foot, figure, open,
    icon, meta, actions, className, children, ...rest } = props;
  const T = titleAs;
  const cls = cx('hero', `hero--${setting}`, setting === 'photo' && variant !== 'default' && `hero--${variant}`, setting === 'band' && tone && `hero--${tone}`, className);
  const img = image ? <img className="hero__img" src={image} alt="" /> : null;
  const plainFigures = (num = false) => figures.length > 0 && (
    <div className="hero__stats">{figures.map((f, i) => <div key={i}><b className={num ? 'num' : undefined}>{f.value}</b><small>{f.label}</small></div>)}</div>);
  const glassFigures = figures.length > 0 && (
    <div className={cx('hero__stats', spread && 'hero__stats--spread')}>
      {figures.map((f, i) => (
        <div key={i} className="hero__stat">
          {f.icon && <span className={cx('glass-icon', f.danger && 'glass-icon--danger')}><Icon name={f.icon} /></span>}
          <div><b>{f.value}</b><small>{f.label}</small></div>
        </div>))}
    </div>);

  switch (setting) {
    case 'photo':
      return (
        <section className={cls} {...rest}>
          {img}
          {variant === 'app' && (back || barEnd) && (
            <div className="hero__bar">
              {back && <a className="hero__back" href={back.href}><Icon name="chevron-left" />{back.label}</a>}
              {barEnd}
            </div>)}
          <div>
            {variant === 'site' && back && <a className="hero__back" href={back.href}><Icon name="chevron-left" />{back.label}</a>}
            {typeof overline === 'string' ? <span className={cx('hero__overline', variant !== 'app' && 't-overline')}>{overline}</span> : overline}
            <T className="hero__title">{title}</T>
            {subtitle != null && <p className="hero__sub">{subtitle}</p>}
            {meta != null && <div className="hero__meta">{meta}</div>}
          </div>
          {glassFigures}
          {children}
          {foot && (
            <div className="hero__foot">
              <span>{foot.icon && <Icon name={foot.icon} />}{foot.text}</span>
              <a href={foot.link.href}>{foot.link.label}</a>
            </div>)}
        </section>);
    case 'band':
      return (
        <section className={cls} {...rest}>
          <div className="hero__head">
            {overline != null && <span className="overline-live">{overline}</span>}
            {open && <a className="widget__go" href={open.href} aria-label={open.label}><Icon name="arrow-up-right" /></a>}
          </div>
          <T className="sr-only">{title}</T>
          <div className="hero__foot">
            <div>{figure && <><b className="hero__figure">{figure.value}</b>{figure.caption != null && <span className="hero__caption">{figure.caption}</span>}</>}</div>
            {actions}
          </div>
          {children}
        </section>);
    case 'split':
      return (
        <section className={cls} {...rest}>
          {img}
          <div className="hero__text">
            {overline != null && <span className="t-overline">{overline}</span>}
            <T className="hero__title">{title}</T>
            {subtitle != null && <p>{subtitle}</p>}
          </div>
          {children}
        </section>);
    case 'record':
      return (
        <section className={cls} {...rest}>
          <div>{overline != null && <span className="hero__overline">{overline}</span>}<T className="hero__title">{title}</T></div>
          {plainFigures()}
          {children}
        </section>);
    case 'entity':
      return (
        <header className={cls} {...rest}>
          {icon && <span className="hero__avatar"><Icon name={icon} /></span>}
          <div className="hero__text">
            <T className="hero__title">{title}</T>
            {subtitle != null && <span className="hero__sub">{subtitle}</span>}
            {meta != null && <span className="hero__meta">{meta}</span>}
          </div>
          {plainFigures()}
          {actions != null && <div className="hero__actions">{actions}</div>}
          {children}
        </header>);
    case 'row':
      return (
        <section className={cls} {...rest}>
          <div>
            {overline != null && <span className="t-overline">{overline}</span>}
            <T className="hero__title">{title}</T>
            {subtitle != null && <p className="hero__sub">{subtitle}</p>}
          </div>
          {plainFigures(true)}
          {children}
        </section>);
    case 'lg':
      return (
        <section className={cls} {...rest}>
          {icon && <span className="hero__art"><Icon name={icon} /></span>}
          <div><T>{title}</T>{subtitle != null && <p>{subtitle}</p>}</div>
          {children}
          {glassFigures}
        </section>);
    case 'sheet':
    default:
      return (
        <div className={cls} {...rest}>
          {overline != null && <small>{overline}</small>}
          <T className="sr-only">{title}</T>
          {children}
        </div>);
  }
}
