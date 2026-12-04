import { useEffect, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from './cx';

export interface HomeHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The greeting row (CSS .greeting: avatar, text, weather, notifications). Folds away on scroll. */
  greeting: ReactNode;
  /** The account link shown beside the search once folded (an .avatar link or button). */
  account?: ReactNode;
  /** Search and scan (a SearchField and an IconButton). */
  search: ReactNode;
  /** The site chips under the search. */
  chips?: ReactNode;
  /** Control the fold yourself; leave undefined to fold when the window scrolls past 24px. */
  folded?: boolean;
}

/** The folding header of a phone home (DD-011). CSS: .home-head */
export function HomeHeader({ greeting, account, search, chips, folded, className, ...rest }: HomeHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (folded !== undefined) return;
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [folded]);
  const isFolded = folded ?? scrolled;
  return (
    <header className={cx('home-head', isFolded && 'is-folded', className)} {...rest}>
      <div className="home-head__fold"><div>{greeting}</div></div>
      <div className="search-row">{account && <span className="home-head__mini">{account}</span>}{search}</div>
      {chips}
    </header>
  );
}
