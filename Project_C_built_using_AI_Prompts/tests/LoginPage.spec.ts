import { test } from '../fixtures/pageFixtures';
import { env } from '../config/env';

test.describe('Handling loginpage', () => {

    test.beforeEach(async ({ loginPage }) => {
        // open() also asserts the page title
        await loginPage.open();
    });

    test('Check the orange HRM logo', async ({ loginPage }) => {
        await loginPage.expectCompanyLogo();
    });

    test('Check the employee logo', async ({ loginPage }) => {
        await loginPage.expectEmployeeImage();
    });

    test('Check the text in the loginpage', async ({ loginPage }) => {
        await loginPage.expectIntroText();
    });

    test('Login into the application', async ({ loginPage, pimPage }) => {
        await loginPage.login(env.username, env.password);
        await pimPage.expectLoggedInAs(env.username);
    });
});
