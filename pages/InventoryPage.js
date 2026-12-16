
export class InventoryPage {
  constructor(page) {
    this.page = page;
    // fill in 4 locators from your T3 and T4 tests:
    this.sortDropdown = page.getByTestId("product-sort-container");
    this.prices = page.getByTestId("inventory-item-price");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }
  
  async addToCart(productName) {

    await this.page.getByTestId("inventory-item").filter({hasText :productName}).getByRole("button", {name :'Add to cart'}).click();
    //await expect(this.cartBadge).toHaveText("1");
    // inventory-item, filter by hasText productName, then button 'Add to cart'
     } 

  async sortBy(option) {
    // selectOption on this.sortDropdown
    await this.sortDropdown.selectOption(option);
  }

  async getPrices() {
    // allTextContents on this.prices, then map to numbers (your T4 code), and return them
    const priceList = await this.prices.allTextContents();
    return priceList.map(p => parseFloat(p.replace(/[^0-9.-]/g, "")));
    
  }

  async openCart() {
    await this.cartLink.click();
    // click this.cartLink
  }
}