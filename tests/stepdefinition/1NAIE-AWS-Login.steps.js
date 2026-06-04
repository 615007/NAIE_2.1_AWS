const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');



Given('the user has launched the NAIE application', async function () {
    console.log('the user has launched the NAIE application');
    await page.goto('https://naie.staging2.internal');
    
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('615007');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Royce@7321@7321');

    await page.waitForTimeout(3000); // Keep if explicit wait is needed

    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(3000); // Keep if explicit wait is needed

        //await page.waitForTimeout(3000); // Keep if explicit wait is needed

    });
