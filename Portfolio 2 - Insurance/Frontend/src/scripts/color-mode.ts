import { root } from './dom';
import { reducedMotion } from './motion';

// Frame.astro reads the same key before the page paints.
const storageKey = 'tapid-color-mode';
const systemDark = matchMedia('(prefers-color-scheme: dark)');

type Mode = 'light' | 'dark';

let chosen = readChoice();

function readChoice() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function currentMode(): Mode {
  if (chosen === 'light' || chosen === 'dark') return chosen;
  const preset = root.dataset.defaultMode;
  if (preset === 'system') return systemDark.matches ? 'dark' : 'light';
  return preset === 'dark' ? 'dark' : 'light';
}

function applyMode() {
  const dark = currentMode() === 'dark';
  root.dataset.mode = currentMode();
  const button = document.querySelector<HTMLElement>('[data-mode-toggle]');
  if (!button) return;
  button.setAttribute('aria-pressed', String(dark));
  button.title = (dark ? button.dataset.switchLight : button.dataset.switchDark) ?? '';
}

function toggleMode() {
  chosen = currentMode() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(storageKey, chosen);
  } catch {}
  if (!reducedMotion.matches && document.startViewTransition) {
    document.startViewTransition(applyMode);
  } else {
    root.classList.toggle('mode-color-fade', !reducedMotion.matches);
    applyMode();
  }
}

systemDark.addEventListener('change', applyMode);

export function initializeColorMode(signal: AbortSignal) {
  applyMode();
  document.querySelector('[data-mode-toggle]')?.addEventListener('click', toggleMode, { signal });
}
