import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-empresa8',
  imports: [CommonModule,RouterModule],
  templateUrl: './empresa8.html',
  styleUrl: './empresa8.css'
})
export class Empresa8 {
    id = '';
  nombreEmpresa = '';

empresas: { [key: string]: { nombre: string; sedes: string[] } } = {
  '1': { nombre: 'Empresa A', sedes: ['Bogotá', 'Medellín', 'Cali'] },
  '2': { nombre: 'Empresa B', sedes: ['Barranquilla', 'Cartagena'] }
};


  constructor(private route: ActivatedRoute) {
    this.id = this.route.snapshot.params['id'];
    this.nombreEmpresa = this.empresas[this.id]?.nombre || 'Empresa no encontrada';
  }
}



