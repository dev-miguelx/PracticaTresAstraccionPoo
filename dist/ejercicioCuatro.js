"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Electrodomestico {
    constructor(marca) {
        this.marca = marca;
    }
}
class Licuadora extends Electrodomestico {
    funcionar() {
        console.log(`La licuadora ${this.marca} esta moliendo fruta`);
    }
}
class Microondas extends Electrodomestico {
    funcionar() {
        console.log(`El microondas ${this.marca} esta calentando comida`);
    }
}
// Instancias
const licuadora = new Licuadora("Oster");
const microondas = new Microondas("LG");
licuadora.funcionar();
microondas.funcionar();
//# sourceMappingURL=ejercicioCuatro.js.map