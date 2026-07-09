import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//componentes
import { ListarMenuComponent } from './components/listar-menu/listar-menu.component';
import { CrearMenuComponent } from './components/crear-menu/crear-menu.component';

const routes: Routes = [
  //se crea un objeto, que automáticamente se incluye el import correspondiente de arriba. ASí se configura 
  //la 1a ruta.
  {path: '', component:ListarMenuComponent},
  {path: 'crear-menu', component:CrearMenuComponent},
  {path: 'editar-menu/:id', component:CrearMenuComponent},
  {path: '**', redirectTo: '', pathMatch:'full'} //para redireccionar al raíz cuando usa ruta que no existe.
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
