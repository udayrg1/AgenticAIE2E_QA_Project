import { test } from '../fixtures/pageFixtures';
import { env } from '../config/env';
import { addEmployee } from '../utils/addEmployeeFlow';
import { readEmployees } from '../utils/excelReader';

const employees = readEmployees(env.employeeFile, 'empDetails');

test.describe('Add multiple employees from Excel', () => {

    for (const employee of employees) {
        test(`Adding employee ${employee.id} ${employee.lastName}`, {tag: ['@smoke', '@regression', '@uat']}, async ({ pimPage, addEmployeePage, reviewPage, employeeListPage }) => {
            await pimPage.open();
            await addEmployee({ pimPage, addEmployeePage, reviewPage, employeeListPage }, employee);
        });
    }
});
