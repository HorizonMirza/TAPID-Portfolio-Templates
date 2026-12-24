import { root } from './dom';
import { reducedMotion, reveal } from './motion';

const revealTargets = `
  #about .about-intro,
  #about .about-fact,
  #projects :is(.project-preview-title, .project-preview-tabs, [data-project-card]),
  #skills :is(.skill-stage-head, .skill-list > li),
  #experience :is(.experience-stage-heading, .experience-entry, .experience-accordion > details),
  .contact-footer :is(.contact-footer-heading, .footer-channels > li, .contact-footer-signoff)
`;

/** Reveals content below the fold the first time it scrolls into view. */
export function initializeScrollReveal(signal: AbortSignal) {
  if (signal.aborted || reducedMotion.matches) return;

  const viewportHeight = root.clientHeight;
  const pending = new Set(
    [...document.querySelectorAll<HTMLElement>(revealTargets)].filter(
      (target) => target.getClientRects().length > 0 && target.getBoundingClientRect().top >= viewportHeight,
    ),
  );
  if (!pending.size) return;

  const running = new Map<HTMLElement, ReturnType<typeof reveal>>();
  const show = (target: HTMLElement) => {
    observer.unobserve(target);
    pending.delete(target);
    target.removeAttribute('data-scroll-reveal');
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting || !(target instanceof HTMLElement) || !pending.has(target)) continue;
      show(target);
      if (reducedMotion.matches || target.matches(':focus-within')) continue;
      running.set(
        target,
        reveal(target, () => running.delete(target)),
      );
    }
  });

  for (const target of pending) {
    target.setAttribute('data-scroll-reveal', '');
    observer.observe(target);
  }

  // Keyboard focus must never land on content that is still hidden.
  document.addEventListener(
    'focusin',
    ({ target: focused }) => {
      if (!(focused instanceof Node)) return;
      for (const target of pending) {
        if (target.contains(focused)) show(target);
      }
      for (const [target, animation] of running) {
        if (!target.contains(focused)) continue;
        animation.cancel();
        running.delete(target);
      }
    },
    { signal },
  );

  const reset = () => {
    observer.disconnect();
    for (const target of pending) target.removeAttribute('data-scroll-reveal');
    pending.clear();
    for (const animation of running.values()) animation.cancel();
    running.clear();
  };
  signal.addEventListener('abort', reset, { once: true });
  reducedMotion.addEventListener(
    'change',
    () => {
      if (reducedMotion.matches) reset();
    },
    { signal },
  );
}
