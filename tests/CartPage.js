class CartPage {
    items = ["pencil", "eraser", "sharpner", "protractor"];

    add(name) {
        this.items.push(name);
    }

    count() {
            console.log(this.items.length);
            
}
}

const cart = new CartPage();
cart.add("pen");
cart.count();
cart.add("ruler");
console.log(cart.items);
cart.count();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function loginFlow()
{
console.log("Enter Username");
console.log("Enter Password");
console.log("click Login");
console.log("Dashboard visible")
}

loginFlow();