import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 25000,
  use: {
    baseURL: 'http://127.0.0.1:4189',
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
    reducedMotion: 'reduce',
    actionTimeout: 4500,
  },
  webServer: {
    command: 'bun run preview --host 127.0.0.1 --port 4189 --strictPort',
    url: 'http://127.0.0.1:4189',
  },
})
