import { useEffect, useRef, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useProjectEmail } from './ProjectInquiries';
import { EMAIL, SITE_URL } from '../site';
import { ChainRail } from './ChainRail';

type Crumb = { label: string; to?: string };

const pages = [['/work', 'Work'], ['/studio', 'Studio'], ['/about', 'About'], ['/resume', 'Résumé'], ['/contact', 'Contact']];
const workPaths = ['/concept', '/experience', '/campaign', '/systems', '/data-studio'];
const isCurrent = (pathname: string, to: string) => pathname === to || (to === '/studio' && pathname.startsWith('/studio/')) || (to === '/work' && (pathname.startsWith('/work/') || workPaths.includes(pathname)));

export const Header = ({ crumbs }: { crumbs?: Crumb[] }) => {
  const { pathname } = useLocation();
  const projectEmail = useProjectEmail();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();
  const openMenu = () => {
    menu.current?.showModal();
    menu.current?.querySelector('button')?.focus();
  };

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const close = () => menu.current?.close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  const trail = [{ label: 'Home', to: '/' }, ...(crumbs ?? []).filter((crumb) => crumb.to !== '/')];
  const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${SITE_URL}${pathname}#breadcrumbs`,
    itemListElement: trail.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.label, item: SITE_URL + (crumb.to ?? pathname) })) };
  return (<>
  <header className={`site-header flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-current py-5 md:py-6${crumbs && crumbs.length > 1 ? ' site-header--trail' : ''}`}>
    {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
    <div className="flex min-w-0 flex-wrap items-baseline gap-x-5 gap-y-1">
      <Link to="/" className="brand-mark text-[25px] font-semibold leading-none tracking-[-0.04em] no-underline md:text-[29px]">
        untold<span className="font-normal">.works</span>
      </Link>
      {crumbs ? (
        <nav aria-label="Breadcrumb" className="site-meta flex flex-wrap items-baseline gap-x-3 text-[12px] md:text-[13px]">
          {crumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-baseline gap-x-3">
              {i > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <Link to={crumb.to} className="no-underline">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      ) : (
        <span className="site-meta hidden text-[12px] md:inline">Joshua Semolik</span>
      )}
    </div>
    <nav aria-label="Primary" className="site-nav flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium md:gap-x-8">
      {pages.map(([to,label]) => <Link key={to} to={to} aria-current={isCurrent(pathname, to) ? 'page' : undefined} className="no-underline">{label}</Link>)}
    </nav>
    <button type="button" className="site-menu-button" aria-haspopup="dialog" aria-controls="site-menu" onClick={openMenu}>
      Menu<svg viewBox="0 0 18 8" width="18" height="8" aria-hidden="true" focusable="false"><path d="M0 1h18M0 7h18" stroke="currentColor" strokeWidth="1.5" /></svg>
    </button>
    <dialog ref={menu} id="site-menu" className="site-menu" aria-label="Menu">
      <div className="site-menu-bar">
        <Link to="/" className="brand-mark text-[25px] font-semibold leading-none tracking-[-0.04em] no-underline" onClick={closeMenu}>
          untold<span className="font-normal">.works</span>
        </Link>
        <button type="button" className="site-menu-close" onClick={closeMenu}>
          Close<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" focusable="false"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
      <nav aria-label="Menu">
        <ul className="site-menu-links">
          {pages.map(([to,label], i) => (
            <li key={to} style={{ '--i': i } as CSSProperties}>
              <Link to={to} aria-current={isCurrent(pathname, to) ? 'page' : undefined} onClick={closeMenu}>{label}<span aria-hidden="true">↗</span></Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="site-menu-foot"><a className="site-menu-mail" href={projectEmail}>{EMAIL} <span aria-hidden="true">↗</span></a></p>
    </dialog>
  </header>
  <ChainRail />
  </>);
};
