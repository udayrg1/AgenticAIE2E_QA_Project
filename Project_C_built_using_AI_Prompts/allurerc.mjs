import { defineConfig } from 'allure';

export default defineConfig({
    name: 'OrangeHRM Test Report',
    output: './allure-report',
    plugins: {
        awesome: {
            options: {
                // One self-contained index.html that opens without a web server
                singleFile: true,
            },
        },
    },
});
