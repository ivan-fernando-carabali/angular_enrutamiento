import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-detalle-vehiculo7',
  imports: [CommonModule],
  templateUrl: './detalle-vehiculo7.html',
  styleUrl: './detalle-vehiculo7.css'
})
export class DetalleVehiculo7 {
     placa = '';
  datosVehiculo: any;

baseDatos: { [key: string]: { marca: string, modelo: string, ano: number } } = {
  'ABC123': { marca: 'Toyota', modelo: 'Corolla', ano: 2020 },
  'XYZ789': { marca: 'Chevrolet', modelo: 'Sail', ano: 2018 },
  'QWE456': { marca: 'Mazda', modelo: '3', ano: 2021 }
};

  constructor(private route: ActivatedRoute) {
    this.placa = this.route.snapshot.params['placa'];
    this.datosVehiculo = this.baseDatos[this.placa];
  }

}
