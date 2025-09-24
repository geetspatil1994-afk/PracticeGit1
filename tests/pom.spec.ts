import{test,expect} from '@playwright/test'
import { Loginpage } from '../pages/Loginpage'

test ('test', async ({page})=>{
    const login =new Loginpage(page);
    await login.gotoLoginpage();
    await login.login('standard_user','secret_sauce')
    await page.waitForTimeout(3000)
})


/*
const home=new HomePage(page)
await home.addProductToCart("Nexus6")
await page.waitForTimeout(3000)
await home.gotoCart();

import { HomePage} from '../pages/Homepage'
test('Add Nexus6 product to cart', async ({ page }) => {
  const home = new HomePage(page);
 
  await home.addProductsToCart("Nexus6");
  await page.waitForTimeout(3000);
  await home.gotoCart();
}) 
*/
