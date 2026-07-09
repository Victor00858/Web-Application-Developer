export class Menu{
    _id?: string;
    id?: number;
    proteina: string;
    carbohidrato: string;
    ensalada: string;
    sopa: string;
    bebida: string;
    precio: string;

    constructor(_id: string, id: number, proteina: string, carbohidrato: string, ensalada: string, sopa: string, bebida: string,precio:string,){
        this._id = _id;
        this.id = id;
        this.proteina = proteina;
        this.carbohidrato = carbohidrato;
        this.ensalada = ensalada;
        this.sopa = sopa;
        this.bebida = bebida;
        this.precio = precio;
    }
}