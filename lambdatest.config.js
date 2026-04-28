require('dotenv').config();

const { defineConfig } = require('@playwright/test');

const capability = {
  browserName: "Chrome",
  browserVersion: "147.0",
  "LT:Options": {
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    video: true,
    platform: "Linux",
    build: "Playwright Task - Amazon",
    name: "Amazon cart test",
    tunnel: false,
    console: true
  }
};

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: {
    connectOptions: {
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capability))}`
    }
  }
});