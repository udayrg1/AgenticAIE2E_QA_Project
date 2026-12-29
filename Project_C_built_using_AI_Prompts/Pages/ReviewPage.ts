import type { Page } from '@playwright/test';
import { FramePage } from './FramePage';
import { assertions } from '../assertions/assertions';
import { locators, type ReviewLocators } from '../locators/locators';
import type { Employee } from '../utils/employee';

/** Employee details page shown after saving. */
export class ReviewPage extends FramePage {

    private readonly el: ReviewLocators;

    constructor(page: Page) {
        super(page);
        this.el = locators.review(page);
    }

    async expectSaved(employee: Employee) {
        await assertions.review.saved(this.el, employee);
    }
}
