import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../card/card';


export class Producto {
  constructor(
    public nombre: string,
    public precio: number,
    public imagen: string,
    public descripcion: string,
    public stock: number,
    public tipo: string
  ) {}
}

@Component({
  selector: 'app-catalogo-hw',
  standalone: true,
  imports: [CommonModule, Card], 
  templateUrl: './catalogo-hw.html',
  styleUrls: ['./catalogo-hw.css'], 
})

export class CatalogoHW {
  productos: Producto[] = [
    new Producto('Disfraz ángel negro mujer', 20.05, 'assets/img/disfraz1.png', 'Disfraz de Halloween.', 4, 'disfraz'),
    new Producto('Disfraz scream unisex', 16.95, 'assets/img/disfraz2.png', 'Disfraz de Halloween.', 4, 'disfraz'),
    new Producto('Disfraz esqueleto hombre', 12.99, 'assets/img/disfraz3.png', 'Disfraz de Halloween.', 4, 'disfraz'),
    new Producto('Disfraz bruja mujer', 20.10, 'assets/img/disfraz4.png', 'Disfraz de Halloween.', 4, 'disfraz'),
    new Producto('Disfraz Oogie Boogie', 15.00, 'assets/img/disfraz5.png', 'Disfraz de Halloween.', 4, 'disfraz'),
    
    new Producto('Conjunto sábanas murciélagos morada', 17.99, 'assets/img/cama1.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Conjunto sábanas murciélagos negra', 17.99, 'assets/img/cama2.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Conjunto sábanas gothic', 19.99, 'assets/img/cama3.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Selección cojines halloween', 21.49, 'assets/img/cojines.png', 'Decoración para casa.', 10, 'decoracion'),
  
    new Producto('Taza spooky rosa', 5.00, 'assets/img/taza1.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Taza calabaza', 5.00, 'assets/img/taza2.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Taza fantasma', 5.00, 'assets/img/taza3.png', 'Decoración para casa.', 10, 'decoracion'),

    new Producto('Velas calabaza', 9.99, 'assets/img/decoracion1.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Bandeja fantasma', 4.55, 'assets/img/decoracion2.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Felpudo unwelcome', 10.00, 'assets/img/decoracion3.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Sombreritos bruja', 12.95, 'assets/img/decoracion4.png', 'Decoración para casa.', 10, 'decoracion'),
    new Producto('Decoración colgante', 9.99, 'assets/img/decoracion5.png', 'Decoración para casa.', 0, 'decoracion'),
  ];

  // tarjetaInicio: TarjetaInicio[] =[

  // ]
}
