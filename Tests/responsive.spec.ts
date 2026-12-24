import { expect, test } from './fixtures.ts';
import { variants } from './themes.ts';

const viewports = [
  [320, 568],
  [360, 740],
  [430, 932],
  [540, 720],
  [667, 375],
  [768, 1024],
  [844, 390],
  [912, 1368],
  [1024, 768],
  [1180, 820],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
] as const;

/** Berjalan di browser. Mengembalikan daftar masalah tata letak pada halaman yang terbuka. */
function findLayoutProblems() {
  const problems = new Set<string>();
  const pageWidth = document.documentElement.clientWidth;
  const label = (element: Element) =>
    element.tagName.toLowerCase() +
    (element.id ? `#${element.id}` : '') +
    [...element.classList].map((name) => `.${name}`).join('');

  if (document.documentElement.scrollWidth > pageWidth) problems.add('halaman bisa digulir ke samping');

  for (const element of document.querySelectorAll<HTMLElement>('body *')) {
    if (element.closest('dialog, script, svg, .skip-link') || !element.getClientRects().length) continue;
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const hasText = [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
    );

    if (box.width && style.position !== 'fixed' && (box.right > pageWidth + 1 || box.left < -1)) {
      problems.add(`${label(element)} keluar dari layar`);
    }
    if (style.display !== 'inline' && style.overflowX !== 'visible' && element.scrollWidth > element.clientWidth + 1) {
      problems.add(`${label(element)} terpotong`);
    }
    if (hasText && parseFloat(style.fontSize) < 12) problems.add(`${label(element)} lebih kecil dari 12px`);
    if (element.matches('a, button, summary') && (box.width < 40 || box.height < 40)) {
      problems.add(`${label(element)} terlalu kecil untuk disentuh`);
    }

    const text = element.firstChild;
    if (element.matches('h1, h2, h3, strong, dd') && text instanceof Text) {
      for (const word of text.data.matchAll(/\S+/g)) {
        if (/[-/]/.test(word[0])) continue;
        const range = document.createRange();
        range.setStart(text, word.index);
        range.setEnd(text, word.index + word[0].length);
        const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
        if (lines.size > 1) problems.add(`kata "${word[0]}" di ${label(element)} terpecah dua baris`);
      }
    }
  }
  return [...problems];
}

for (const { id, directory } of variants) {
  for (const [width, height] of viewports) {
    test(`${id}: tata letak rapi di ${width}x${height}`, async ({ browser, serveOnce }) => {
      const touch = width < 1200;
      const context = await browser.newContext({
        viewport: { width, height },
        reducedMotion: 'reduce',
        hasTouch: touch,
        isMobile: touch,
      });
      const page = await context.newPage();
      for (const path of ['/', '/id/']) {
        await page.goto((await serveOnce(directory)) + path);
        expect.soft(await page.evaluate(findLayoutProblems), path).toEqual([]);
      }
      await context.close();
    });
  }
}
