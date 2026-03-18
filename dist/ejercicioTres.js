"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Persona {
    constructor(nombre) {
        this.nombre = nombre;
    }
}
class Formal extends Persona {
    saludar() {
        console.log(`Mucho gusto, mi nombre es ${this.nombre}`);
    }
}
class Informal extends Persona {
    saludar() {
        console.log(`Que onda, soy ${this.nombre}`);
    }
}
// Instancias
const persona1 = new Formal("Carlos");
const persona2 = new Informal("Luis");
persona1.saludar();
persona2.saludar();
//# sourceMappingURL=ejercicioTres.js.map