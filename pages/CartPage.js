export class CartPage{

    /** @param {import('@playwright/test').Page} page */
constructor(page){
  this.page = page;
  this.items = page.getByTestId("inventory-item-name");
  this.checkoutButton = page.getByRole("button",{name:"Checkout"});
    }

   async checkout()
   {
    await this.checkoutButton.click();
   } 

}