// @ts-check
import { test, expect } from '@playwright/test';

test('Testar cadastro automationpratice', async({page})=>{

  //Visita pagina
  await page.goto('https://automationpratice.com.br/register')

  //PreencherCredenciais
  await page.locator('[id="user"]').fill('Nine')
  await page.locator('[id="email"]').fill('Ninetestes@gmail.com')
  await page.locator('[id="password"]').fill('teste12345')
  
  //Fazer login
  await page.locator('[id="btnRegister"]').click()

  //Validar mensagem de sucesso
  await expect(page.locator('[id="swal2-title"]')).toHaveText('Cadastro realizado!')
  await page.locator('[class="swal2-confirm swal2-styled"]').click()
  
})
test('Testar cadastro com campo EMAIL incorreto automationpratice', async({page})=>{
  //Visita pagina
  await page.goto('https://automationpratice.com.br/register')

  //PreencherCredenciais
  await page.locator('[id="user"]').fill('Nine')
  await page.locator('[id="email"]').fill('Ninetestesgmail.com')
  await page.locator('[id="password"]').fill('teste12345')
  
  //Fazer login
  await page.locator('[id="btnRegister"]').click()

  //Validar mensagem de erro
  await expect(page.locator('[id="errorMessageFirstName"]')).toHaveText('O campo e-mail deve ser prenchido corretamente')
})
test('Testar cadastro com campo NOME incorreto automationpratice', async({page})=>{
  //Visita pagina
  await page.goto('https://automationpratice.com.br/register')

  //PreencherCredenciais
  await page.locator('[id="user"]').fill('')
  await page.locator('[id="email"]').fill('Ninetestes@gmail.com')
  await page.locator('[id="password"]').fill('teste12345')
  
  //Fazer login
  await page.locator('[id="btnRegister"]').click()

  //Validar mensagem de erro
  await expect(page.locator('[id="errorMessageFirstName"]')).toHaveText('O campo nome deve ser prenchido')
})
test('Testar cadastro com campo SENHA incorreto automationpratice', async({page})=>{
  //Visita pagina
  await page.goto('https://automationpratice.com.br/register')

  //PreencherCredenciais
  await page.locator('[id="user"]').fill('Nine')
  await page.locator('[id="email"]').fill('Ninetestes@gmail.com')
  await page.locator('[id="password"]').fill('')
  
  //Fazer login
  await page.locator('[id="btnRegister"]').click()

  //Validar mensagem de erro
  await expect(page.locator('[id="errorMessageFirstName"]')).toHaveText('O campo senha deve ter pelo menos 6 dígitos')
})

