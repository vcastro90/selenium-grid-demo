const { Builder } = require('selenium-webdriver');

const SELENIUM_HUB_URL =
    process.env.SELENIUM_HUB_URL || 'http://localhost:4444/wd/hub';

async function buildChromeDriver() {
    const builder = new Builder().forBrowser('chrome');

    if (SELENIUM_HUB_URL) {
        builder.usingServer(SELENIUM_HUB_URL);
    }

    return await builder.build();
}

module.exports = { buildChromeDriver };