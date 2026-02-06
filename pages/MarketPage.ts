import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MarketPage extends BasePage {
    readonly tickerRows: Locator;

    constructor(page: Page) {
        super(page);
        this.tickerRows = page.locator('.glass:has-text("Market Simulator") .flex.items-center.justify-between');
    }

    async getStockPrice(symbol: string) {
        const row = this.tickerRows.filter({ hasText: symbol });
        const priceText = await row.locator('.font-mono').innerText();
        return parseFloat(priceText.replace('$', '').replace(',', ''));
    }

    async getStockChange(symbol: string) {
        const row = this.tickerRows.filter({ hasText: symbol });
        return await row.locator('.text-xs.font-medium').innerText();
    }
}
