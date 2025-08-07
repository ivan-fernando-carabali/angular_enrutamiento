import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductDetail } from './componentes/product-detail/product-detail';
import { ProductList } from './componentes/product-list/product-list';
import { RouterModule } from '@angular/router';
import { ProductCatalog3 } from './componentes/product-catalog3/product-catalog3';
import { UserDetail4 } from './componentes/user-detail4/user-detail4';
import { UserList4 } from './componentes/user-list4/user-list4';
import { UserDetail5 } from './componentes/user-detail5/user-detail5';
import { UserList5 } from './componentes/user-list5/user-list5';
import { Ciudad } from './componentes/ciudad/ciudad';
import { DetalleVehiculo7 } from './componentes/detalle-vehiculo7/detalle-vehiculo7';
import { Empresa8 } from './componentes/empresa8/empresa8';
import { Sedes8 } from './componentes/sedes8/sedes8';
import { Home } from './ejercicio9/home/home';
import { Header } from './ejercicio9/header/header';
import { Services } from './ejercicio9/services/services';
import { Works } from './ejercicio9/works/works';
import { Inicio } from './componentes/inicio/inicio';
import { Productos } from './componentes/productos/productos';
import { Acerca } from './componentes/acerca/acerca';
import { Menu } from './componentes/menu/menu';
import { SeleccionVehiculo } from './componentes/seleccion-vehiculo/seleccion-vehiculo';

@Component({
  selector: 'app-root',
   standalone: true,
  imports: [RouterOutlet,RouterModule,UserList5,UserDetail5],
  templateUrl: './app.html',
  styleUrl: './app.css'

})
export class App {
  protected readonly title = signal('enrutamiento');
}
