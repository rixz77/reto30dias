import {test, expect} from '@playwright/test'

test('Login ok', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/')
    const username = 'Admin'
    const password = 'admin123'

    await page.getByRole('textbox', {name: 'Username'}).fill(username)
    await page.getByRole('textbox', {name: 'Password'}).fill(password)
    await page.getByRole('button', {name: 'Login'}).click()

    //validación acceso a sesión
    //const usernameV = await page.locator('xpath= //*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[1]/a/span').toString()
    await expect(page.getByRole('link', {name: 'Admin'})).toBeVisible()
    //await page.pause()
})