const assert = require('node:assert/strict');
const {
    topPrestados,
    topPrestadosSeleccion,
    ordenarLibrosPorTitulo,
    primeraPosicionPrefijo,
    autocompletar
} = require('../src/catalogoLibros');

const libros = [
    { id: 1, titulo: 'La casa azul', prestamos: 15 },
    { id: 2, titulo: 'Álgebra fácil', prestamos: 40 },
    { id: 3, titulo: 'La casa de papel', prestamos: 25 },
    { id: 4, titulo: 'El árbol', prestamos: 10 },
    { id: 5, titulo: 'La casa verde', prestamos: 30 },
    { id: 6, titulo: 'Cien años de soledad', prestamos: 50 }
];

const rankingOrdenado = topPrestados(libros, 4);
const rankingSeleccion = topPrestadosSeleccion(libros, 4);
assert.deepEqual(rankingOrdenado, rankingSeleccion);
assert.deepEqual(
    rankingOrdenado.map(libro => libro.prestamos),
    [50, 40, 30, 25]
);
assert.equal(topPrestados(libros, 0).length, 0);

const catalogoOrdenado = ordenarLibrosPorTitulo(libros);
const titulos = catalogoOrdenado.map(libro => libro.titulo);
assert.equal(primeraPosicionPrefijo(catalogoOrdenado, 'la ca'), 3);
assert.deepEqual(autocompletar(catalogoOrdenado, 'la ca', 10), [
    'La casa azul',
    'La casa de papel',
    'La casa verde'
]);
assert.deepEqual(autocompletar(catalogoOrdenado, 'ALGEBRA', 10), [
    'Álgebra fácil'
]);
assert.deepEqual(autocompletar(catalogoOrdenado, 'zorro', 10), []);
assert.deepEqual(autocompletar(catalogoOrdenado, '', 3), titulos.slice(0, 3));
assert.deepEqual(autocompletar(catalogoOrdenado, 'la ca', 2), [
    'La casa azul',
    'La casa de papel'
]);

console.log('Pruebas catálogo de libros: OK');
console.log('Prefijo frecuente "la ca":', autocompletar(catalogoOrdenado, 'la ca', 10));
console.log('Prefijo de un resultado "ALGEBRA":', autocompletar(catalogoOrdenado, 'ALGEBRA', 10));
console.log('Prefijo sin resultados "zorro":', autocompletar(catalogoOrdenado, 'zorro', 10));
console.log('Prefijo vacío (máximo 3):', autocompletar(catalogoOrdenado, '', 3));
