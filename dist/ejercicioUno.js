"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Heroe {
    constructor(nombre) {
        this.nombre = nombre;
    }
}
class Volador extends Heroe {
    usarPoder() {
        console.log("Estoy volando por los cielos");
    }
}
class Fuerte extends Heroe {
    usarPoder() {
        console.log("Estoy levantando un camion");
    }
}
// Instancias
const heroe1 = new Volador("Superman");
const heroe2 = new Fuerte("Hulk");
heroe1.usarPoder();
heroe2.usarPoder();
//# sourceMappingURL=ejercicioUno.js.map