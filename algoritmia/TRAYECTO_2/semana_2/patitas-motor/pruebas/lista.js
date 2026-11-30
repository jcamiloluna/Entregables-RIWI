const ListaEnlazada = require('../src/ListaEnlazada');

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
