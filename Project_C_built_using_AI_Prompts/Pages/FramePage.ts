import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { locators, type FrameLocators } from '../locators/locators';

/** Parent of the pages that OrangeHRM renders inside the "rightMenu" iframe. */
export abstract class FramePage extends BasePage {

    private readonly frameElements: FrameLocators;

    constructor(page: Page) {
        super(page);
        this.frameElements = locators.frame(page);
    }

    async goBack() {
        await this.frameElements.backButton.click();
    }
}
