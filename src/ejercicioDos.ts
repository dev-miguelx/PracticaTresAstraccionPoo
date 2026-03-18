abstract class MaquinaBebida {
    abstract servir(): void;
}

class Cafetera extends MaquinaBebida {
    servir(): void {
        console.log("Sirviendo un café caliente");
    }
}

class DispensadorSoda extends MaquinaBebida {
    servir(): void {
        console.log("Sirviendo soda con hielo");
    }
}

// Instancias
const cafetera = new Cafetera();
const soda = new DispensadorSoda();

cafetera.servir();
soda.servir();