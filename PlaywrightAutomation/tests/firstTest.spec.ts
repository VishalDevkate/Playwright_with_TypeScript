import test, { expect } from "@playwright/test";

test("first test case- verify page title", async ({page})=>{
    await page.goto("https://sauce-demo.myshopify.com/account/login");
    let actualPageTitle = await page.title();
    console.log(`actualPageTitle: ${actualPageTitle}`);
    expect(actualPageTitle).toStrictEqual("Account – Sauce Demo");

});


test("2nd test- fetch user profile with await", async ({ request }) => {
  // 1. Pauses here until the server actually responds
  const response = await request.get("https://example.com");

  // 2. Runs AFTER the response arrives—'response' is now the resolved APIResponse
  // ✅ PASSES: response.status() is 200
  expect(response.status()).toBe(200);
});