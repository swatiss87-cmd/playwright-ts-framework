import { test, expect } from '../fixtures/pages';

test('valid user logs in', async({loginPage,page})=>{

    
    await loginPage.goto('/');
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
});

test('locked out user', async({loginPage, page})=>{

    await loginPage.goto('/');
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
     await expect(page.getByRole("alert")).toContainText("locked out");
});

test('add to card test', async({loginPage, inventoryPage, page})=>{

    await loginPage.goto('/');
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await inventoryPage.addToCart("Sauce Labs Onesie");
    await expect(inventoryPage.cartBadge).toHaveText("1");
});

test('sort by price test', async({loginPage, inventoryPage, page})=>{

    await loginPage.goto('/');
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await inventoryPage.sortBy("lohi");
    const prices = await inventoryPage.getPrices();
    console.log(prices);
    const sortedPrices = [...prices].sort((a,b)=>a-b);
    await expect(sortedPrices).toEqual(prices);
});

test('add an item', async({loginPage, inventoryPage, cartPage, checkoutPage, page})=>{

    await loginPage.goto('/');
    await loginPage.login(process.env.SAUCE_USER, process.env.SAUCE_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await inventoryPage.addToCart("Sauce Labs Onesie");
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart/);
    await expect(page.getByTestId("cart-list").getByTestId("inventory-item-name")).toHaveText(["Sauce Labs Onesie"]);
    await cartPage.checkout();
    await expect(page.getByTestId("title")).toBeVisible();
    await checkoutPage.fillDetails('standard_user','secret_sauce','390009');
    await checkoutPage.continue();
    await expect(page.getByTestId("inventory-item-name")).toBeVisible();
    const {overallTotal, finalPrice} = await checkoutPage.getAmount();
    expect(overallTotal).toEqual(finalPrice);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
    const cofirmationMsg =  await page.getByTestId("complete-header").textContent();
    console.log(cofirmationMsg)
 });