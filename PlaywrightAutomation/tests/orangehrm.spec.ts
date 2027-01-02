import test, { expect, Locator } from "@playwright/test";

test('invalid login test on orangehrm demo site', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.getByRole('textbox', { name: 'Username' }).fill('');
    await page.locator("//input[@name='password']").fill('');

    await page.getByRole('button', { name : ' Login ' }).click();

    const noOfErrorsShown = page.getByText('Required', { exact: true });
    await expect(noOfErrorsShown).toHaveCount(2);
    console.log(noOfErrorsShown);

    //await expect(noOfErrorsShown.nth(0)).toBeVisible();
    //await expect(noOfErrorsShown.nth(1)).toBeVisible();
    // await expect(noOfErrorsShown.nth(0)).toHaveText('Required');
    // console.log(await noOfErrorsShown.nth(0).innerText());
    // await expect(noOfErrorsShown.nth(1)).toHaveText('Required');

    //another method to validate specific field   
    const usernameError = page
    .locator('.oxd-input-group')
    .filter({ has: page.getByPlaceholder('Username') })
    .getByText('Required');

    await expect(usernameError).toBeVisible();
    //await expect(usernameError).toHaveText('Required');
    console.log(await usernameError.innerText());
    
});

