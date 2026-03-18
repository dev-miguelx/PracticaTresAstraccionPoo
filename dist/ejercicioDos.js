"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MaquinaBebida {
}
class Cafetera extends MaquinaBebida {
    servir() {
        console.log("Sirviendo un café caliente");
    }
}
class DispensadorSoda extends MaquinaBebida {
    servir() {
        console.log("Sirviendo soda con hielo");
    }
}
// Instancias
const cafetera = new Cafetera();
const soda = new DispensadorSoda();
cafetera.servir();
soda.servir();
//# sourceMappingURL=ejercicioDos.js.map