// @ts-check
import { test, expect } from '@playwright/test';

test('Testar login automationpratice', async({page})=>{
    //Visitar pagina
    await page.goto('https://automationpratice.com.br/login')

    //Preencher credenciais
    await page.locator('[id="user"]').fill('Ninetestes@gmail.com')
    await page.locator('[id="password"]').fill('teste12345')

    //Realizar login
    await page.locator('[id="btnLogin"]').click()

    //Validar mensagem de sucesso
    await expect(page.locator('[id="swal2-title"]')).toHaveText('Login realizado')
    await page.locator('[class="swal2-confirm swal2-styled"]').click()
})
test('Testar login incorreto automationpratice', async ({page})=>{
    //Visitar pagina
    await page.goto('https://automationpratice.com.br/login')

    //Preencher credenciais
    await page.locator('[id="user"]').fill('Nine@gmail.com')
    await page.locator('[id="password"]').fill('teste')

    //Realizar login
    await page.locator('[id="btnLogin"]').click()

    //Validar Mensagem de erro
    await expect(page.locator('[class="invalid_input"]')).toHaveText('Senha inválida.')
})
test('Testar login com campos vazios automation pratice', async ({page})=>{
    //Visitar pagina
    await page.goto('https://automationpratice.com.br/login')

    //Preencher credenciais
    await page.locator('[id="user"]').fill('')
    await page.locator('[id="password"]').fill('')

    //Realizar login
    await page.locator('[id="btnLogin"]').click()

    //Validar Mensagem de erro
    await expect(page.locator('[class="invalid_input"]')).toHaveText('E-mail inválido.')
})

