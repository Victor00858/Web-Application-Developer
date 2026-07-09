/**Este archivo se creó usando la referencia https://angular.io/tutorial/toh-pt6, aunque la solución final
 * se realizó con el data.result; utilizado en listar-menu.components.ts, por lo cual actualmente no se 
 * está utilizando este código.
 */
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

import { Heromenu } from 'src/app/components/heromenu';
import { MessageServices } from 'src/app/services/message.services';
import { HEROESMENUS } from '../components/mock-heroesmenus';

@Injectable({ providedIn: 'root' })
export class HeromenuService {

    private heroesmenusUrl = './listar-menu.component.html'; // url to web api

    httpOptions = {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    };

    constructor(  
        private http: HttpClient,
        private messageService: MessageServices) {  }

    /** GET heroesmenus from the server */
    getHeroesmenus(): Observable<Heromenu[]> {
        /* const heroesmenus = of(HEROESMENUS);
        return heroesmenus; */
        return this.http.get<Heromenu[]>(this.heroesmenusUrl)
        .pipe(
            tap(_ => this.log('fetched heroesmenus')),
            catchError(this.handleError<Heromenu[]>('getHeroesmenus', []))
        );
    }


    /**Handle Http operation that failed
     * Let the app continue
     * @param operation - name of the operation that failed
     * @param result - optional value to return as the observable result
     */
    private handleError<T>(operation = 'operation', result?: T) {
        return (error: any): Observable<T> => {
            console.error(error);
            this.log(`${operation} failed: ${error.message}`);
            return of(result as T);
        };
    }


    //log a HeromenuService with the MessageService
    private log(message: string) {
        this.messageService.add(`HeromenuService: ${message}`);
    }
}


