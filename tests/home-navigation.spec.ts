// spec: automation-exercise-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Home and Navigation', () => {
  test('Verify home page loads and primary navigation', async ({ page }) => {
    // 1. Open https://automationexercise.com/
    await page.goto('https://automationexercise.com/');

    await expect(page).toHaveTitle('Automation Exercise');

    // Verify primary navigation links are visible
    await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/products"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/view_cart"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/login"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/test_cases"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/api_list"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="https://www.youtube.com/c/AutomationExercise"]')).toBeVisible();
    await expect(page.locator('header .navbar-nav a[href="/contact_us"]')).toBeVisible();

    // Verify main content and sidebar sections are visible
    await expect(page.getByRole('heading', { name: 'Category' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brands' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Features Items' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'recommended items' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Subscription' })).toBeVisible();
  });
});
