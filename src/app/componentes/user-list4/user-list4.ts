import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list4',
  imports: [RouterModule,CommonModule],
  templateUrl: './user-list4.html',
  styleUrl: './user-list4.css'
})
export class UserList4 {
  users = [
    { id: 1, nombre: 'Juan', correo: 'juan@mail.com' },
    { id: 2, nombre: 'Ana', correo: 'ana@mail.com' },
    { id: 3, nombre: 'Carlos', correo: 'carlos@mail.com' }
  ];
}
