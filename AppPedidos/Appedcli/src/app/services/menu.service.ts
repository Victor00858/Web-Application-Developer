import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Menu } from 'src/app/models/menu';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  url = 'http://localhost:4000/buscarall/'
  urldel= 'http://localhost:4000/borraMenu/'
  urladd= 'http://localhost:4000/crear/'
  urlfind= 'http://localhost:4000/buscar/'
  urledit= 'http://localhost:4000/actualizaMenu/'

  constructor(private http:HttpClient) { } //automáticamente inserta la importación

  getMenu(): Observable<any> {
    return this.http.get(this.url);
  }

  eliminarMenu(id: string): Observable<any> {
    return this.http.delete(this.urldel + id);
  }

  guardarMenu(menu: Menu): Observable<any> {
    return this.http.post(this.urladd, menu);
  }

  //obtener datos de un registro para pasar al componente que permite edirarlo
  obtenerMenu(id: string): Observable<any>{
    return this.http.get(this.urlfind + id);
  }

  editarMenu(id: string, menu:Menu): Observable<any>{
    return this.http.put(this.urledit + id , menu);
  }

}
