import type { Page } from '@playwright/test';
import { assertions } from '../assertions/assertions';

/** Parent of every page object. */
export abstract class BasePage {

    constructor(protected readonly page: Page) {}

    protected async goto(path: string, title: string) {
        await this.page.goto(path);
        await assertions.pageTitle(this.page, title);
    }

    async screenshot(name: string) {
        await this.page.screenshot({ path: `test-proofs/${name}.jpg` });
    }
}
