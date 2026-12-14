

export class LoginPage {
  /**  @param {import('@playwright/test').Page} page*/
constructor(page)
{
 this.page = page;
 this.username = page.getByPlaceholder("Username");
 this.password = page.getByPlaceholder("Password");
 this.loginButton = page.getByRole("button", {name:'Login'});
 this.error = page.getByTestId("error");
}

async goto()
{
    await this.page.goto('/');
}

async login(user,pass){

    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
}
}