import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { PimPage } from '../Pages/PimPage';
import { AddEmployeePage } from '../Pages/AddEmployeePage';
import { ReviewPage } from '../Pages/ReviewPage';
import { EmployeeListPage } from '../Pages/EmployeeListPage';

type PageFixtures = {
    loginPage: LoginPage;
    pimPage: PimPage;
    addEmployeePage: AddEmployeePage;
    reviewPage: ReviewPage;
    employeeListPage: EmployeeListPage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    pimPage: async ({ page }, use) => {
        await use(new PimPage(page));
    },
    addEmployeePage: async ({ page }, use) => {
        await use(new AddEmployeePage(page));
    },
    reviewPage: async ({ page }, use) => {
        await use(new ReviewPage(page));
    },
    employeeListPage: async ({ page }, use) => {
        await use(new EmployeeListPage(page));
    },
});

export { expect };
