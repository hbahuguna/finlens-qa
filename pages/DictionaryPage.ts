import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DictionaryPage extends BasePage {
    readonly searchInput: Locator;
    readonly entryCards: Locator;

    constructor(page: Page) {
        super(page);
        this.searchInput = page.locator('#dictionary-search');
        this.entryCards = page.locator('.entry-card');
    }

    async search(term: string) {
        await this.searchInput.fill(term);
    }

    async getEntryByTerm(term: string) {
        return this.entryCards.filter({ hasText: term });
    }

    async getEntryCount() {
        return await this.entryCards.count();
    }
}
