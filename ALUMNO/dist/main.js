"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const alumno_model_1 = require("./alumno.model");
console.log("--- 3. Creando 10 alumnos ---");
const listaAlumnos = [];
const nombresEjemplo = [
    "Brenner", "Miguelito", "Jonathan", "Luis", "German",
    "Manleo", "Marco", "Ismar", "Sama", "Abraham"
];
for (let i = 0; i < 10; i++) {
    const nombre = nombresEjemplo[i];
    const edad = Math.floor(Math.random() * 5) + 18;
    const carne = `1190-22-${i.toString().padStart(3, '0')}`;
    const nuevoAlumno = new alumno_model_1.Alumno(nombre, edad, carne);
    listaAlumnos.push(nuevoAlumno);
}
console.table(listaAlumnos);
console.log("\n--- 4. Alumnos ordenados por nombre ---");
listaAlumnos.sort((a, b) => a.nombre.localeCompare(b.nombre));
console.table(listaAlumnos);
console.log("\n--- 5. Quitando primer y último alumno de la lista ordenada ---");
const primerAlumno = listaAlumnos.shift();
const ultimoAlumno = listaAlumnos.pop();
console.log(`> Alumno eliminado (primero): ${primerAlumno?.nombre}`);
console.log(`> Alumno eliminado (último): ${ultimoAlumno?.nombre}`);
console.log("\n--- Lista Final (quedan 8 registros) ---");
console.table(listaAlumnos);
