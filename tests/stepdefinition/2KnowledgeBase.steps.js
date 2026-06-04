import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, expect } from '@playwright/test';


When('User navigates to Cognito login page', async function () {
  await page.waitForTimeout(3000);
  await page.goto('https://naie.staging2.internal');
});

 Then('user login the website username and password', async function () {
    console.log('the user login the website');
 
    await page.getByRole('textbox', { name: 'Username' }).fill('928997');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Ara@2021');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(3000);
});
Then('User creates a new guardrail with required details', async function () {
      await page.waitForTimeout(3000);
  await page.getByRole('link', { name: 'Create...' }).click();

  await page.getByRole('textbox', { name: 'Search' }).click();
  await page.getByRole('textbox', { name: 'Search' }).fill('guard');
await page.getByTestId('template-card-actions--create').first().click();
  await page.getByRole('textbox', { name: 'Guardrail Name' }).click();
  await page.getByRole('textbox', { name: 'Guardrail Name' }).fill('ynkpn-o8');
// this.datasetName = `aravinth-${Math.floor(Math.random() * 1000)}`;
//    await page.getByRole('textbox', { name: 'Embedded Dataset Name' }).fill(datasetName);

  await page.getByRole('textbox', { name: 'Description', exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Description', exact: true })
    .fill('standard saftry guardrail');

  await page.getByRole('textbox', { name: 'Blocked Input Message' }).click();
  await page
    .getByRole('textbox', { name: 'Blocked Input Message' })
    .fill(
      'Sorry I cannot answer this kind of questions which contains "Sensitive informations"'
      
    );

  await page.getByRole('textbox', { name: 'Blocked Output Message' }).click();
  await page
    .getByRole('textbox', { name: 'Blocked Output Message' })
    .fill(
      'Sorry I cannot answer this kind of questions which contains "Sensitive informations"'
    );

  await page.getByRole('textbox', { name: 'Guardrail Version Description' }).click();
  await page
    .getByRole('textbox', { name: 'Guardrail Version Description' })
    .fill('Version 1');

  await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(3000);
});

Then('User configures repository and team information', async function () {
      await page.waitForTimeout(3000);
  await page.getByRole('textbox', { name: 'Owner' }).click();
  await page.getByRole('textbox', { name: 'Owner' }).fill('Cognizant-AIForEnterprise');

  await page.getByRole('textbox', { name: 'Repository' }).click();
  await page.getByRole('textbox', { name: 'Repository' }).fill('QA-ynkpm-17');
  //const repoName = `qa-auto-Aravinth-${Math.floor(Math.random() * 1000)}`;
    //await page.getByRole('textbox', { name: 'Repository' }).fill(repoName);

  await page.getByRole('button', { name: 'Add Item' }).click();

  await page.locator('div').filter({ hasText: /^Team Name$/ }).click();
  await page.getByRole('textbox', { name: 'Team Name' }).fill('Cognizant-AIForEnterprise');

  await page.getByRole('button', { name: 'Review' }).click();
    await page.waitForTimeout(3000);
});

Then('User reviews and successfully creates the guardrail', async function () {
      await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Create' }).click();
  await page.waitForTimeout(16000);

  // Optional validation (update based on UI)
  // await expect(page.locator('text=Guardrail created')).toBeVisible();


  await page.getByRole('link', { name: 'AI Components' }).click();
  await page.getByRole('tab', { name: 'Guardrails' }).click();
    await page.waitForTimeout(30000);

  await page.getByRole('button', { name: 'refresh', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search' }).click();
  //await page.getByRole('textbox', { name: 'Search' }).fill(this.datasetName);
 
  //await expect(page.getByRole('link', { name: this.datasetName })).toBeVisible();
 
  //await page.getByRole('textbox', { name: 'Search' }).fill('ynkpn-o6');
 //await expect(page.getByRole('link', { name: 'ynkpn-o6' })).toBeVisible();
});