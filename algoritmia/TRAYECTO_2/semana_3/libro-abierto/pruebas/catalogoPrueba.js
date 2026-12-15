const assert = require('node:assert/strict');
const {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
    compararISBN
} = require('../src/algoritmos');
const catalogo = require('../src/catalogo');

const muestra = [
    { isbn: '3', titulo: 'C', autor: 'Autor', anio: 2000 },
    { isbn: '1', titulo: 'A', autor: 'Autor', anio: 1990 },
    { isbn: '2', titulo: 'B', autor: 'Autor', anio: 2000 }
];
const esperado = ['1', '2', '3'];

for (const ordenar of [
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort
]) {
    const original = [...muestra];
    const resultado = ordenar(muestra, compararISBN);
    assert.deepEqual(resultado.map(libro => libro.isbn), esperado);
    assert.deepEqual(muestra, original);
}

assert.equal(catalogo.buscarISBN('9788491050295').titulo, 'El principito');
assert.equal(catalogo.buscarISBN('0000000000000'), null);
assert.equal(catalogo.buscarPorTitulo('EL PRINCIPITO')[0].isbn, '9788491050295');
assert.equal(catalogo.buscarPorAutor('garcia marquez').length, 2);
assert.deepEqual(catalogo.autocompletar('la ca'), [
    'La casa de Bernarda Alba',
    'La casa de los espíritus'
]);
assert.deepEqual(catalogo.autocompletar('xyz'), []);
assert.equal(catalogo.topPrestados(10).length, 10);
assert.ok(
    catalogo.topPrestados(10).every(
        (libro, indice, lista) =>
            indice === 0 || lista[indice - 1].prestamos >= libro.prestamos
    )
);
assert.ok(
    catalogo.librosDeExhibicion().every(libro => libro.exhibicion)
);

console.log('Pruebas de Libro Abierto: OK');
