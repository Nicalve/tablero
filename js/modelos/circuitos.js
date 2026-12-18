export class Circuito{
    constructor(nom,tip,tens,fase) {
        this.nombre = nom;
        this.tipo = tip;
        this.tension = tens;
        this.fases = fase;
        this.cargas = [];
    }
    agregarCarga(carga){
        this.cargas.push(carga);
    }
    cantidadBocas(){
        let total = 0;
        for (const carga of this.cargas){
            total += carga.cantidad;
        }
    return total;
    }
}