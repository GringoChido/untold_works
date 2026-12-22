import { useLayoutEffect, useEffect, useState, useRef, type MouseEvent } from 'react';

type Panel =
  | 'uw-data'
  | 'uw-engine'
  | 'uw-gallery'
  | 'uw-commerce'
  | 'uw-credits'
  | 'uw-vinyl'
  | 'uw-night'
  | 'uw-roster'
  | 'uw-artwork'
  | 'uw-career';

function goTo(target: HTMLElement, block: ScrollLogicalPosition) {
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    block,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

// Preserve old Home experience links and return focus to the summary control.
export function usePanels() {
  const [active, setActive] = useState<Panel | null>(null);
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const jump = useRef<HTMLElement | null>(null);
  const [sequence, setSequence] = useState(0);

  useEffect(() => {
    if (location.hash === '#uw-career' && document.getElementById('uw-career')) {
      opener.current = document.querySelector<HTMLButtonElement>('[aria-controls="uw-career"]');
      setActive('uw-career');
    }
  }, []);

  useLayoutEffect(() => {
    const destination = jump.current;
    jump.current = null;
    if (destination) {
      goTo(destination, 'start');
      return;
    }
    if (active) {
      const panel = document.getElementById(active)!;
      goTo(panel, panel.offsetHeight > innerHeight * 0.82 ? 'start' : 'nearest');
    } else if (opener.current) {
      const button = opener.current.offsetWidth ? opener.current : menuButton.current;
      opener.current = null;
      if (button) goTo(button, 'center');
    }
  }, [active, sequence]);

  useEffect(() => {
    function dismiss(ev: KeyboardEvent) {
      if (ev.key !== 'Escape' || ev.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (menu) {
        setMenu(false);
        menuButton.current?.focus();
      } else if (active) setActive(null);
    }
    function outside(ev: PointerEvent) {
      if (menu && ev.target instanceof Element && !ev.target.closest('.utop')) setMenu(false);
    }
    window.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
    };
  }, [active, menu]);

  function trigger(id: Panel) {
    return {
      'aria-controls': id,
      'aria-expanded': active === id,
      onClick: (e: MouseEvent<HTMLButtonElement>) => {
        opener.current = e.currentTarget;
        setMenu(false);
        setActive(active === id ? null : id);
      },
    };
  }
  function details(id: Panel) {
    return { id, hidden: active !== id, tabIndex: -1, 'aria-labelledby': id + '-heading' };
  }
  function follow(e: MouseEvent<HTMLDivElement>) {
    if (
      e.defaultPrevented ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      !(e.target instanceof Element)
    )
      return;
    const link = e.target.closest<HTMLAnchorElement>('a[href^="#uw-"]');
    if (!link) return;
    const destination = document.getElementById(link.hash.slice(1));
    if (!destination) return;
    e.preventDefault();
    jump.current = destination;
    opener.current = null;
    setMenu(false);
    setActive(null);
    setSequence((v) => v + 1);
  }
  return {
    active,
    menu,
    menuButton,
    follow,
    trigger,
    details,
    close: () => setActive(null),
    toggleMenu: () => setMenu((v) => !v),
  };
}

export type PanelActions = ReturnType<typeof usePanels>;
