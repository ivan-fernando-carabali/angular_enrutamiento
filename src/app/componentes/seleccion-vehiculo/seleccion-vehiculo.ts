import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-seleccion-vehiculo',
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './seleccion-vehiculo.html',
  styleUrl: './seleccion-vehiculo.css'
})
export class SeleccionVehiculo {
    placas = ['ABC123', 'XYZ789', 'QWE456'];
  placaSeleccionada: string = '';

  constructor(private router: Router) {}

  consultarVehiculo() {
    if (this.placaSeleccionada) {
      this.router.navigate(['/vehiculos', this.placaSeleccionada]);
    }
  }

}
