import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list5',
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list5.html',
  styleUrl: './user-list5.css'
})
export class UserList5 {

    productos = [
    { codigo: 'P001', nombre: 'Mouse', precio: 25 },
    { codigo: 'P002', nombre: 'Teclado', precio: 40 },
    { codigo: 'P003', nombre: 'Monitor', precio: 120 },
  ];
}
