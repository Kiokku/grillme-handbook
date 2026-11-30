import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:4195',
    channel: 'chrome',
    headless: true,
  },
  webServer: {
    command: 'npx vite preview --host 127.0.0.1 --port 4195',
    url: 'http://127.0.0.1:4195',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
