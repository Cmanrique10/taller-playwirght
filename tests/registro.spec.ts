import { test, expect } from '@playwright/test';
import { PaginaRegistro } from '../pages/paginaRegistro';
import { PaginaLogin } from '../pages/paginaLogin';

let paginaRegistro: PaginaRegistro;
let paginaLogin: PaginaLogin;

test('TC1 registro exitoso', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  const emailrandom = 'Camilo.manrique' + Math.floor(Math.random() * 1000) + '@milo.com'
  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario('camilo', 'manrique', emailrandom, 'cams321');

  await expect(page.getByText(paginaRegistro.mensajeCrearCuenta)).toBeVisible();
  // Expect a title "to contain" a substring.
  // await expect(page).toHaveTitle(/Playwright/);
});

test('TC1 - registro no exitoso, mail existente', async ({ page }) => {
  paginaRegistro = new PaginaRegistro(page);
  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario("camilo","manrique","milo@milo.test","cams321");

  await expect(page.getByText(paginaRegistro.mensajeMailExistente)).toBeVisible();
});

test('TC3 - verificar redireccionamiento', async ({ page }) => {
   paginaRegistro = new PaginaRegistro(page);
  const emailrandom = 'Camilo.manrique' + Math.floor(Math.random() * 1000) + '@milo.com'
  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario('camilo', 'manrique', emailrandom, 'cams321');
   await expect(page.getByText(paginaRegistro.mensajeCrearCuenta)).toBeVisible();
  await page.waitForURL('http://localhost:3000/login');
  await page.waitForTimeout(5000);
});
