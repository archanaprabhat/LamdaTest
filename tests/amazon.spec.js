const { test, expect } = require("@playwright/test");

async function getProductPrice(page, productName) {
  await page.goto("https://www.amazon.in");

  await page.locator("#twotabsearchtextbox").fill(productName);
  await page.keyboard.press("Enter");

  const results = page.locator(
    'div.s-main-slot div[data-component-type="s-search-result"]',
  );
  await expect(results.first()).toBeVisible();

  const firstProduct = results.first();

  const priceElement = firstProduct.locator(".a-price .a-offscreen").first();
  await expect(priceElement).toBeVisible();

  const price = await priceElement.innerText();
  console.log(`${productName} Price: ${price}`);

  const addToCartButton = firstProduct.locator(
    'button[name="submit.addToCart"]',
  );
  await expect(addToCartButton).toBeVisible();

  await addToCartButton.click();
}

test("iPhone flow", async ({ page }) => {
  await getProductPrice(page, "iPhone 17 Pro Max");
});

test("Samsung flow", async ({ page }) => {
  await getProductPrice(page, "Samsung Galaxy S26 Ultra");
});
