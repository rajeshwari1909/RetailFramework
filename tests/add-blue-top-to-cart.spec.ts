import { test, expect } from '../fixtures/baseFixture';

test('login, add Blue Top to cart, and verify item is present', async ({ page, loginPage, productPage }) => {
  await page.goto('https://automationexercise.com');

  await loginPage.navigateToLogin();
  await loginPage.login('Rajeshwari Yadav', 'TestPassword!123');
  await loginPage.verifyLoginSuccess();

  await productPage.navigateToProducts();
  await productPage.searchProduct('Blue Top');
  await productPage.verifySearchResults();
  await productPage.openFirstProduct();

  await productPage.addToCart();
  await productPage.viewCart();

  await productPage.verifyProductAdded();
  await expect(page.locator('#cart_info_table')).toContainText('Blue Top');
});
