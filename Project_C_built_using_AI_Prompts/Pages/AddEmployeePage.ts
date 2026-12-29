import type { Page } from '@playwright/test';
import { FramePage } from './FramePage';
import { assertions } from '../assertions/assertions';
import { locators, type AddEmployeeLocators } from '../locators/locators';
import type { Employee } from '../utils/employee';

export class AddEmployeePage extends FramePage {

    private readonly el: AddEmployeeLocators;

    constructor(page: Page) {
        super(page);
        this.el = locators.addEmployee(page);
    }

    async expectLoaded() {
        await assertions.addEmployee.loaded(this.el);
    }

    async fillForm(employee: Employee) {
        await this.el.codeInput.fill(employee.id);
        await this.el.lastNameInput.fill(employee.lastName);
        await this.el.firstNameInput.fill(employee.firstName);
        await this.el.middleNameInput.fill(employee.middleName);
        await this.el.nickNameInput.fill(employee.nickName);
        await this.el.photoInput.setInputFiles(employee.photo);
        await assertions.addEmployee.formFilled(this.el, employee);
    }

    async save() {
        await this.el.saveButton.click();
    }
}
