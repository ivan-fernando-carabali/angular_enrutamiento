import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { Menu } from './componentes/menu/menu';
import { Acerca } from './componentes/acerca/acerca';
import { Productos } from './componentes/productos/productos';
import { ProductList } from './componentes/product-list/product-list';
import { ProductDetail } from './componentes/product-detail/product-detail';
import { ProductCatalog3 } from './componentes/product-catalog3/product-catalog3';
import { UserList4 } from './componentes/user-list4/user-list4';
import { UserDetail4 } from './componentes/user-detail4/user-detail4';
import { UserList5 } from './componentes/user-list5/user-list5';
import { UserDetail5 } from './componentes/user-detail5/user-detail5';
import { Ciudad } from './componentes/ciudad/ciudad';
import { DetalleVehiculo7 } from './componentes/detalle-vehiculo7/detalle-vehiculo7';
import { SeleccionVehiculo } from './componentes/seleccion-vehiculo/seleccion-vehiculo';
import { Empresa8 } from './componentes/empresa8/empresa8';
import { Sedes8 } from './componentes/sedes8/sedes8';
import { Home } from './ejercicio9/home/home';
import { Services } from './ejercicio9/services/services';
import { Works } from './ejercicio9/works/works';

export const routes: Routes = [
/*
   { path: '', component: Inicio },
 { path: 'productos', component: Productos },
 { path: 'acerca', component: Acerca },
 */

/*
    { path: '', component: ProductList },
    { path: 'producto/:id', component: ProductDetail },
 */

 /*
  { path: '', redirectTo: 'productos/todo', pathMatch: 'full' },
    { path: 'productos/:categoria', component: ProductCatalog3 },
*/

 /*
    { path: '', component: UserList4 },
    { path: 'usuarios/:id', component: UserDetail4 }
*/

      { path: '', component: UserList5 },
    { path: 'productos/:codigo', component: UserDetail5}

 /*

  { path: 'ciudades/:id', component: Ciudad },
    { path: '**', redirectTo: 'ciudades/1' }
*/
/*
    { path: '', component: SeleccionVehiculo },

    { path: 'vehiculos/:placa', component: DetalleVehiculo7 }
 */
 /*
   {
    path: 'empresas/:id',
    component: Empresa8,
    children: [
      {
        path: 'sedes',
        component: Sedes8
      }
    ]
  },
  { path: '**', redirectTo: 'empresas/1' }
 */
/*
  { path: '', component: Home },
  { path: 'services', component: Services },
  { path: 'works', component: Works },
*/
];
