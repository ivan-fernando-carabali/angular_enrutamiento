import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';


@Component({
  selector: 'app-user-detail5',
  imports: [CommonModule,RouterModule],
  templateUrl: './user-detail5.html',
  styleUrl: './user-detail5.css'
})
export class UserDetail5 {
    productos = [
    { codigo: 'P001', nombre: 'Mouse', precio: 25 },
    { codigo: 'P002', nombre: 'Teclado', precio: 40 },
    { codigo: 'P003', nombre: 'Monitor', precio: 120 },
  ];
  producto: any;

  constructor(private route: ActivatedRoute) {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    this.producto = this.productos.find(p => p.codigo === codigo);
  }

}
