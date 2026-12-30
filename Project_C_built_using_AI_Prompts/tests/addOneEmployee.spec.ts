import { test } from '../fixtures/pageFixtures';
import { env } from '../config/env';
import { addEmployee } from '../utils/addEmployeeFlow';
import employee from '../test-data/employee.json';

test.describe('Add one employee', () => {

    test('Adding one employee', {tag: ['@regression','@smoke','@uat']}, async ({ pimPage, addEmployeePage, reviewPage, employeeListPage }) => {
        await pimPage.open();
        await pimPage.expectLoggedInAs(env.username);
        await pimPage.screenshot('HomePage');

        await addEmployee({ pimPage, addEmployeePage, reviewPage, employeeListPage }, employee);
    });
});
