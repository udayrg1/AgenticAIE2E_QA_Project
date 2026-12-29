/** Every assertion in the framework. */
import { expect, type Page } from '@playwright/test';
import type {
    LoginLocators,
    PimLocators,
    AddEmployeeLocators,
    ReviewLocators,
    EmployeeListLocators,
} from '../locators/locators';
import type { Employee } from '../utils/employee';

export const assertions = {

    pageTitle: async (page: Page, title: string) => {
        await expect(page).toHaveTitle(title);
    },

    login: {
        formVisible: async (el: LoginLocators) => {
            await expect(el.loginButton).toBeVisible();
        },
        companyLogo: async (el: LoginLocators) => {
            await expect(el.companyLogo).toBeVisible();
            await expect(el.companyLogo).toHaveAttribute('src', /orange_new_02/);
        },
        employeeImage: async (el: LoginLocators) => {
            await expect(el.employeeImage).toBeVisible();
            await expect(el.employeeImage).toHaveAttribute('src', /orange_new_13/);
        },
        introText: async (el: LoginLocators, text: string) => {
            await expect(el.introText).toContainText(text);
        },
    },

    pim: {
        loggedInAs: async (el: PimLocators, username: string) => {
            await expect(el.welcomeMessage(username)).toBeVisible();
        },
    },

    addEmployee: {
        loaded: async (el: AddEmployeeLocators) => {
            await expect(el.heading).toBeVisible();
        },
        formFilled: async (el: AddEmployeeLocators, employee: Employee) => {
            await expect(el.firstNameInput).toHaveValue(employee.firstName);
        },
    },

    review: {
        saved: async (el: ReviewLocators, employee: Employee) => {
            await expect(el.heading).toBeVisible();
            await expect(el.codeInput).toHaveValue(employee.id);
            await expect(el.lastNameInput).toHaveValue(employee.lastName);
            await expect(el.firstNameInput).toHaveValue(employee.firstName);
        },
    },

    employeeList: {
        loaded: async (el: EmployeeListLocators) => {
            await expect(el.heading).toBeVisible();
        },
        onlyResult: async (el: EmployeeListLocators, id: string) => {
            // Header row plus one result proves the search has been applied
            await expect(el.rows).toHaveCount(2);
            await expect(el.cell(id)).toBeVisible();
        },
    },
};
