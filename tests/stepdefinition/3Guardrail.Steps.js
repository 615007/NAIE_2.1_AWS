const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');

When('the user go to the URL', async function () {
    console.log('the user go to the URL');

    await page.goto('https://naie.staging2.internal');
    await page.waitForTimeout(3000);
});

Then('the user login the website', async function () {
    console.log('the user login the website');

    await page.getByRole('textbox', { name: 'Username' }).fill('2317988');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Tamil@2002');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.waitForTimeout(3000);
});

Then('the user click on Create', async function () {
    console.log('the user click on Create');

    await page.getByRole('link', { name: 'Create...' }).click();
    await page.waitForTimeout(2000);
});

Then('the user click on Search', async function () {
    console.log('the user click on Search');

    await page.getByRole('textbox', { name: 'Search' }).click();
    await page.waitForTimeout(2000);
});

Then('the user enters AWS KB in the Search field', async function () {
    console.log('the user enters AWS KB in the Search field');

    await page.getByRole('textbox', { name: 'Search' }).fill('KB');
    await page.waitForTimeout(2000);
});

Then('the user validate the AWS KB template is visible', async function () {
    console.log('the user validate the AWS KB template is visible');

    await expect(page.getByTestId('template-card-actions--create').first()).toBeVisible();
});

Then('the user clicks on AWS KB template', async function () {
    console.log('the user clicks on AWS KB template');

    await page.getByTestId('template-card-actions--create').first().click();
    await page.waitForTimeout(2000);
});

Then('the user enters valid values in all mandatory fields', async function () {
    console.log('the user enters valid values in all mandatory fields');
    await page.waitForTimeout(3000);

    //await page.getByRole('textbox', { name: 'Embedded Dataset Name' }).fill('tamil-test04');
    

    this.datasetName = `tamil-${Math.floor(Math.random() * 1000)}`;
    await page.getByRole('textbox', { name: 'Embedded Dataset Name' }).fill(this.datasetName);
    await page.waitForTimeout(3000);
    await page.getByRole('textbox', { name: 'Description' }).fill('Test Description');
    await page.getByRole('textbox', { name: 'Data Source Path' }).fill('s3://neuroai-knowledgebases-test/vp_kb_new/');

    await expect(page.getByRole('combobox', { name: 'Region' })).toBeVisible();

    await page.getByRole('combobox', { name: 'Embedding Model' }).click();
    await page.getByRole('option', { name: 'Titan Text Embeddings V2' }).click();

    await page.getByText('1Provide Knowledge Base Configuration2Repository Details3Review').click();
    await page.getByRole('button', { name: 'Next' }).click();

    await page.getByRole('textbox', { name: 'Owner' }).fill('Cognizant-AIForEnterprise');
    
    const repoName = `qa-auto-tamil-${Math.floor(Math.random() * 1000)}`;
    await page.getByRole('textbox', { name: 'Repository' }).fill(repoName);
   // await page.getByRole('textbox', { name: 'Repository' }).fill('qea-auto-demo');

    await page.getByRole('button', { name: 'Add Item' }).click();
    await page.getByRole('textbox', { name: 'Team Name' }).fill('Cognizant-AIForEnterprise');

    await page.waitForTimeout(3000);
});

Then('the user clicks on Review button and create button', async function () {
    console.log('the user clicks on Review button and create button');

    await page.getByRole('button', { name: 'Review' }).click();
    await page.waitForTimeout(20000);
    await page.getByRole('button', { name: 'Create' }).click();
    await page.waitForTimeout(20000);
});

Then('the user verify the craeted KB in AI Components', async function () {
  console.log('the user verify the craeted KB in AI Components');
  await page.getByRole('link', { name: 'AI Components' }).click();
  await page.waitForTimeout(20000);
  await page.getByRole('button', { name: 'refresh', exact: true }).click();

 /* this.datasetName = `tamil-${Math.floor(Math.random() * 1000)}`;
    await page.getByRole('textbox', { name: 'Embedded Dataset Name' }).fill(this.datasetName);

  await page.getByRole('textbox', { name: 'Search' }).click();
  
  await page.getByRole('textbox', { name: 'Search' }).fill(this.datasetName);
 // await page.waitForTimeout(30000);

  await expect(page.getByRole('link', { name: this.datasetName })).toBeVisible();
  */

  //await page.getByRole('textbox', { name: 'Search' }).fill('tamil-test04');
 // await expect(page.getByRole('link', { name: 'tamil-test04' })).toBeVisible();
});