const playwright = require('playwright');
const { Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { setDefaultTimeout } = require('@cucumber/cucumber');
const report = require('multiple-cucumber-html-reporter');

setDefaultTimeout(30000);

BeforeAll(async () => {
    console.time();
    //global.browser = await playwright['chromium'].launch({ headless: false });
    global.browser = await playwright['chromium'].launch({ headless: !!process.env.CI });
    console.log('Browser launched successfully');
});

AfterAll(async () => {
    await global.browser.close();
    console.timeEnd();
});

Before(async () => {
    global.context = await global.browser.newContext({ ignoreHTTPSErrors: true });
    global.page = await global.context.newPage();
});

After(async function (scenario) {
    let name = scenario.pickle.name.replace(/ /g, '-');
    let result = scenario.result.status;
    if (result === 'FAILED') {
        const screenShot = await global.page.screenshot({ path: `./target/report/${result}-[${name}].png`, fullPage: true });
        console.log("Taken screenshot");
        this.attach(screenShot, 'image/png');
    }
    await global.page.close();
    await global.context.close();
});