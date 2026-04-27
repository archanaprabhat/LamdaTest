module.exports = {
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  retries: process.env.CI ? 2 : 1, 
  reporter: 'line',
  use: {
    headless: true, 
    trace: 'on-first-retry', 
    screenshot: 'only-on-failure', 
  },
};