import { Page } from "@playwright/test";

export class Loginpage{
    readonly page: Page;
    readonly loginLink = '#login2';

    constructor(page){}
}






/*import { Page } from '@playwright/test';
 
export class Loginpage {
    readonly page: Page;
    readonly loginLink = '#login2';
    readonly usernameInput = '#loginusername';
    readonly passwordInput = '#loginpassword';
    readonly loginButton = '//button[normalize-space()="Log in"]';
 
    constructor(page: Page) {
        this.page = page;
    }
 
    async gotoLoginpage(){
        await this.page.goto('https://www.demoblaze.com/index.html');
    }
 
    async login(username: string, password: string){
        await this.page.locator(this.loginLink).click();
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
}}

