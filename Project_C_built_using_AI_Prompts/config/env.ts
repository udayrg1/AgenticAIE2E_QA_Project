import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');

// Optional local overrides: copy .env.example to .env
const envFile = path.join(ROOT, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

export const env = {
    // The trailing slash matters: page.goto('login.php') is resolved against this URL
    baseURL: (process.env.BASE_URL || 'http://127.0.0.1/orangehrm-2.5.0.2').replace(/\/*$/, '/'),
    username: process.env.APP_USERNAME || 'playwright',
    password: process.env.APP_PASSWORD || 'playwright',
    employeeFile: process.env.EMPLOYEE_FILE || 'EmpInfo/empData.xlsx',
};

export const AUTH_FILE = path.join(ROOT, 'playwright', '.auth', 'user.json');
