import { Page, Locator ,expect } from '@playwright/test';

export class PaginaLogin {

    readonly page: Page;

    readonly tituloPage : Locator;
    readonly correoElectronico: Locator;
    readonly contrasena: Locator;
    readonly iniciarSesionbtn: Locator;
    readonly botonRegistrarse: Locator;
    readonly botonCrearCuenta: Locator;

    readonly mensajeLoginExito: string;


    constructor(page: Page){
        this.page = page;

        this.tituloPage = page.getByTestId('titulo-login');
        this.correoElectronico = page.getByRole('textbox', { name : 'Correo electrónico'});
        this.contrasena = page.getByRole('textbox' , {name: 'Contraseña'});
        this.iniciarSesionbtn = page.getByTestId('boton-login')
        this.botonRegistrarse = page.getByTestId('boton-signup-header')
        this.botonCrearCuenta = page.getByTestId('link-registrarse-login')
        this.mensajeLoginExito = 'Inicio de sesión exitoso';

        
    }

    async visitarPaginaLogin(){
        await this.page.goto('http://localhost:3000/login');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async completarFormularioLogin(email: string, contrasena: string){
        await this.correoElectronico.fill(email);
        await this.contrasena.fill(contrasena);
    }
    async haceClickBotonLogin(){
        await this.iniciarSesionbtn.click();
    }

    async logueoExitoso(email: string, contrasena: string){
        await this.completarFormularioLogin(email,contrasena);
        await this.haceClickBotonLogin();
        await expect(this.page.getByText(this.mensajeLoginExito)).toBeVisible();
    }
}