/**
 * Every locator in the framework.
 *
 * getByTestId() finds elements by their name attribute (testIdAttribute in playwright.config.ts).
 */
import type { Page } from '@playwright/test';

/** Most PIM screens are rendered inside this iframe. */
const rightMenu = (page: Page) => page.getByTestId('rightMenu').contentFrame();

export const locators = {

    login: (page: Page) => {
        const loginButton = page.getByRole('button', { name: 'Login' });
        return {
            // These inputs have no <label>
            usernameInput: page.getByTestId('txtUserName'),
            passwordInput: page.getByTestId('txtPassword'),
            loginButton,
            // The images have no alt text; assertions.login checks their src
            companyLogo: page.getByRole('img').first(),
            employeeImage: page
                .getByRole('cell')
                .filter({ has: page.getByRole('img') })
                .filter({ has: loginButton })
                .last()
                .getByRole('img'),
            introText: page.getByText('comes as a comprehensive solution'),
        };
    },

    pim: (page: Page) => ({
        pimMenu: page.getByRole('link', { name: 'PIM', exact: true }),
        addEmployeeLink: page.getByRole('link', { name: 'Add Employee' }),
        welcomeMessage: (username: string) => page.getByText(`Welcome ${username}`),
    }),

    frame: (page: Page) => ({
        backButton: rightMenu(page).getByRole('button', { name: 'Back' }),
    }),

    addEmployee: (page: Page) => {
        const frame = rightMenu(page);
        return {
            heading: frame.getByRole('heading', { name: 'PIM : Add Employee' }),
            codeInput: frame.getByRole('textbox', { name: 'Code', exact: true }),
            lastNameInput: frame.getByRole('textbox', { name: 'Last Name' }),
            // The First Name box has no accessible label
            firstNameInput: frame.getByTestId('txtEmpFirstName'),
            middleNameInput: frame.getByRole('textbox', { name: 'Middle Name' }),
            nickNameInput: frame.getByRole('textbox', { name: 'Nick Name' }),
            photoInput: frame.getByRole('button', { name: 'Photo' }),
            saveButton: frame.getByRole('button', { name: 'Save' }),
        };
    },

    review: (page: Page) => {
        const frame = rightMenu(page);
        return {
            heading: frame.getByRole('heading', { name: 'Personal Details' }),
            codeInput: frame.getByRole('textbox', { name: 'Code' }),
            lastNameInput: frame.getByRole('textbox', { name: 'Last Name' }),
            firstNameInput: frame.getByRole('textbox', { name: 'First Name' }),
        };
    },

    employeeList: (page: Page) => {
        const frame = rightMenu(page);
        return {
            heading: frame.getByRole('heading', { name: 'Employee Information' }),
            searchBy: frame.getByRole('combobox', { name: 'Search By:' }),
            searchFor: frame.getByRole('textbox', { name: 'Search For:' }),
            searchButton: frame.getByRole('button', { name: 'Search' }),
            rows: frame.getByRole('row'),
            cell: (text: string) => frame.getByRole('cell', { name: text, exact: true }),
        };
    },
};

export type LoginLocators = ReturnType<typeof locators.login>;
export type PimLocators = ReturnType<typeof locators.pim>;
export type FrameLocators = ReturnType<typeof locators.frame>;
export type AddEmployeeLocators = ReturnType<typeof locators.addEmployee>;
export type ReviewLocators = ReturnType<typeof locators.review>;
export type EmployeeListLocators = ReturnType<typeof locators.employeeList>;
