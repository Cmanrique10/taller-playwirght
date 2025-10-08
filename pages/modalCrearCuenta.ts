import { Page, Locator ,expect } from '@playwright/test';

export class ModalCrearCuenta {

    readonly page: Page;
    readonly tipoCuentaCombobox: Locator;
    readonly opcionDebito: Locator;

        constructor(page: Page){
        this.page = page;
        this.tipoCuentaCombobox = this.page.getByRole('combobox', { name: 'Tipo de cuenta *' });
        this.opcionDebito = this.page.getByRole('option', { name: 'Débito' });
    
    }


}