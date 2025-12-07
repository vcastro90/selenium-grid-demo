const { By, until } = require("selenium-webdriver");
const { describe, it, before, after } = require("mocha");
const assert = require("assert");
const { buildChromeDriver } = require("../config/webdriver-simple-config");

describe("Sauce Demo Standard user login test", function () {
    this.timeout(30000);
    let driver;

    before(async () => {
        driver = await buildChromeDriver();
    });

    after(async () => {
        if (driver) {
            await driver.quit();
        }
    });

    it("Deberia hacer login con credenciales validas", async function () {
        await driver.get("https://www.saucedemo.com");

        await driver.findElement(By.id("user-name")).sendKeys("standard_user");
        await driver.findElement(By.id("password")).sendKeys("secret_sauce");
        await driver.findElement(By.id("login-button")).click();

        await driver.wait(until.elementLocated(By.id("inventory_container")), 10000);

        assert.strictEqual(await driver.getTitle(), "Swag Labs");
        assert.strictEqual(
            await driver.findElement(By.css('*[data-test="title"]')).getText(),
            "Products"
        );
        assert.strictEqual(
            await driver.findElement(By.css(".app_logo")).getText(),
            "Swag Labs"
        );
    });
});