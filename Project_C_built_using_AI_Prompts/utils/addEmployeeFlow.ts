import type { AddEmployeePage } from '../Pages/AddEmployeePage';
import type { EmployeeListPage } from '../Pages/EmployeeListPage';
import type { PimPage } from '../Pages/PimPage';
import type { ReviewPage } from '../Pages/ReviewPage';
import type { Employee } from './employee';

interface Pages {
    pimPage: PimPage;
    addEmployeePage: AddEmployeePage;
    reviewPage: ReviewPage;
    employeeListPage: EmployeeListPage;
}

/** Adds one employee from the home page and verifies it was saved. */
export async function addEmployee(pages: Pages, employee: Employee) {
    const { pimPage, addEmployeePage, reviewPage, employeeListPage } = pages;
    const proof = employee.lastName;

    await pimPage.openAddEmployee();
    await addEmployeePage.expectLoaded();
    await addEmployeePage.fillForm(employee);
    await addEmployeePage.screenshot(`${proof}_BeforeSave`);
    await addEmployeePage.save();

    await reviewPage.expectSaved(employee);
    await reviewPage.screenshot(`${proof}_AfterSave`);
    await reviewPage.goBack();

    await employeeListPage.expectEmployeeListed(employee.id);
    await employeeListPage.screenshot(`${proof}_AfterAdding`);
}
