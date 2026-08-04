import{test,expect} from '@playwright/test';

test('Playwright Special locators', async({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name: 'Submit'}).click();
    await expect(page.getByText("The Form has been submitted successfully!")).toBeVisible();
    await page.getByRole("link", {name:'Shop'}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
});

test('Test with codegen', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Blackberry $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.getByText('Checkout ( 4 ) (current)').click();
  await page.getByRole('row', { name: 'Blackberry by Sim cart Status' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).click();
  await page.getByRole('textbox', { name: 'Please choose your delivery' }).fill('USA');
  await page.getByText('I agree with the term &').click();
  await page.getByRole('button', { name: 'Purchase' }).click();
  await page.getByText('× Success! Thank you! Your').click();
  await expect(page.locator('app-checkout')).toContainText('Please choose your delivery location. Then click on purchase button');
  await page.locator('html').click();
  await expect(page.getByText('Success!')).toBeVisible();
  await page.locator('html').click();
  await expect(page.getByRole('textbox', { name: 'Please choose your delivery' })).toHaveValue('USA');
  await page.locator('html').click();
  await expect(page.locator('app-checkout')).toMatchAriaSnapshot(`
    - text: Please choose your delivery location. Then click on purchase button
    - textbox "Please choose your delivery location. Then click on purchase button": USA
    - checkbox "I agree with the term & Conditions " [checked]
    - text: I agree with the term & Conditions 
    - button "Purchase"
    `);
});