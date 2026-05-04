const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests', // Folder where your test code lives
  use: {
    baseURL: 'https://www.pixelssuite.com/chat-translator',
    headless: false, // Set to true if you don't want to see the browser window
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});