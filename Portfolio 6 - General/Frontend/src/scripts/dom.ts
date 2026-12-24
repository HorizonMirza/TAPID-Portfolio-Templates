export const root = document.documentElement;

/** True for an unmodified primary click that no other handler has claimed. */
export function isPlainClick(event: MouseEvent) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey
  );
}

/** Finds the closest matching ancestor of the element that received an event. */
export function closestTo<T extends Element>(event: Event, selector: string) {
  return event.target instanceof Element ? event.target.closest<T>(selector) : null;
}
