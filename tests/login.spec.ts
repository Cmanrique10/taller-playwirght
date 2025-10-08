import { test, expect } from '@playwright/test';
import { PaginaLogin } from '../pages/paginaLogin';


let paginaLogin: PaginaLogin;

test('TC4 Login exitoso', async ({ page }) => {
    paginaLogin = new PaginaLogin(page);
    await paginaLogin.visitarPaginaLogin();
    await paginaLogin.logueoExitoso("Camilo.manrique258@milo.com","cams321");
    await page.waitForTimeout(5000)
    
});
