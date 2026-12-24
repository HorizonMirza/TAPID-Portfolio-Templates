import { closestTo, isPlainClick, root } from './dom';
import { reducedMotion, scrollToPosition } from './motion';

const scrollKeys = ['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' '];

function sectionScrollTop(target: HTMLElement) {
  const startInset = parseFloat(getComputedStyle(root).scrollPaddingBlockStart) || 0;
  const targetMargin = parseFloat(getComputedStyle(target).scrollMarginBlockStart) || 0;
  const position = window.scrollY + target.getBoundingClientRect().top - startInset - targetMargin;
  return Math.max(0, Math.min(position, root.scrollHeight - root.clientHeight));
}

/** Marks the section being read and scrolls smoothly between sections. */
export function initializeSectionNavigation(signal: AbortSignal) {
  const topbar = document.querySelector<HTMLElement>('.tapbar');
  if (!topbar) return;
  root.setAttribute('data-section-navigation', '');

  const links = [
    ...document.querySelectorAll<HTMLAnchorElement>('.tapbar-desktop a[href^="#"], .mobile-nav a[href^="#"]'),
  ];
  const sections = new Map<string, HTMLElement>();
  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) sections.set(link.hash, section);
  }

  let activeSection: string | undefined;
  let cancelScroll: (() => void) | undefined;
  let scrollFrame: number | undefined;
  let arrivalAnimation: Animation | undefined;
  // Keeps a section marked after navigation, even when it is too short to reach the top.
  let landing: { hash: string; y: number } | undefined;

  const markSection = (hash: string) => {
    if (hash === activeSection) return;
    activeSection = hash;
    for (const link of links) {
      if (link.hash === hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const findCurrentSection = (readingLine: number, atBottom: boolean) => {
    let current = '#home';
    let currentTop = -Infinity;
    for (const [hash, section] of sections) {
      const { top } = section.getBoundingClientRect();
      if (!atBottom && top > readingLine) continue;
      if (top > currentTop || (top === currentTop && hash === activeSection)) {
        current = hash;
        currentTop = top;
      }
    }
    return current;
  };

  const updateSection = () => {
    const viewport = root.clientHeight;
    const topbarHeight = topbar.offsetHeight;
    const readingLine = topbarHeight + Math.max(24, (viewport - topbarHeight) * 0.22);
    const atBottom = window.scrollY > 0 && window.scrollY + viewport >= root.scrollHeight - 2;
    if (landing && Math.abs(window.scrollY - landing.y) > 2) landing = undefined;
    const current = landing?.hash ?? findCurrentSection(readingLine, atBottom);
    markSection(current);

    const box = sections.get(current)?.getBoundingClientRect();
    const remaining = root.scrollHeight - viewport - window.scrollY;
    const distance = box ? Math.max(0, topbarHeight + 12 - box.top) : 0;
    const travel = box ? Math.max(1, Math.min(box.height, remaining + distance)) : 1;
    const progress = atBottom ? 1 : Math.min(1, distance / travel);
    topbar.style.setProperty('--section-progress', String(progress));
  };

  const updateTopbarHeight = () => {
    root.style.setProperty('--topbar-height', `${Math.ceil(topbar.getBoundingClientRect().height)}px`);
    updateSection();
  };

  const stopNavigation = () => {
    cancelScroll?.();
    cancelScroll = undefined;
  };

  const navigateToSection = (hash: string, target: HTMLElement) => {
    stopNavigation();
    arrivalAnimation?.cancel();
    const top = sectionScrollTop(target);
    const distance = Math.abs(top - window.scrollY);
    const finish = () => {
      cancelScroll = undefined;
      window.scrollTo({ top: sectionScrollTop(target), behavior: 'instant' });
      landing = { hash, y: window.scrollY };
      updateSection();
      if (!reducedMotion.matches && distance > 2) {
        arrivalAnimation = target.animate([{ opacity: 0.92 }, { opacity: 1 }], { duration: 140, easing: 'ease-out' });
      }
    };
    if (reducedMotion.matches || distance <= 2) {
      finish();
      return;
    }
    cancelScroll = scrollToPosition(top, Math.min(330, 165 + distance * 0.055), finish);
  };

  const syncHistory = () => {
    stopNavigation();
    arrivalAnimation?.cancel();
    landing = undefined;
    updateSection();
  };

  window.addEventListener(
    'scroll',
    () => {
      scrollFrame ??= requestAnimationFrame(() => {
        scrollFrame = undefined;
        updateSection();
      });
    },
    { passive: true, signal },
  );
  window.addEventListener('wheel', stopNavigation, { passive: true, signal });
  window.addEventListener('touchstart', stopNavigation, { passive: true, signal });
  window.addEventListener(
    'keydown',
    (event) => {
      if (scrollKeys.includes(event.key)) stopNavigation();
    },
    { signal },
  );
  window.addEventListener('resize', updateTopbarHeight, { signal });
  window.addEventListener('popstate', syncHistory, { signal });
  window.addEventListener('hashchange', syncHistory, { signal });

  document.addEventListener(
    'click',
    (event) => {
      if (!isPlainClick(event)) return;
      const link = closestTo<HTMLAnchorElement>(event, 'a[href^="#"]');
      if (!link?.closest('.tapbar-desktop, .mobile-nav, .tapbar-brand')) return;
      const target = sections.get(link.hash);
      if (!target) return;

      if (location.hash !== link.hash) {
        try {
          history.pushState(history.state, '', link.hash);
        } catch {
          return;
        }
      }
      event.preventDefault();
      // Keyboard activation also moves focus to the section.
      if (event.detail === 0) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      navigateToSection(link.hash, target);
    },
    { signal },
  );

  updateTopbarHeight();
  const observer = new ResizeObserver(updateTopbarHeight);
  observer.observe(topbar);

  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect();
      stopNavigation();
      if (scrollFrame !== undefined) cancelAnimationFrame(scrollFrame);
      arrivalAnimation?.cancel();
    },
    { once: true },
  );
}
