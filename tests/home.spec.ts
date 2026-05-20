import { test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Home nstech', () => {
  test('deve carregar a pagina inicial com conteudo institucional @smoke @home', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await homePage.expectHomePageAvailable();
  });

  test('deve exibir o topo da home com navegacao principal @visual @top @home', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await homePage.expectTopNavigationVisible();
  });
});
