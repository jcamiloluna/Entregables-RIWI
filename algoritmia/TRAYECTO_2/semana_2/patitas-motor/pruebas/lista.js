const ListaEnlazada = require('../src/ListaEnlazada');
const assert = require('assert');

const lista = new ListaEnlazada();

// ─────────────────────────────────────────────
// AGREGAR AL FINAL
// ─────────────────────────────────────────────

lista.agregarAlFinal('Luna');
console.log('=== Caso 1: agregarAlFinal en lista vacía ===');
console.log('cabeza.dato  :', lista.cabeza.dato);   // Luna
console.log('cola.dato    :', lista.cola.dato);     // Luna
console.log('tamanio      :', lista.obtenerTamanio()); // 1
console.log('estaVacia    :', lista.estaVacia());   // false
console.log('aArreglo     :', lista.aArreglo());    // ['Luna']
console.log();

lista.agregarAlFinal('Max');
console.log('=== Caso 2: agregarAlFinal en lista con un nodo ===');
console.log('cabeza.dato  :', lista.cabeza.dato);   // Luna
console.log('cola.dato    :', lista.cola.dato);     // Max
console.log('tamanio      :', lista.obtenerTamanio()); // 2
console.log('aArreglo     :', lista.aArreglo());    // ['Luna', 'Max']
console.log();

lista.agregarAlFinal('Coco');
lista.agregarAlFinal('Toby');
console.log('=== Caso 3: agregarAlFinal en lista con varios nodos ===');
console.log('cabeza.dato  :', lista.cabeza.dato);   // Luna
console.log('cola.dato    :', lista.cola.dato);     // Toby
console.log('tamanio      :', lista.obtenerTamanio()); // 4
console.log('aArreglo     :', lista.aArreglo());    // ['Luna', 'Max', 'Coco', 'Toby']
console.log();

// ─────────────────────────────────────────────
// AGREGAR AL INICIO
// ─────────────────────────────────────────────

const lista2 = new ListaEnlazada();

lista2.agregarAlInicio('Luna');
console.log('=== Caso 4: agregarAlInicio en lista vacía ===');
console.log('cabeza.dato  :', lista2.cabeza.dato);  // Luna
console.log('cola.dato    :', lista2.cola.dato);    // Luna
console.log('tamanio      :', lista2.obtenerTamanio()); // 1
console.log('estaVacia    :', lista2.estaVacia());  // false
console.log('aArreglo     :', lista2.aArreglo());   // ['Luna']
console.log();

lista2.agregarAlInicio('Max');
console.log('=== Caso 5: agregarAlInicio en lista con un nodo ===');
console.log('cabeza.dato  :', lista2.cabeza.dato);  // Max
console.log('cola.dato    :', lista2.cola.dato);    // Luna
console.log('tamanio      :', lista2.obtenerTamanio()); // 2
console.log('aArreglo     :', lista2.aArreglo());   // ['Max', 'Luna']
console.log();

lista2.agregarAlInicio('Coco');
lista2.agregarAlInicio('Toby');
console.log('=== Caso 6: agregarAlInicio en lista con varios nodos ===');
console.log('cabeza.dato  :', lista2.cabeza.dato);  // Toby
console.log('cola.dato    :', lista2.cola.dato);    // Luna
console.log('tamanio      :', lista2.obtenerTamanio()); // 4
console.log('aArreglo     :', lista2.aArreglo());   // ['Toby', 'Coco', 'Max', 'Luna']

// ─────────────────────────────────────────────
// PRUEBAS DE ELIMINAR
// ─────────────────────────────────────────────

console.log('=== Caso 7: eliminar en lista vacía ===');

const lista3 = new ListaEnlazada();

const resultado = lista3.eliminar(dato => dato === 'Luna');

assert.equal(resultado, null);
assert.equal(lista3.cabeza, null);
assert.equal(lista3.cola, null);
assert.equal(lista3.obtenerTamanio(), 0);

console.log('Prueba superada');
console.log();


console.log('=== Caso 8: eliminar el único nodo ===');

const lista4 = new ListaEnlazada();

lista4.agregarAlFinal('Luna');

const eliminado = lista4.eliminar(dato => dato === 'Luna');

assert.equal(eliminado, 'Luna');
assert.equal(lista4.cabeza, null);
assert.equal(lista4.cola, null);
assert.equal(lista4.obtenerTamanio(), 0);

console.log('Prueba superada');
console.log();


console.log('=== Caso 9: eliminar la cabeza ===');

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal('Luna');
lista5.agregarAlFinal('Max');
lista5.agregarAlFinal('Coco');

const eliminadoCabeza = lista5.eliminar(dato => dato === 'Luna');

assert.equal(eliminadoCabeza, 'Luna');
assert.equal(lista5.cabeza.dato, 'Max');
assert.equal(lista5.cola.dato, 'Coco');
assert.equal(lista5.obtenerTamanio(), 2);

console.log('Prueba superada');
console.log();


console.log('=== Caso 10: eliminar la cola ===');

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal('Luna');
lista6.agregarAlFinal('Max');
lista6.agregarAlFinal('Coco');

const eliminadoCola = lista6.eliminar(dato => dato === 'Coco');

assert.equal(eliminadoCola, 'Coco');
assert.equal(lista6.cabeza.dato, 'Luna');
assert.equal(lista6.cola.dato, 'Max');
assert.equal(lista6.cola.siguiente, null);
assert.equal(lista6.obtenerTamanio(), 2);

console.log('Prueba superada');
console.log();

console.log('=== Caso 11: eliminar dato inexistente ===');

const lista7 = new ListaEnlazada();

lista7.agregarAlFinal('Luna');
lista7.agregarAlFinal('Max');

const noExiste = lista7.eliminar(dato => dato === 'Rocky');

assert.equal(noExiste, null);
assert.equal(lista7.cabeza.dato, 'Luna');
assert.equal(lista7.cola.dato, 'Max');
assert.equal(lista7.obtenerTamanio(), 2);

console.log('Prueba superada');
console.log();

console.log('=== Caso 12: insertar después de la cola ===');

const lista8 = new ListaEnlazada();

lista8.agregarAlFinal('Luna');
lista8.agregarAlFinal('Max');

lista8.insertarDespuesDe(dato => dato === 'Max', 'Coco');

assert.equal(lista8.cabeza.dato, 'Luna');
assert.equal(lista8.cola.dato, 'Coco');
assert.equal(lista8.cola.siguiente, null);
assert.equal(lista8.obtenerTamanio(), 3);

console.log('Prueba superada');
console.log();