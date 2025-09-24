/*exports.HomePage=class HomePage{

    constructor(page){

        this.page=page;
        this.productList='//*div[@id='tbodyid']/div/div/div/h4/a';
        this.addToCartbtn ='//a[normalize-space()='Add to cart']';
        this.cart ='#carter';
        async addProductsToCart(productName){

            const productList =await this.page.$$(this.productList);
            for (const product of productList){
                if (productName==await product.textContent()){
                    await product.click()
                    break;

                }

            }
            await this.page.on ('dialog', async dialog=>{
                if (dialog.message().includes('added')){
                    await dialog.accept();
                }
            })
            await this.page.locator(this.addToCartbtn).click();
        }
        async gotoCart(){
            await this.page.locator(this.cart).click();
        }

    }
}*/

import { Page } from '@playwright/test';
 
export class HomePage {
  readonly page: Page;
  readonly productList: string;
  readonly addToCartbtn: string;
  readonly cart: string;
 
  constructor(page: Page) {
    this.page = page;
    this.productList = "//*[@id='tbodyid']/div/div/div/h4/a";
    this.addToCartbtn = "//a[normalize-space()='Add to cart']";
    this.cart = "#carter";
  }
 
  async addProductsToCart(productName: string): Promise<void> {
    const productList = await this.page.$$(this.productList);
 
    for (const product of productList) {
      const productText = await product.textContent();
      if (productName === productText?.trim()) {
        await product.click();
        break;
      }
    }
 
    this.page.on('dialog', async dialog => {
      if (dialog.message().includes('added')) {
        await dialog.accept();
      }
    });
 
    await this.page.locator(this.addToCartbtn).click();
  }
 
  async gotoCart(): Promise<void> {
    await this.page.locator(this.cart).click();
  }
}