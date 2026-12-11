import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const { Given, When, Then } = createBdd();

Given('que el usuario navega a la página de inicio de sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
});

When('ingresa su usuario y contraseña válidos', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.APP_USER!, process.env.APP_PASSWORD!);
});

Then('debería acceder al panel principal', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);

  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
  await expect(dashboardPage.dashboardHeading).toBeVisible();
});
