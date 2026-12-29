import { test as setup } from '../fixtures/pageFixtures';
import { AUTH_FILE, env } from '../config/env';

setup('log in once and save the session', async ({ page, loginPage, pimPage }) => {
    await loginPage.open();
    await loginPage.login(env.username, env.password);
    await pimPage.expectLoggedInAs(env.username);
    await page.context().storageState({ path: AUTH_FILE });
});
