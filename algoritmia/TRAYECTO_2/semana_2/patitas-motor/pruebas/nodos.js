const Nodo = require('../src/Nodo');

const vacunacion = {
    fecha: "02/02/2026",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
}

const controlPeso = {
    fecha: "15/03/2026",
    motivo: "Control de Peso",
    veterinario: "Dra. Gómez",
    costo: 40000
}

const limpiezaDental = {
    fecha: "20/05/2026",
    motivo: "Limpieza Dental",
    veterinario: "Dra. Ríos",
    costo: 150000
}

const nodoVacunacion = new Nodo(vacunacion);
const nodoControlPeso = new Nodo(controlPeso);
const nodoLimpiezaDental = new Nodo(limpiezaDental);

nodoVacunacion.siguiente = nodoControlPeso;
nodoControlPeso.siguiente = nodoLimpiezaDental;

const cabeza = nodoVacunacion;
let actual = cabeza;

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;

while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}

console.log("costo total de los servicios:", total); 