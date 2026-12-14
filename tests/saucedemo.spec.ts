import { test, expect } from '@playwright/test';

test('valid user can log in', async({page})=>{


    await page.goto('/');
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name : "Login"}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
})

test('locked out user test', async({page})=>{

    await page.goto('/');
    await page.getByPlaceholder("Username").fill("locked_out_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name : "Login"}).click();
    await expect(page.getByRole("alert")).toContainText("locked out");
})

test('add to card test', async({page})=>{

    await page.goto('/');
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name : "Login"}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
})

test('sort by price test', async({page})=>{

    await page.goto('/');
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name : "Login"}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await page.getByTestId("product-sort-container").click();
    await page.getByTestId("product-sort-container").selectOption("lohi");
    const allPrices = await page.getByTestId("inventory-item-price").allTextContents();

    const sortedPrices = allPrices.map(p => parseFloat(p.replace('$',''))); // /[^0-9.-]/g

    console.log(sortedPrices);

    const newSortedPrices = [...sortedPrices].sort((a,b) => a-b);

    expect(sortedPrices).toEqual(newSortedPrices)

    console.log("manually sorted list :" +newSortedPrices)

})

test('add an item', async({page})=>{

    await page.goto('/');
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", {name : "Login"}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText("Products")).toBeVisible();
    await page.getByTestId("add-to-cart-sauce-labs-fleece-jacket").click();
    await expect(page.getByTestId("shopping-cart-badge")).toHaveText("1");
    await page.getByTestId("shopping-cart-badge").click();
    await expect(page).toHaveURL(/cart/);
   await expect(page.getByTestId("cart-list").getByTestId("inventory-item-name")).toHaveText(["Sauce Labs Fleece Jacket"]);
    await page.getByRole("button", {name : "Checkout"}).click();
    await expect(page.getByTestId("title")).toBeVisible();
    await page.getByPlaceholder("First Name").fill("Standard");
    await page.getByPlaceholder("Last Name").fill("User");
    await page.getByTestId("postalCode").fill("201301");
    await page.getByRole("button", {name : "Continue"}).click();
    await expect(page.getByTestId("inventory-item-name")).toHaveText("Sauce Labs Fleece Jacket");

    const itemPriceLabel = await page.getByTestId("subtotal-label").innerText();
    const itemPrice = parseFloat(itemPriceLabel.replace(/[^0-9.-]/g,""));
    console.log(itemPrice); 
    
    const taxLabel = await page.getByTestId("tax-label").innerText();
    const taxAmt = parseFloat(taxLabel.replace(/[^0-9.-]/g, ""));

    const finalPrice = itemPrice + taxAmt;
    console.log("Final Price : " + finalPrice);

    const totalPriceLabel =await page.getByTestId("total-label").innerText();
    const totalPrice = parseFloat(totalPriceLabel.replace(/[^0-9.-]/g,""));
    console.log("Total Price: " +totalPrice);

    expect(totalPrice).toEqual(finalPrice);

    await page.getByRole("button",{name:"Finish"}).click();
    // await expect(page.getByTestId("complete-header")).toBeVisible();
    await expect(page.getByTestId("complete-header")).toHaveText("Thank you for your order!");
    const cofirmationMsg =  await page.getByTestId("complete-header").textContent();
    console.log(cofirmationMsg)
  

})