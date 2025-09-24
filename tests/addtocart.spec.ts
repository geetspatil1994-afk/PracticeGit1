import{test,expect} from '@playwright/test'
test('addtocart', async ({page})=>{

    await page.goto('https://www.saucedemo.com/')
    await page.locator ('#user-name').fill('standard_user')
    await page.locator ('#password').fill('secret_sauce')
    await page.locator ('#login-button').click()
    await page.locator('text=Sauce Labs Backpack').click()
    await page.locator ('a[class="shopping_cart_link"]').click()
    
   // const carbadge= page.locator('[data-icon="shopping-cart"]')
   // await expect(carbadge).toHaveText('1')
    await page.locator ("//div[@id='shopping_cart_container']").click()
    //await expect(page.locator("//div[@class='inventory_item_price']")).toHaveText("$29.99")
    //await expect(page.locator('a.btn_secondary')).toBeVisible()
    await page.locator('button.btn_secondary.cart_button').click()
    await page.locator('.btn_secondary').click()
    await page.waitForTimeout(3000)
    await expect(page.locator('.app_logo')).toBeVisible()
    await page.locator('.bm-burger-button').click()
    await page.locator('#logout_sidebar_link').click()
    await expect(page.locator('#login-button')).toBeVisible()

    }
)