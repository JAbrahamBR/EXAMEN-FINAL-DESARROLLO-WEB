"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Alumno = void 0;
class Alumno {
    nombre;
    edad;
    carne;
    constructor(nombre, edad, carne) {
        this.nombre = nombre;
        this.edad = edad;
        this.carne = carne;
    }
    get obtenerNombre() {
        return this.nombre;
    }
    get obtenerMatricula() {
        return this.carne;
    }
    get obtenerEdad() {
        return this.edad;
    }
}
exports.Alumno = Alumno;
