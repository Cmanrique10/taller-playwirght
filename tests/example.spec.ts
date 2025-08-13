import { test, expect } from '@playwright/test';
import { PaginaRegistro } from '../pages/paginaRegistro'; 

let paginaRegistro: PaginaRegistro;

test('TC1 registro exitoso', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  const emailrandom = 'Camilo.manrique'+Math.floor(Math.random()*1000)+'@milo.com'
  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill('camilo');
  // await page.getByRole('textbox', { name: 'Nombre' }).fill('camilo');
  await page.locator('[name="lastName"]').fill('manrique');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(emailrandom);

  await page.getByRole('textbox', { name: 'Contraseña' }).fill('cams321');

  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro exitoso!')).toBeVisible();

  // Expect a title "to contain" a substring.
  // await expect(page).toHaveTitle(/Playwright/);
});

test('TC1 - registro no exitoso, mail existente', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill('camilo');
  await page.locator('[name="lastName"]').fill('manrique');
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('milo@milo.test');

  await page.getByRole('textbox', { name: 'Contraseña' }).fill('cams321');

  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Email already in use')).toBeVisible();

});
