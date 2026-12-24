import { closestTo, isPlainClick } from './dom';
import { animatePreview, reducedMotion } from './motion';

const interactive = 'a, button, summary, input, select, textarea, label, [contenteditable]';

function findImageLink(event: MouseEvent) {
  const link = closestTo<HTMLAnchorElement>(event, 'a[data-project-image]');
  if (link) return link;
  const card = closestTo(event, '[data-project-image-card]');
  if (!card || closestTo(event, interactive)) return null;

  // Dragging to select project text must not open the image.
  const selection = window.getSelection();
  if (selection && !selection.isCollapsed && card.contains(selection.anchorNode)) return null;
  return card.querySelector<HTMLAnchorElement>('a[data-project-image]');
}

function openPreview(link: HTMLAnchorElement, dialog: HTMLDialogElement) {
  const heading = dialog.querySelector<HTMLElement>('[data-project-image-heading]')!;
  const image = dialog.querySelector<HTMLImageElement>('[data-project-image-full]')!;
  const message = dialog.querySelector<HTMLElement>('[data-project-image-error]')!;
  const events = new AbortController();
  const { signal } = events;
  let animation: ReturnType<typeof animatePreview> | undefined;

  const clearAnimation = () => {
    animation?.cancel();
    animation = undefined;
    dialog.style.removeProperty('opacity');
    dialog.style.removeProperty('transform');
  };
  const closePreview = async () => {
    if (dialog.hasAttribute('data-closing')) return;
    dialog.setAttribute('data-closing', '');
    animation?.stop();
    if (!reducedMotion.matches) {
      animation = animatePreview(dialog, false);
      await Promise.allSettled([animation.finished]);
    }
    if (!signal.aborted && dialog.open) dialog.close();
  };
  const interceptClose = (event: Event) => {
    event.preventDefault();
    void closePreview();
  };

  heading.textContent = link.dataset.projectImage ?? '';
  image.alt = link.querySelector('img')?.alt ?? '';
  image.hidden = false;
  message.hidden = true;
  image.addEventListener(
    'error',
    () => {
      image.hidden = true;
      message.hidden = false;
    },
    { once: true, signal },
  );

  dialog.addEventListener('submit', interceptClose, { signal });
  dialog.addEventListener('cancel', interceptClose, { signal });
  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) void closePreview();
    },
    { signal },
  );
  dialog.addEventListener(
    'close',
    () => {
      events.abort();
      clearAnimation();
      dialog.removeAttribute('data-closing');
      image.removeAttribute('src');
      if (link.isConnected) link.focus({ preventScroll: true });
    },
    { once: true },
  );
  reducedMotion.addEventListener(
    'change',
    () => {
      if (!reducedMotion.matches || !dialog.open) return;
      if (dialog.hasAttribute('data-closing')) dialog.close();
      else clearAnimation();
    },
    { signal },
  );

  dialog.showModal();
  if (!reducedMotion.matches) animation = animatePreview(dialog, true);
  image.src = link.href;
}

// Without this script, the link opens the image itself.
document.addEventListener('click', (event) => {
  if (!isPlainClick(event)) return;
  const link = findImageLink(event);
  const dialog = link
    ?.closest('[data-project-section]')
    ?.querySelector<HTMLDialogElement>('[data-project-image-dialog]');
  if (!link || !dialog) return;
  event.preventDefault();
  if (!dialog.open) openPreview(link, dialog);
});
