import { gsap } from 'gsap';
import Lenis from 'lenis';
import { animate } from 'motion/mini';

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const previewOffset = 'translateY(8px) scale(.985)';
const previewEase = [0.22, 0.75, 0.25, 1] as const;

/** Fades an element in once it scrolls into view. */
export function reveal(element: HTMLElement, done: () => void) {
  const tween = gsap.fromTo(
    element,
    { opacity: 0, y: 8 },
    {
      opacity: 1,
      y: 0,
      duration: 0.26,
      ease: 'power3.out',
      onComplete: () => {
        element.style.removeProperty('opacity');
        element.style.removeProperty('transform');
        done();
      },
    },
  );
  return {
    cancel: () => {
      tween.revert();
    },
  };
}

/** Animates the project image dialog open or closed. */
export function animatePreview(element: HTMLElement, opening: boolean) {
  return animate(
    element,
    opening
      ? {
          opacity: [0, 1],
          transform: [previewOffset, 'none'],
        }
      : {
          opacity: 0,
          transform: previewOffset,
        },
    { duration: opening ? 0.22 : 0.16, ease: previewEase },
  );
}

/** Scrolls the page to a position. Returns a function that stops the scroll. */
export function scrollToPosition(top: number, duration: number, done: () => void) {
  const lenis = new Lenis({ smoothWheel: false, syncTouch: false, autoResize: false, autoRaf: false });
  let frame = 0;
  let active = true;
  const cancel = () => {
    if (!active) return;
    active = false;
    cancelAnimationFrame(frame);
    lenis.destroy();
  };
  const finish = () => {
    cancel();
    done();
  };
  const tick = (time: number) => {
    if (reducedMotion.matches) {
      finish();
      return;
    }
    lenis.raf(time);
    if (active) frame = requestAnimationFrame(tick);
  };

  lenis.raf(performance.now());
  lenis.scrollTo(top, {
    duration: duration / 1000,
    easing: (progress) => progress * progress * (3 - 2 * progress),
    onComplete: finish,
  });
  if (active) frame = requestAnimationFrame(tick);
  return cancel;
}
