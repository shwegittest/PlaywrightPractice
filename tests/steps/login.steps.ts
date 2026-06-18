import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from 'playwright';
import { expect } from '@playwright/test';

let browser: Browser;
let page: Page;

Before(async function () {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
});

After(async function () {
  if (page) await page.close();
  if (browser) await browser.close();
});

Given('I navigate to the login page', async function () {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
});

When('I enter invalid credentials', async function () {
  await page.fill('#username, input[name="username"]', 'invalid-user');
  await page.fill('#password, input[name="password"]', 'wrong-password');
  await page.click('button[type="submit"], input[type="submit"], #submit');
});

Then('I should see an error message', async function () {
  const error = page.locator('text=/invalid|error|incorrect/i');
  await expect(error).toBeVisible();
});

When('I enter valid credentials', async function () {
  await page.fill('#username, input[name="username"]', 'student');
  await page.fill('#password, input[name="password"]', 'Password123');
  await page.click('button[type="submit"], input[type="submit"], #submit');
});

Then('I should see the homepage', async function () {
  const success = page.locator('text=Logged In Successfully');
  await expect(success).toBeVisible();
});
