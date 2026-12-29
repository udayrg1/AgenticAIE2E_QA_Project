import XLSX from 'xlsx';
import type { Employee } from './employee';

type EmployeeRow = Record<'Empid' | 'EmpFirst' | 'EmpLast' | 'EmpMid' | 'EmiNick', string | number>;

export function readEmployees(filePath: string, sheetName: string): Employee[] {
    const sheet = XLSX.readFile(filePath).Sheets[sheetName];
    if (!sheet) throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);

    return XLSX.utils.sheet_to_json<EmployeeRow>(sheet).map((row) => ({
        id: String(row.Empid),
        // Same mapping as the original test: the EmpFirst column goes into the Last Name field
        lastName: String(row.EmpFirst),
        firstName: String(row.EmpLast),
        middleName: String(row.EmpMid),
        nickName: String(row.EmiNick),
        photo: `EmpPhotos/${row.EmpFirst}.jpg`,
    }));
}
