import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-sedes8',
  imports: [CommonModule,RouterModule],
  templateUrl: './sedes8.html',
  styleUrl: './sedes8.css'
})
export class Sedes8 {
  id = '';
  sedes: string[] = [];

  empresas: { [key: string]: { nombre: string; sedes: string[] } } = {
  '1': { nombre: 'Empresa A', sedes: ['Bogotá', 'Medellín', 'Cali'] },
  '2': { nombre: 'Empresa B', sedes: ['Barranquilla', 'Cartagena'] }
};
  constructor(private route: ActivatedRoute) {
    this.route.parent?.params.subscribe(params => {
      this.id = params['id'];
      this.sedes = this.empresas[this.id]?.sedes || [];
    });
  }
}
