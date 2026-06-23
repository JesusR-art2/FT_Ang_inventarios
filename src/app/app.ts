import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ang-inventarios');
  nombre='robin';
  edad= 25;

  imagenUrl='https://picsum.photos/200';
  botonDesactivado= true;

  contador = 0;

  sumar(){
    this.contador++;
  }

  restar(){
    this.contador--;
  }
  
    logueado= false;
    
    toggleLogin(){
     this.logueado= !this.logueado;
    }

    productos = [
      {id: 1, nombre: 'Laptop', precio: 15000},
      {id: 2, nombre:'Mouse', precio: 2500},
      {id: 3, nombre:'teclado', precio: 10000},
    ]
}
