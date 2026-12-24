import { closestTo, isPlainClick, root } from './dom';
import { reducedMotion } from './motion';

interface LanguagePage {
  title: string;
  metadata: Map<string, string | null>;
  body: HTMLElement;
}

interface ReadingPosition {
  hash: string;
  offset: number;
  y: number;
}

const metadataSelector = 'meta[name="description"], meta[property^="og:"], link[rel="canonical"]';
const pages = new Map<string, LanguagePage>();
let pending: AbortController | undefined;

const languageLink = () => document.querySelector<HTMLAnchorElement>('.tapbar a.language');
const sectionFor = (hash: string) => (hash ? document.getElementById(hash.slice(1)) : null);
const barBottom = () => document.querySelector('.tapbar')?.getBoundingClientRect().bottom ?? 0;
const metadataName = (element: Element) =>
  element.getAttribute('name') ?? element.getAttribute('property') ?? element.getAttribute('rel') ?? '';

function readPage(source: Document): LanguagePage {
  const body = source.body.cloneNode(true) as HTMLElement;
  body.querySelectorAll('script').forEach((script) => script.remove());
  return {
    title: source.title,
    metadata: new Map(
      [...source.head.querySelectorAll(metadataSelector)].map((element) => [
        metadataName(element),
        element.getAttribute('content') ?? element.getAttribute('href'),
      ]),
    ),
    body,
  };
}

async function loadPage(target: URL, language: string, signal: AbortSignal) {
  const saved = pages.get(language);
  if (saved) return saved;

  const response = await fetch(target, { mode: 'same-origin', signal });
  if (!response.ok) throw new Error('Could not load language');
  const source = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (source.documentElement.lang !== language || !source.querySelector('.tapbar') || !source.querySelector('#main')) {
    throw new Error('Unexpected language page');
  }
  const page = readPage(source);
  pages.set(language, page);
  return page;
}

function rememberReadingPosition(): ReadingPosition {
  const active = document.querySelector<HTMLAnchorElement>('.tapbar-desktop a[aria-current="location"]');
  const hash = active?.hash || location.hash;
  const section = sectionFor(hash);
  return {
    hash,
    offset: section ? barBottom() - section.getBoundingClientRect().top : 0,
    y: window.scrollY,
  };
}

function restoreReadingPosition({ hash, offset, y }: ReadingPosition) {
  const box = sectionFor(hash)?.getBoundingClientRect();
  const top = box ? window.scrollY + box.top - barBottom() + Math.min(offset, Math.max(0, box.height - 24)) : y;
  window.scrollTo({ top, behavior: 'instant' });
}

function updateMetadata(page: LanguagePage) {
  document.title = page.title;
  for (const element of document.head.querySelectorAll(metadataSelector)) {
    const value = page.metadata.get(metadataName(element));
    if (value != null) element.setAttribute(element.tagName === 'LINK' ? 'href' : 'content', value);
  }
}

function copyOpenDetails(body: HTMLElement) {
  for (const panel of body.querySelectorAll<HTMLDetailsElement>('details[data-language-details]')) {
    const current = document.querySelector<HTMLDetailsElement>(
      `details[data-language-details="${panel.dataset.languageDetails}"]`,
    );
    if (current) panel.open = current.open;
  }
}

function showLanguageError() {
  document.querySelector('[data-language-error]')?.remove();
  const notice = document.createElement('p');
  notice.dataset.languageError = '';
  notice.setAttribute('role', 'status');
  notice.textContent = root.lang === 'id' ? 'Bahasa gagal dimuat. Coba lagi.' : 'Language could not load. Try again.';
  document.body.append(notice);
}

async function changeLanguage(target: URL, language: string, initializePage: () => void, fromHistory = false) {
  if (language === root.lang || target.origin !== location.origin) return;
  pending?.abort();
  const controller = new AbortController();
  const { signal } = controller;
  pending = controller;
  const link = languageLink();
  link?.setAttribute('aria-busy', 'true');

  try {
    const linkFocused = document.activeElement === link;
    const page = await loadPage(target, language, signal);
    if (signal.aborted) return;
    const position = fromHistory ? { hash: target.hash || '#home', offset: 0, y: 0 } : rememberReadingPosition();
    const address = new URL(target);
    if (!fromHistory) {
      const atStart = position.hash === '#home' && position.y === 0 && !location.hash;
      address.hash = atStart ? '' : position.hash;
    }

    const update = () => {
      if (signal.aborted) return;
      const body = page.body.cloneNode(true) as HTMLElement;
      copyOpenDetails(body);
      if (!fromHistory) history.replaceState(history.state, '', address.href);
      root.lang = language;
      updateMetadata(page);
      document.body.replaceWith(body);
      initializePage();
      document.dispatchEvent(new Event('tapid:language-change'));
      restoreReadingPosition(position);
      if (linkFocused) languageLink()?.focus({ preventScroll: true });
    };

    if (!reducedMotion.matches && document.startViewTransition) {
      await document.startViewTransition(update).finished;
    } else {
      update();
      if (!reducedMotion.matches) {
        document.querySelector('#main')?.animate([{ opacity: 0.8 }, { opacity: 1 }], 180);
      }
    }
  } catch {
    if (!signal.aborted) showLanguageError();
  } finally {
    if (pending === controller) {
      pending = undefined;
      link?.removeAttribute('aria-busy');
    }
  }
}

function languageFromAddress() {
  return [...document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')].find(
    (link) => new URL(link.href).pathname === location.pathname,
  )?.hreflang;
}

/** Swaps the page body between languages without losing the reading position. */
export function initializeLanguageSwitch(initializePage: () => void) {
  const restoreFromAddress = () => {
    const language = languageFromAddress();
    if (!language) return;
    if (language === root.lang) pending?.abort();
    else void changeLanguage(new URL(location.href), language, initializePage, true);
  };

  pages.set(root.lang, readPage(document));
  document.addEventListener('click', (event) => {
    const link = closestTo<HTMLAnchorElement>(event, '.tapbar a.language');
    if (!link || !isPlainClick(event)) return;
    const target = new URL(link.href);
    if (target.origin !== location.origin) return;
    event.preventDefault();
    if (!pending) void changeLanguage(target, link.hreflang, initializePage);
  });
  window.addEventListener('popstate', restoreFromAddress);
  restoreFromAddress();
}
