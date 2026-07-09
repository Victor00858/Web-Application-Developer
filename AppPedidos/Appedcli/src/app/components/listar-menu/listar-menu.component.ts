import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Menu } from 'src/app/models/menu';
import { MenuService } from 'src/app/services/menu.service';
//import { Heromenu } from 'src/app/components/heromenu';
//import { HEROESMENUS } from '../mock-heroesmenus';

@Component({
  selector: 'app-listar-menu',
  templateUrl: './listar-menu.component.html',
  styleUrls: ['./listar-menu.component.css']
})
export class ListarMenuComponent implements OnInit {

  /** Usado para encontrar la solución, pero finalmente no se utilizó. 
   * heromenu = 'Windstorm';
  //Esto se debería comentarear luego que se actualice el html.
  heromenu: Heromenu = {
    _id: 1000,
    proteina: 'proteina1000',
    carbohidrato: 'carbohidrato1000',
    ensalada: 'ensalada1000',
    sopa: 'sopa1000',
    bebida: 'bebida1000'
  };
  heroesmenus = HEROESMENUS;
  */

  listMenus: Menu[] = [];
  //arrMenu: any[] = [];
  //menus: Menu[] = [];
  //menus: any[] = []; //aunque no sirve lo usaba para el inicial.
  //DataArray: string[] = [];

  constructor(private _menuService: MenuService,
    private toastr: ToastrService) { } //Automáticamente incluye la importación respectiva.

  ngOnInit(): void {
    this.obtenerMenu();
  }

  /** se usaron para poder convertir el objeto en array, pero finamente no fue necesario
   *  porque con el data.result funcionó.
  objectKeys(objeto: any){
    const keys = Object.keys(objeto);
    console.log(keys);
    return keys;
  }

  getMenu2(): void {
    this._menuService.getMenu2()
    .subscribe(menus => this.menus = data);
  }*/

  obtenerMenu(){
    this._menuService.getMenu().subscribe({
      next: (data) => {
      this.listMenus = data.result;
      },
      /** 
      //console.log(data);
      //console.log(typeof data);
      
      this.DataArray = data as string[];
      console.log('this.listMenu=data', this.listMenus);

      //console.log('objectKeys', this.objectKeys(this.listMenu));

      //let myArray = [];
      //myArray.push(this.listMenu);
      //console.log(myArray);
      //console.log('typeof:' , typeof myArray);

      let arrMenu: any[] = [];
      Object.keys(this.listMenus).map(function(key){
        arrMenu.push({[key]:data[key]})
        return arrMenu;
      });
      console.log('arrMenu',arrMenu[0]);
      let menus = arrMenu[0];
      console.log('menus',menus);
      menus._id=1;
      console.log('menus._id=1', menus);
      console.log('menus.length', this.listMenus.length);
      */
    error: (error) => console.log(error)
    })
  }

  eliminarMenu(id:any){
    this._menuService.eliminarMenu(id).subscribe(data => {
      this.toastr.error('El Menú fue eliminado con éxito', 'Menú eliminado');
      this.obtenerMenu();
    }, error => {
      console.log(error);
    })
  }

  

}
