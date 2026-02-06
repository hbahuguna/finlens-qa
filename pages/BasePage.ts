import { Page } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) { }

    async navigateTo(path: string = '/') {
        await this.page.goto(`http://localhost:3000${path}`);
    }

    async waitForAnimateIn() {
        await this.page.waitForSelector('.animate-fade-in');
    }
}
