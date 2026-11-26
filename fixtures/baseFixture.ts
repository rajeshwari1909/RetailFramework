import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { RegisterPage } from '../pages/RegisterPage';
type AppFixtures = {
  loginPage: LoginPage;
  productPage: ProductPage;
  registerPage: RegisterPage;
};
//extending Playwright's default test and adding our custom page objects.
export const test = base.extend<AppFixtures>({

  //Create a LoginPage object and provide it to the test.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  registerPage: async ({ page }, use) => {
  await use(new RegisterPage(page));
},
});

export { expect };
