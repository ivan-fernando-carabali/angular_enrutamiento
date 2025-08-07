import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-detail4',
  imports: [RouterModule,CommonModule],
  templateUrl: './user-detail4.html',
  styleUrl: './user-detail4.css'
})
export class UserDetail4 {
  users = [
    { id: 1, nombre: 'Juan', correo: 'juan@mail.com' },
    { id: 2, nombre: 'Ana', correo: 'ana@mail.com' },
    { id: 3, nombre: 'Carlos', correo: 'carlos@mail.com' }
  ];

  user: any;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.user = this.users.find(u => u.id === id);
  }

}
