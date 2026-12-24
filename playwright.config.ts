import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'Tests',
  testMatch: '*.spec.ts',
  outputDir: 'Tests/.output/results',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: '100%',
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { browserName: 'chromium', trace: 'off' },
});
