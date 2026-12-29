import type { Page } from '@playwright/test';
import { FramePage } from './FramePage';
import { assertions } from '../assertions/assertions';
import { locators, type EmployeeListLocators } from '../locators/locators';

export class EmployeeListPage extends FramePage {

    private readonly el: EmployeeListLocators;

    constructor(page: Page) {
        super(page);
        this.el = locators.employeeList(page);
    }

    /** Searches by ID so the check still works when the list has several pages. */
    async expectEmployeeListed(id: string) {
        await assertions.employeeList.loaded(this.el);
        await this.el.searchBy.selectOption('Emp. ID');
        await this.el.searchFor.fill(id);
        await this.el.searchButton.click();
        await assertions.employeeList.onlyResult(this.el, id);
    }
}
