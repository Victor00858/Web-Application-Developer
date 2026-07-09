import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms'; //los incluí manualmente.
import { ToastrService } from 'ngx-toastr';
import { Menu } from 'src/app/models/menu';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuService } from 'src/app/services/menu.service';

@Component({
  selector: 'app-crear-menu',
  templateUrl: './crear-menu.component.html',
  styleUrls: ['./crear-menu.component.css']
})
export class CrearMenuComponent implements OnInit {
  menuForm: FormGroup;
  titulo = "Crear Menu";
  id: string | null;

  //unMenu: Menu[] = [];
  unMenu: any[] = [];


  constructor(private fb: FormBuilder,
              private router:Router, 
              private toastr: ToastrService,
              private _menuService:MenuService,
              private aRouter: ActivatedRoute) { 
    this.menuForm = this.fb.group({
      id: ['', Validators.required],
      proteina: ['', Validators.required],
      carbohidrato: ['', Validators.required],
      ensalada: ['', Validators.required],
      sopa: ['', Validators.required],
      bebida: ['', Validators.required],
      precio:['', Validators.required]
    })
    this.id = this.aRouter.snapshot.paramMap.get('id');
  }

  ngOnInit(): void {
    this.esEditar();
  }

  agregarMenu() {
    //console.log(this.menuForm);
    //console.log(this.menuForm.get('id')?.value);

    const MENU: Menu = {
      id: this.menuForm.get('id')?.value,
      proteina: this.menuForm.get('proteina')?.value,
      carbohidrato: this.menuForm.get('carbohidrato')?.value,
      ensalada: this.menuForm.get('ensalada')?.value,
      sopa: this.menuForm.get('sopa')?.value,
      bebida: this.menuForm.get('bebida')?.value,
      precio: this.menuForm.get('precio')?.value
    }

    if(this.id !== null){
      //Editar un menú
      this._menuService.editarMenu(this.id, MENU).subscribe(data => {
        this.toastr.info('El menú fue actualizado con éxito', 'Menú actualizado');
        this.router.navigate(['/']);
      }, error => {
        console.log(error);
        this.menuForm.reset();
      })
      
    } else{
      //Agregar un menú
      console.log(MENU);
      this._menuService.guardarMenu(MENU).subscribe(data => {
        this.toastr.success('El menú fue registrado con éxito', 'Menú registrado');
        this.router.navigate(['/']);
      }, error => {
        console.log(error);
        this.menuForm.reset();
      })
    }
 
  }

  esEditar() {
    if(this.id !== null){
      this.titulo = "Editar Menú";
      this._menuService.obtenerMenu(this.id).subscribe(data => {
        console.log(data);
        data = data.result;
        console.log(data);
        this.menuForm.setValue({
          id: data.id,
          proteina: data.proteina,
          carbohidrato: data.carbohidrato,
          ensalada: data.ensalada,
          sopa: data.sopa,
          bebida: data.sopa,
          precio: data.precio
        })
        console.log(data);
      })
    }
  }


}


