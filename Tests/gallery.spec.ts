import { base } from '../.github/pages/src/portfolios.ts';
import { expect, test } from './fixtures.ts';
import { serve } from './static-server.ts';
import { gallery, themes } from './themes.ts';

let site: Awaited<ReturnType<typeof serve>>;
test.beforeAll(async () => {
  site = await serve(gallery, base.replace(/\/$/, ''));
});
test.afterAll(() => site.close());

test('galeri menautkan keenam tema', async ({ page }) => {
  for (const { slug, name } of themes) {
    await page.goto(`${site.url}/`);
    await page.locator(`a[href="${slug}/"]`).first().click();
    await expect(page).toHaveURL(`${site.url}/${slug}/`);
    await expect(page.locator('h1').first()).toContainText(name.split(' ')[0]!);
  }
});

for (const width of [320, 390, 820, 1440, 2560]) {
  test(`galeri tidak bergeser ke samping di ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${site.url}/`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const [path, language] of [
  ['finance/id/tidak-ada', 'id'],
  ['teknologi/missing', 'en'],
  ['missing', 'en'],
] as const) {
  test(`halaman 404 untuk ${path}`, async ({ page }) => {
    const response = await page.goto(`${site.url}/${path}`);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1:visible')).toHaveCount(1);
    await page.locator('a:visible').first().click();
    await expect(page).not.toHaveURL(new RegExp(`${path}$`));
  });
}
