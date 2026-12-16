import { test, expect } from '../fixtures/pages';
import users from '../test-data/users.json';
test.use({ storageState: { cookies: [], origins: [] } });

test('valid user logs in', async({loginPage,page})=>{

    
    await loginPage.goto();
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
});

for(const u of users.invalid){
test(`login failed tests: ${u.case}`, async({loginPage})=>{

    await loginPage.goto();
    await loginPage.login(u.username, u.password);
     await expect(loginPage.error).toContainText(u.message);
});
};