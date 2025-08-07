import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';


@Component({
  selector: 'app-ciudad',
  imports: [CommonModule,RouterModule],
  templateUrl: './ciudad.html',
  styleUrl: './ciudad.css'
})
export class Ciudad {
  ciudad: any;
  modoCompacto = false;

  ciudades = [
    { id: 1, nombre: 'Bogotá', poblacion: 8000000 },
    { id: 2, nombre: 'Medellín', poblacion: 2500000 },
    { id: 3, nombre: 'Cali', poblacion: 2200000 }
  ];

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.ciudad = this.ciudades.find(c => c.id === id);
    });

    this.route.queryParamMap.subscribe(params => {
      this.modoCompacto = params.get('modo') === 'compacto';
    });
  }

}
