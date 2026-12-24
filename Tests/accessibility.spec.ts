import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures.ts';
import { variants } from './themes.ts';

const viewports = [
  { width: 390, height: 844, path: '/id/' },
  { width: 820, height: 1180, path: '/' },
  { width: 1440, height: 900, path: '/' },
];

for (const { id, directory } of variants) {
  for (const mode of ['light', 'dark'] as const) {
    test(`${id}: aksesibel dalam mode ${mode}`, async ({ browser, serveOnce }) => {
      const context = await browser.newContext({ reducedMotion: 'reduce' });
      await context.addInitScript((value) => localStorage.setItem('tapid-color-mode', value), mode);
      const page = await context.newPage();
      for (const { width, height, path } of viewports) {
        await page.setViewportSize({ width, height });
        await page.goto((await serveOnce(directory)) + path);
        await expect(page.locator('html')).toHaveAttribute('data-mode', mode);
        await page.evaluate(() => {
          for (const details of document.querySelectorAll('details')) details.open = true;
        });
        // Bilah navigasi HP melayang di atas konten dan membuat axe salah membaca warna di bawahnya.
        await page.addStyleTag({ content: '.mobile-nav { display: none !important }' });
        const { violations } = await new AxeBuilder({ page }).analyze();
        const summary = violations.map(
          ({ id: rule, nodes }) => `${rule}: ${nodes.map((node) => node.target).join(', ')}`,
        );
        expect.soft(summary, `${width}px`).toEqual([]);
      }
      await context.close();
    });
  }
}
