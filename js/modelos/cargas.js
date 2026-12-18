export class Carga{
    constructor(nom,potencia,fi,can) {
        this.nombre = nom;
        this.potenciaW = potencia;
        this.cosFi= fi;
        this.cantidad = can;
    }

    potenciaTotal() {
    return (this.potenciaW * this.cantidad);
    
}
}