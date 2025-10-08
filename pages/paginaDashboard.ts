import { Page, Locator ,expect } from '@playwright/test';

export class PaginaDashboard {

    readonly page: Page;
    readonly botonAgregarCuenta: Locator;

        constructor(page: Page){
        this.page = page;
        this.botonAgregarCuenta = this.page.getByTestId('tarjeta-agregar-cuenta');
    
    }

    async visitar(){
        await this.page.goto("http://localhost:3000/dashboard");
        await this.page.waitForLoadState('domcontentloaded');
    }
}