import {Carga} from "./modelos/cargas.js";
import { Circuito } from "./modelos/circuitos.js";
import { Instalacion } from "./modelos/instalacion.js";
const lampara = new Carga("lampara",10,1,6);
const led = new Carga("led",100,1,2);
const lavaropa = new Carga("lavaropa",2000,1,1);
var circuito2 = new Circuito("tomas","TUG",220,"r",[]);
var circuito = new Circuito("iluminacion cocina","IUG",220,"r",[]);
var casa = new Instalacion("casa","ashei",55 ,1,[]);

circuito2.agregarCarga(lavaropa);
circuito.agregarCarga(lampara);
circuito.agregarCarga(led);
casa.agregarCircuito(circuito2);
casa.agregarCircuito(circuito);
//console.log(lampara.potenciaTotal());
console.log(casa);
console.log(casa.cantidadCircuios());
//onsole.log(circuito);
//console.log(circuito.cantidadBocas());

