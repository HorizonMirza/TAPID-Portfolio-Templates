import { test as base } from '@playwright/test';
import { serve } from './static-server.ts';

type Server = Awaited<ReturnType<typeof serve>>;

export const test = base.extend<{ failOnPageError: void }, { serveOnce: (directory: string) => Promise<string> }>({
  serveOnce: [
    // eslint-disable-next-line no-empty-pattern -- Playwright mewajibkan pola destructuring.
    async ({}, use) => {
      const servers = new Map<string, Promise<Server>>();
      await use(async (directory) => {
        if (!servers.has(directory)) servers.set(directory, serve(directory));
        return (await servers.get(directory)!).url;
      });
      for (const server of servers.values()) (await server).close();
    },
    { scope: 'worker' },
  ],
  failOnPageError: [
    async ({ context }, use) => {
      const errors: string[] = [];
      context.on('weberror', (error) => errors.push(error.error().message));
      await use();
      if (errors.length) throw new Error(`JavaScript error on the page: ${errors.join('; ')}`);
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
