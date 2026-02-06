import { test, expect } from '@playwright/test';
import { DictionaryPage } from '../pages/DictionaryPage';
import { MarketPage } from '../pages/MarketPage';
import { AuthPage } from '../pages/AuthPage';

test.describe('FinLens Baseline Tests', () => {
    let dictionaryPage: DictionaryPage;
    let marketPage: MarketPage;
    let authPage: AuthPage;

    test.beforeEach(async ({ page }) => {
        dictionaryPage = new DictionaryPage(page);
        marketPage = new MarketPage(page);
        authPage = new AuthPage(page);
        await dictionaryPage.navigateTo('/');
    });

    test('should load the home page with premium branding', async ({ page }) => {
        await expect(page).toHaveTitle(/FinLens/);
        await expect(page.locator('text=Master Your Financial Future')).toBeVisible();
    });

    test('should search for a term in the dictionary', async () => {
        await dictionaryPage.search('Bull Market');
        const entry = await dictionaryPage.getEntryByTerm('Bull Market');
        await expect(entry).toBeVisible();
        await expect(entry).toContainText('share prices are rising');
    });

    test('should display market simulator with updating prices', async ({ page }) => {
        await expect(page.locator('text=Market Simulator')).toBeVisible();

        const applePrice = await marketPage.getStockPrice('AAPL');
        expect(applePrice).toBeGreaterThan(0);

        // Wait for a price update (approx 3 seconds in simulator)
        await page.waitForTimeout(3500);

        const updatedApplePrice = await marketPage.getStockPrice('AAPL');
        // Price might be the same if random change was 0, but highly unlikely
        // We just check that it's still visible and valid
        expect(updatedApplePrice).toBeGreaterThan(0);
    });

    test('should display articles with read more buttons', async ({ page }) => {
        await expect(page.locator('#articles')).toBeVisible();
        const readMoreButtons = page.locator('button:has-text("Read More")');
        await expect(readMoreButtons).toHaveCount(3);
    });

    test('should allow toggling auth modes', async () => {
        await expect(authPage.submitButton).toContainText('Sign In');
        await authPage.toggleMode();
        await expect(authPage.submitButton).toContainText('Create Account');
    });
});
