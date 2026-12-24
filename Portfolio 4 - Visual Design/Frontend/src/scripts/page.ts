import { initializeColorMode } from './color-mode';
import { initializeLanguageSwitch } from './language-switch';
import { initializeLoadingMedia } from './loading-media';
import { initializeScrollReveal } from './scroll-reveal';
import { initializeSectionNavigation } from './section-navigation';

let controller: AbortController | undefined;

// Runs on load and again whenever a language change replaces the page body.
function initializePage() {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  initializeColorMode(signal);
  initializeLoadingMedia(signal);
  initializeSectionNavigation(signal);
  requestAnimationFrame(() => initializeScrollReveal(signal));
}

// Save the original body before initializePage changes it.
initializeLanguageSwitch(initializePage);
initializePage();
