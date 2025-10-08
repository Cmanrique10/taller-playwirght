import { Page, Locator } from '@playwright/test';

// exponiendo la clase PaginaRegistro para que pueda ser utilizada en los tests
export class PaginaRegistro {
    // Definimos las propiedades de la clase, siempre necesitamos el page para interactuar la página
    readonly page: Page;
    // Definimos los locators que vamos a utilizar
    readonly nombreInput: Locator;
    readonly apellidoInput: Locator;
    readonly emailInput: Locator;
    readonly contrasenaInput: Locator;
    readonly botonRegistrarse: Locator;
    readonly botonIniciarSesion: Locator;
    readonly mensajeCrearCuenta: string;
    readonly mensajeMailExistente: string;


    //Constructor de la clase, recibe el page y define los locators
    constructor(page: Page) {
        // Inicializamos las propiedades
        this.page = page;
        // Definimos los locators
        this.nombreInput = page.getByRole('textbox', { name: 'Nombre' });
        this.apellidoInput = page.locator('[name="lastName"]');
        this.emailInput = page.getByRole('textbox', { name: 'Correo electrónico' });
        this.contrasenaInput = page.getByRole('textbox', { name: 'Contraseña' });
        this.botonRegistrarse = page.getByTestId('boton-registrarse'); ``
        this.botonIniciarSesion = page.getByTestId('boton-iniciar-sesion');
        this.mensajeCrearCuenta = "Registro exitoso!";
        this.mensajeMailExistente = "Email already in use";
    }

    async visitarPaginaRegistro() {
        await this.page.goto('http://localhost:3000/signup');
    }

    async completarFormularioRegistro(nombre: string, apellido: string, email: string, contrasena: string) {
        await this.nombreInput.fill(nombre);
        await this.apellidoInput.fill(apellido);
        await this.emailInput.fill(email);
        await this.contrasenaInput.fill(contrasena);
    }

    async hacerClickEnBotonRegistro(){
        await this.botonRegistrarse.click();
    }

    async registrarUsuario(nombre: string, apellido: string, email: string, contrasena: string){
        await this.completarFormularioRegistro(nombre,apellido,email,contrasena);
        await this.hacerClickEnBotonRegistro();
    }
    


}