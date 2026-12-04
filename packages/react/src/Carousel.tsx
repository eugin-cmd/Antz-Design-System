import { Children, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export interface CarouselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What the slides are, for screen readers: "Photos", "Announcements". */
  label: string;
  /** cards: the announcement deck, the next card peeks in. */
  cards?: boolean;
  /** Show each photo whole (portrait or landscape) on a dark ground, never cropped. */
  contain?: boolean;
  /** Show "2 / 6" over photos. */
  counter?: boolean;
  /** One slide per child: images (with alt text) or cards. */
  children: ReactNode;
}
/** Swipeable photos or cards with a counter, dots and arrows. */
export function Carousel({ label, cards, contain, counter = !cards, className, children, ...rest }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null); const [i, setI] = useState(0);
  const n = Children.count(children);
  const width = () => (track.current?.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
  const move = (d: number) => track.current?.scrollBy({ left: d * width(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const noun = label.toLowerCase().replace(/s$/, '');
  return (
    <div className={cx('carousel', cards && 'carousel--cards', contain && 'carousel--contain', className)} aria-roledescription="carousel" aria-label={label} {...rest}>
      <div className="carousel__track" ref={track} tabIndex={0} aria-label={`${label}, swipe or use the arrow buttons`} onScroll={() => setI(Math.min(n - 1, Math.round((track.current?.scrollLeft ?? 0) / width())))}>{children}</div>
      {counter && <span className="carousel__count" aria-hidden="true">{i + 1} / {n}</span>}
      <button type="button" className="icon-btn icon-btn--sm carousel__prev" aria-label={`Previous ${noun}`} onClick={() => move(-1)}><Icon name="chevron-left" /></button>
      <button type="button" className="icon-btn icon-btn--sm carousel__next" aria-label={`Next ${noun}`} onClick={() => move(1)}><Icon name="chevron-right" /></button>
      <span className="dots" aria-hidden="true">{Array.from({ length: n }, (_, k) => <i key={k} className={k === i ? 'is-on' : undefined} />)}</span>
    </div>
  );
}
