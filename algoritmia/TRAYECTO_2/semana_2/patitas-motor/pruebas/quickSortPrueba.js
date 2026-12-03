const assert = require('node:assert/strict');
const {
    particion,
    quickSort,
    quickSortMedianaTres
} = require('../src/quickSort');

const compararNumeros = (a, b) => a - b;
const arreglosPrueba = [
    [],
    [7],
    [9, 2, 6, 1, 8, 3],
    [1, 2, 3, 4, 5, 6],
    [6, 5, 4, 3, 2, 1],
    [4, 2, 4, 1, 4, 3]
];

const particionPrueba = [
    2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002
];
const posicionPivote = particion(
    particionPrueba,
    0,
    particionPrueba.length - 1,
    compararNumeros
);
assert.equal(posicionPivote, 4);
assert.deepEqual(
    particionPrueba,
    [1967, 1924, 1999, 1988, 2002, 2007, 2006, 2004]
);

for (const ordenar of [quickSort, quickSortMedianaTres]) {
    for (const arreglo of arreglosPrueba) {
        const original = [...arreglo];
        const resultado = ordenar(arreglo, compararNumeros);
        assert.deepEqual(resultado, [...arreglo].sort(compararNumeros));
        assert.deepEqual(arreglo, original);
    }
}

const librosConAnioRepetido = [
    { titulo: 'Libro A', anio: 2000 },
    { titulo: 'Libro B', anio: 2000 },
    { titulo: 'Libro C', anio: 1990 }
];
const ordenadosPorAnio = quickSort(
    librosConAnioRepetido,
    (a, b) => a.anio - b.anio
);
const ordenDeIguales = ordenadosPorAnio
    .filter(libro => libro.anio === 2000)
    .map(libro => libro.titulo);

assert.notDeepEqual(ordenDeIguales, ['Libro A', 'Libro B']);

console.log('Pruebas Quick Sort: OK');
console.log('Primera partición:', particionPrueba);
console.log('Orden de iguales tras Quick Sort:', ordenDeIguales);
console.log('La implementación de Lomuto no es estable.');
