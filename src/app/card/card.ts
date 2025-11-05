import { Component, Input } from '@angular/core';
import { Producto } from '../catalogo-hw/catalogo-hw';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css'], // plural
})

export class Card {
  @Input() producto!: Producto;
  comprar() {
    this.producto.stock-=1;
    alert(`Has comprado: ${this.producto.nombre}.
      Quedan ${this.producto.stock}`);
  }
}
