import type { Page } from '@playwright/test';
import { expect, test } from './fixtures.ts';
import { variants } from './themes.ts';

const mode = (page: Page) => page.evaluate(() => document.documentElement.dataset.mode);
const activeSection = (page: Page, nav = '.tapbar-desktop') =>
  page.evaluate((selector) => document.querySelector<HTMLAnchorElement>(`${selector} [aria-current]`)?.hash, nav);

/** Klik di posisi elemen saat ini. Playwright tidak menggulir halaman lebih dulu. */
async function press(page: Page, selector: string) {
  const box = await page.locator(selector).boundingBox();
  if (!box) throw new Error(`${selector} is not visible`);
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

/** Mengganti mode warna, lalu menunggu animasi peralihannya selesai. */
async function toggleMode(page: Page, expected: 'light' | 'dark') {
  await page.locator('[data-mode-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-mode', expected);
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => {}))),
  );
}

async function openSection(page: Page, id: string) {
  await press(page, `.tapbar-desktop a[href="#${id}"]`);
  await expect.poll(() => activeSection(page)).toBe(`#${id}`);
  await settle(page);
}

/** Menunggu sampai posisi gulir berhenti berubah. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    let previous = NaN;
    for (let still = 0; still < 8;) {
      still = scrollY === previous ? still + 1 : 0;
      previous = scrollY;
      await new Promise(requestAnimationFrame);
    }
  });
}

for (const { id, kind, directory } of variants) {
  for (const reducedMotion of kind === 'full' ? (['no-preference', 'reduce'] as const) : (['reduce'] as const)) {
    test.describe(`${id}, motion ${reducedMotion}`, () => {
      test.use({ viewport: { width: 1366, height: 800 }, contextOptions: { reducedMotion } });

      test.beforeEach(async ({ page, serveOnce }) => {
        await page.goto(`${await serveOnce(directory)}/`);
      });

      test('mode warna berganti dan tersimpan', async ({ page }) => {
        const toggle = page.locator('[data-mode-toggle]');
        expect(await mode(page)).toBe('light');
        await toggleMode(page, 'dark');
        await expect(toggle).toHaveAttribute('aria-pressed', 'true');
        await page.reload();
        expect(await mode(page)).toBe('dark');
      });

      test('menu membuka bagian yang benar', async ({ page }) => {
        for (const section of ['projects', 'experience', 'contact', 'about']) {
          await openSection(page, section);
          expect(new URL(page.url()).hash).toBe(`#${section}`);
          const offset = await page.evaluate((target) => {
            const header = document.querySelector<HTMLElement>('.tapbar')!;
            return document.getElementById(target)!.getBoundingClientRect().top - header.offsetHeight;
          }, section);
          // Contact berada di ujung halaman, jadi tidak selalu bisa mencapai tepi atas.
          if (section !== 'contact') expect(Math.abs(offset)).toBeLessThan(16);
        }
        await page.goBack();
        expect(new URL(page.url()).hash).toBe('#contact');
      });

      test('bahasa berganti tanpa memuat ulang halaman', async ({ page }) => {
        await toggleMode(page, 'dark');
        await openSection(page, 'skills');
        const details = page.locator('details[data-language-details]').first();
        const hasDetails = (await details.count()) > 0;
        if (hasDetails) await details.evaluate((element: HTMLDetailsElement) => (element.open = true));
        await page.evaluate(() => document.documentElement.setAttribute('data-same-document', ''));

        await press(page, '.tapbar a.language');
        await expect(page.locator('html')).toHaveAttribute('lang', 'id');
        await expect(page.locator('#about h2')).toHaveText('Tentang');
        await expect(page).toHaveURL(/\/id\/#skills$/);
        await expect(page.locator('html[data-same-document]')).toHaveCount(1);
        await expect.poll(() => activeSection(page)).toBe('#skills');
        await expect(page.locator('.tapbar a.language')).toBeFocused();
        await expect(page.locator('[data-mode-toggle]')).toHaveAttribute('aria-pressed', 'true');
        if (hasDetails) await expect(details).toHaveAttribute('open');

        await toggleMode(page, 'light');
        await openSection(page, 'projects');
      });

      test('gambar proyek membuka dan menutup pratinjau', async ({ page }) => {
        const link = page.locator('a[data-project-image]:visible').first();
        test.skip((await link.count()) === 0, 'Varian ini tidak punya gambar proyek.');
        const dialog = page.locator('dialog');
        const close = {
          Escape: () => page.keyboard.press('Escape'),
          button: () => dialog.locator('button').click(),
          backdrop: () => page.mouse.click(4, 4),
        };
        for (const action of Object.values(close)) {
          await link.click();
          await expect(dialog).toBeVisible();
          await expect(dialog).toHaveCSS('opacity', '1');
          await expect(dialog.locator('h2')).not.toBeEmpty();
          await expect
            .poll(() => dialog.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth))
            .toBeGreaterThan(0);
          await action();
          await expect(dialog).toBeHidden();
          await expect(dialog).not.toHaveAttribute('data-closing');
          await expect(link).toBeFocused();
        }
        await page.locator('[data-project-image-card]:visible .project-preview-category').first().click();
        await expect(dialog).toBeVisible();
      });

      test('tab proyek tetap dipilih setelah ganti bahasa', async ({ page }) => {
        test.skip((await page.locator('[data-project-tab]').count()) === 0, 'Tema ini tidak memakai tab proyek.');
        const selected = () =>
          page.evaluate(() =>
            [...document.querySelectorAll<HTMLElement>('[data-project-card]')].findIndex((card) => !card.hidden),
          );
        await page.locator('[data-project-tab="2"]').click();
        expect(await selected()).toBe(2);
        await press(page, '.tapbar a.language');
        await expect(page.locator('html')).toHaveAttribute('lang', 'id');
        await expect.poll(selected).toBe(2);
      });

      test('semua konten muncul saat digulir sampai bawah', async ({ page }) => {
        const pending = () =>
          page.evaluate(
            () =>
              [...document.querySelectorAll('[data-scroll-reveal]')].filter((item) => item.getClientRects().length)
                .length,
          );
        if (reducedMotion === 'reduce') expect(await pending()).toBe(0);
        else await expect.poll(pending).toBeGreaterThan(0);
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 300) {
            scrollTo(0, y);
            await new Promise((next) => setTimeout(next, 30));
          }
        });
        await expect.poll(pending).toBe(0);
        await expect.poll(() => activeSection(page)).toBe('#contact');
      });

      test('navigasi HP membuka bagian yang benar', async ({ browser, serveOnce }) => {
        const context = await browser.newContext({
          viewport: { width: 390, height: 800 },
          hasTouch: true,
          isMobile: true,
          reducedMotion,
        });
        const phone = await context.newPage();
        await phone.goto(`${await serveOnce(directory)}/id/`);
        await expect(phone.locator('html')).toHaveAttribute('lang', 'id');
        await phone.locator('.mobile-nav a[href="#skills"]').tap();
        await expect.poll(() => activeSection(phone, '.mobile-nav')).toBe('#skills');
        await context.close();
      });
    });
  }

  test(`${id}: konten terbaca tanpa JavaScript`, async ({ browser, serveOnce }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${await serveOnce(directory)}/`);
    await expect(page.locator('#skills li').first()).toBeVisible();
    await expect(page.locator('#contact h2')).toBeVisible();
    await context.close();
  });
}
