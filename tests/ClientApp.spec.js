const {test,expect} = require('@playwright/test');


test('First Playwright test',async ({browser})=>
{
    const context= await browser.newContext();
    const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");  
     console.log(await page.title());
     await page.locator("#username").fill("rahul");
     await page.locator("[type='password']").fill("learning");
     await page.locator("input#terms").click();
     await page.locator("#signInBtn").click();
     console.log(await page.locator("[style*='block']").textContent());
     await expect(page.locator("[style*='block']")).toContainText('Incorrect');

});

test('First Playwright test1',async ({page})=>
{
     await page.goto("https://google.com/");   
     console.log(await page.title());
     await expect(page).toHaveTitle("Google");
});