
export class CheckoutPage{

    /**@param {import('@playwright/test').Page} page */
    constructor(page)
    {
    this.page=page;
    this.firstName =  page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.postalCode = page.getByTestId("postalCode");
    this.continueButton =  page.getByRole("button", {name : "Continue"});
    this.finishButton = page.getByRole("button",{name:"Finish"});
    this.subtotal = page.getByTestId("subtotal-label");
    this.tax = page.getByTestId("tax-label");
    this.total = page.getByTestId("total-label"); 
    this.completeHeader = page.getByTestId("complete-header");
    }

  async fillDetails(first,last,postcode)
  {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(postcode);
  }

  async continue()
  {
    await this.continueButton.click();
  }

  async finish()
  {
    await this.finishButton.click();
  }

  async getAmount()
  {
   const subTotal = parseFloat((await this.subtotal.innerText()).replace(/[^0-9.-]/g,""));
   const tax =  parseFloat((await this.tax.innerText()).replace(/[^0-9.-]/g,""));
   const overallTotal = parseFloat((await this.total.innerText()).replace(/[^0-9.-]/g,"")) ;
   const finalPrice = subTotal+tax;
   console.log("product price with tax : "+ finalPrice);
   return { subTotal,tax, overallTotal,finalPrice};

  }
}