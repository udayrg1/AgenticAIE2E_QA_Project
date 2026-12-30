import { defineConfig, devices } from '@playwright/test';
import { AUTH_FILE, env } from './config/env';

export default defineConfig({
    testDir: './tests',
    // All tests share one OrangeHRM database, so they run one at a time
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    workers: process.env.CI ? 1 : 0,
    /* Retry on CI only */
    retries: process.env.CI ? 1 : 0,
    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright', {
            resultsDir: 'allure-results',
            environmentInfo: { baseURL: env.baseURL, node: process.version, os: process.platform },
        }],
    ],

    use: {
        baseURL: env.baseURL,
        // Lets getByTestId() find elements by their name attribute (this app has no test ids)
        testIdAttribute: 'name',
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },

    projects: [
        // Logs in once and saves the session
        {
            name: 'setup',
            testDir: './auth',
            testMatch: /.*\.setup\.ts/,
        },
        // Login tests start logged out
        {
            name: 'login',
            testMatch: /LoginPage\.spec\.ts/,
            use: { ...devices['Desktop Chrome'] },
        },
        // All other tests reuse the saved session
        {
            name: 'chromium',
            testIgnore: /LoginPage\.spec\.ts/,
            use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
            dependencies: ['setup'],
        },

        // {
        //     name: 'firefox',
        //     testIgnore: /LoginPage\.spec\.ts/,
        //     use: { ...devices['Desktop Firefox'], storageState: AUTH_FILE },
        //     dependencies: ['setup'],
        // },

        // {
        //     name: 'webkit',
        //     testIgnore: /LoginPage\.spec\.ts/,
        //     use: { ...devices['Desktop Safari'], storageState: AUTH_FILE },
        //     dependencies: ['setup'],
        // },
    ],
});
