const Cola = require('../src/Cola');
const assert = require('node:assert/strict');

const cola = new Cola();

assert.equal(cola.estaVacia(), true);
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);

const turnos = [
    { mascota: 'Lola', tutor: 'Camila', horaLlegada: '08:00', motivo: 'Vacunación' },
    { mascota: 'Toby', tutor: 'Andrés', horaLlegada: '08:05', motivo: 'Control de peso' },
    { mascota: 'Mía', tutor: 'Sofía', horaLlegada: '08:10', motivo: 'Revisión general' },
    { mascota: 'Max', tutor: 'Carlos', horaLlegada: '08:15', motivo: 'Desparasitación' },
    { mascota: 'Kira', tutor: 'Laura', horaLlegada: '08:20', motivo: 'Corte de uñas' }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente().mascota, 'Lola');

console.log('=== Orden de atención en sala de espera ===');
const atendidos = [];
while (cola.estaVacia() === false) {
    const siguiente = cola.desencolar();
    atendidos.push(siguiente.mascota);
    console.log(`${siguiente.horaLlegada} - ${siguiente.mascota} (${siguiente.tutor}): ${siguiente.motivo}`);
}

assert.deepEqual(atendidos, ['Lola', 'Toby', 'Mía', 'Max', 'Kira']);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.desencolar(), null);

console.log('\n=== Comparación con 100.000 turnos ===');
const CANTIDAD = 100000;

console.time('Cola con nodos (100.000 turnos)');
const colaNodos = new Cola();
for (let i = 0; i < CANTIDAD; i++) {
    colaNodos.encolar({ id: i });
}
while (colaNodos.estaVacia() === false) {
    colaNodos.desencolar();
}
console.timeEnd('Cola con nodos (100.000 turnos)');

console.time('Arreglo con push y shift (100.000 turnos)');
const colaArreglo = [];
for (let i = 0; i < CANTIDAD; i++) {
    colaArreglo.push({ id: i });
}
while (colaArreglo.length > 0) {
    colaArreglo.shift();
}
console.timeEnd('Arreglo con push y shift (100.000 turnos)');
