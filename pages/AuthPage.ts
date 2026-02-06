import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
    readonly submitButton: Locator;
    readonly toggleButton: Locator;

    constructor(page: Page) {
        super(page);
        this.submitButton = page.locator('#auth-submit');
        this.toggleButton = page.locator('#auth-toggle');
    }

    async submit() {
        await this.submitButton.click();
    }

    async toggleMode() {
        await this.toggleButton.click();
    }
}
