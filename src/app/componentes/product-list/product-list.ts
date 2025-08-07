import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-list',
    standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  productos = [
    { id: 1, nombre: 'Producto A' },
    { id: 2, nombre: 'Producto B' },
    { id: 3, nombre: 'Producto C' },]

}
