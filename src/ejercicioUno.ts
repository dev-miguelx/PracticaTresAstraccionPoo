abstract class Heroe {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    abstract usarPoder(): void;
}

class Volador extends Heroe {
    usarPoder(): void {
        console.log("Estoy volando por los cielos");
    }
}

class Fuerte extends Heroe {
    usarPoder(): void {
        console.log("Estoy levantando un camion");
    }
}

// Instancias
const heroe1 = new Volador("Superman");
const heroe2 = new Fuerte("Hulk");

heroe1.usarPoder();
heroe2.usarPoder();