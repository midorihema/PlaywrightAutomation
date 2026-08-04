const {test,expect} = require('@playwright/test');


test('Browser context-Validating Error login',async ({page})=>
{
     await page.goto("https://rahulshettyacademy.com/client/");  
     await page.locator("#userEmail").fill("Htest@gmail.com");
     await page.locator("#userPassword").fill("HPassword123!");
     await page.locator("#login").click();
     await page.locator(".card-body b").first().waitFor();
     const titles = await page.locator(".card-body b").allTextContents();
     console.log(titles);

});

test('First Playwright test1',async ({page})=>
{
     await page.goto("https://google.com/");   
     console.log(await page.title());
     await expect(page).toHaveTitle("Google");
});