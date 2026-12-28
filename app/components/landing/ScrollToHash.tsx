'use client';

import { useEffect } from 'react';

import { scrollToElement } from '@/app/lib/scroll';

/** Leaves room for the fixed header. */
const OFFSET = 96;

/**
 * Takes the visitor to the section named in the address, for a page whose
 * sections are linked to from elsewhere. The site resets scroll on every route
 * change and smooth-scrolls on desktop, so the browser cannot do it alone.
 */
export default function ScrollToHash() {
  useEffect(() => {
    let timer: number | undefined;

    const go = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;

      const desktop = window.innerWidth >= 1024;
      let tries = 0;
      let lastTop = Number.NaN;

      const attempt = () => {
        const target = document.getElementById(id);
        tries += 1;

        if (target && desktop) {
          /* The smooth scroller has to be running first. It puts a transform
             on this element when it is. */
          const running =
            document.getElementById('smooth-content')?.style.transform;

          if (running || tries > 25) {
            void scrollToElement(target, true, `top ${OFFSET}px`);
            return;
          }
        } else if (target) {
          /* The browser may already be scrolling there. Let it finish, then
             correct it only if it ended up somewhere else. */
          const top = Math.round(target.getBoundingClientRect().top);

          if (top === lastTop) {
            if (Math.abs(top - OFFSET) > 4) {
              target.scrollIntoView({ behavior: 'instant', block: 'start' });
            }
            return;
          }
          lastTop = top;
        }

        if (tries < 40) timer = window.setTimeout(attempt, 100);
      };

      /* After the reset that follows a route change. */
      window.clearTimeout(timer);
      timer = window.setTimeout(attempt, 350);
    };

    go();
    window.addEventListener('hashchange', go);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', go);
    };
  }, []);

  return null;
}
