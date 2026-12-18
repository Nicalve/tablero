export class Instalacion{
    constructor (nom,desti,mts,fase){
        this.nombre = nom;
        this.destino = desti;
        this.superficie = mts;
        this.fases = fase;
        this.circuitos = [];
    }
    agregarCircuito(circuito){
        this.circuitos.push(circuito);
    }
    cantidadCircuitos(){
        return this.circuitos.length;
    }
}