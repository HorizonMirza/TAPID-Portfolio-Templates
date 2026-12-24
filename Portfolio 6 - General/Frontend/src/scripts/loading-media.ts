/** Shows a placeholder over images that are still loading. */
export function initializeLoadingMedia(signal: AbortSignal) {
  for (const media of document.querySelectorAll('[data-loading-media]')) {
    const image = media.querySelector('img');
    if (!image || image.complete) continue;
    const finish = () => media.removeAttribute('data-skeleton');
    image.addEventListener('load', finish, { once: true, signal });
    image.addEventListener('error', finish, { once: true, signal });
    media.setAttribute('data-skeleton', '');
  }
}
