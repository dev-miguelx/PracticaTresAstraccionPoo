abstract class Persona {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    abstract saludar(): void;
}

class Formal extends Persona {
    saludar(): void {
        console.log(`Mucho gusto, mi nombre es ${this.nombre}`);
    }
}

class Informal extends Persona {
    saludar(): void {
        console.log(`Que onda, soy ${this.nombre}`);
    }
}

// Instancias
const persona1 = new Formal("Carlos");
const persona2 = new Informal("Luis");

persona1.saludar();
persona2.saludar();