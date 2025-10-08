import { test, expect } from '@playwright/test';
import { PaginaLogin } from '../pages/paginaLogin';
import { PaginaDashboard } from '../pages/paginaDashboard';
import { ModalCrearCuenta } from '../pages/modalCrearCuenta';


let paginaLogin: PaginaLogin;
let paginaDashboard: PaginaDashboard;
let modalCrearCuenta: ModalCrearCuenta;

test('TC5 crear una cuenta nueva exitosanmente', async ({ page }) => {
    paginaLogin = new PaginaLogin(page);
    paginaDashboard = new PaginaDashboard(page);
    modalCrearCuenta = new ModalCrearCuenta(page);
    await paginaLogin.visitarPaginaLogin();
    await paginaLogin.logueoExitoso("Camilo.manrique258@milo.com","cams321");
   
    await paginaDashboard.botonAgregarCuenta.click();
    await modalCrearCuenta.tipoCuentaCombobox.click();
    await modalCrearCuenta.opcionDebito.click();

    await page.waitForTimeout(5000);

    //agregar cuenta

    //clic en modal
    //monto
    //crear cuenta
    //assert cuenta creada exitosa,ente

    
});


