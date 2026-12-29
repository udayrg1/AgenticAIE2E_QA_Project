import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { assertions } from '../assertions/assertions';
import { locators, type PimLocators } from '../locators/locators';
import loginData from '../test-data/login.json';

/** Home page with the top menu (PIM). */
export class PimPage extends BasePage {

    private readonly el: PimLocators;

    constructor(page: Page) {
        super(page);
        this.el = locators.pim(page);
    }

    /** Opens the home page directly; needs a logged-in session. */
    async open() {
        await this.goto('index.php', loginData.homePageTitle);
    }

    async expectLoggedInAs(username: string) {
        await assertions.pim.loggedInAs(this.el, username);
    }

    async openAddEmployee() {
        await this.el.pimMenu.hover();
        await this.el.addEmployeeLink.click();
    }
}
