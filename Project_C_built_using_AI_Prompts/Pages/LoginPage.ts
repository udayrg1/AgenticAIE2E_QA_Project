import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { assertions } from '../assertions/assertions';
import { locators, type LoginLocators } from '../locators/locators';
import loginData from '../test-data/login.json';

export class LoginPage extends BasePage {

    private readonly el: LoginLocators;

    constructor(page: Page) {
        super(page);
        this.el = locators.login(page);
    }

    async open() {
        await this.goto('login.php', loginData.loginPageTitle);
        await assertions.login.formVisible(this.el);
    }

    async login(username: string, password: string) {
        await this.el.usernameInput.fill(username);
        await this.el.passwordInput.fill(password);
        await this.el.loginButton.click();
        await assertions.pageTitle(this.page, loginData.homePageTitle);
    }

    async expectCompanyLogo() {
        await assertions.login.companyLogo(this.el);
    }

    async expectEmployeeImage() {
        await assertions.login.employeeImage(this.el);
    }

    async expectIntroText() {
        await assertions.login.introText(this.el, loginData.introText);
    }
}
