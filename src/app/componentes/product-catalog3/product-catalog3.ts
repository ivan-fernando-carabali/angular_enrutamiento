import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';


@Component({
  selector: 'app-product-catalog3',
  
  imports: [CommonModule,RouterModule],
  templateUrl: './product-catalog3.html',
  styleUrl: './product-catalog3.css'
})
export class ProductCatalog3 { categoria: string = '';
  productos = [
    { id: 1, nombre: 'Camisa', categoria: 'ropa' },
    { id: 2, nombre: 'Zapatos', categoria: 'ropa' },
    { id: 3, nombre: 'Laptop', categoria: 'tecnologia' },
    { id: 4, nombre: 'Celular', categoria: 'tecnologia' },
  ];
 productosFiltrados: any[] = [];

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe(params => {
      this.categoria = params['categoria'];
      this.filtrarProductos();
    });
  }

  filtrarProductos() {
    if (this.categoria === 'todo') {
      this.productosFiltrados = this.productos;
    } else {
      this.productosFiltrados = this.productos.filter(
        p => p.categoria === this.categoria
      );
    }
  }
}
