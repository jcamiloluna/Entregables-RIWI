
const { mezclar, mergeSort } = require('../src/mergeSort');
const izquierda = [1998, 2005, 2010];
const derecha = [1995, 2001, 2012];

const compararAnios = (a, b) => a - b;

const resultado = mezclar(izquierda, derecha, compararAnios);

console.log('PRUEBA 1: MEZCLAR LISTAS');
console.log('Lista izquierda:', izquierda);
console.log('Lista derecha:', derecha);
console.log('Resultado combinado:', resultado);
console.log('\nPRUEBA 2: AÑOS REPETIDOS');

const repetidos = mezclar(
    [1998, 2005],
    [1998, 2010],
    compararAnios
);

console.log('Resultado:', repetidos);
console.log('\nPRUEBA 3: ARREGLO VACÍO');

const vacio = mezclar([], [1995, 2001, 2012], compararAnios);

console.log('Resultado:', vacio);
console.log('\nPRUEBA 4: MERGE SORT COMPLETO');

const numeros = [38, 12, 27, 43, 9, 31, 18, 25];

console.log('Arreglo original:', numeros);

const ordenados = mergeSort(numeros, (a, b) => a - b);

console.log('Arreglo ordenado:', ordenados);



// ======================================
// PRUEBA 5: CONTAR COMPARACIONES
// ======================================

console.log('\nPRUEBA 5: COMPLEJIDAD DE MERGE SORT');

const tamanios = [1000, 10000, 100000];

for (const n of tamanios) {
    let comparaciones = 0;

    // Generar libros de prueba
    const libros = Array.from({ length: n }, (_, i) => ({
        id: i + 1,
        anio: (i * 7919) % 100000
    }));

    // Comparador que cuenta cada comparación
    const compararLibros = (a, b) => {
        comparaciones++;
        return a.anio - b.anio;
    };

    mergeSort(libros, compararLibros);

    const referencia = n * Math.log2(n);

    console.log(`\nLibros: ${n}`);
    console.log(`Comparaciones reales: ${comparaciones}`);
    console.log(`Referencia n * log2(n): ${Math.round(referencia)}`);
    console.log(
        `Relación real/referencia: ${(comparaciones / referencia).toFixed(2)}`
    );
}

console.log('\nPRUEBA 6: ESTABILIDAD');

const librosConMismoAnio = [
    { titulo: 'Libro A', anio: 2000 },
    { titulo: 'Libro B', anio: 1995 },
    { titulo: 'Libro C', anio: 2000 },
    { titulo: 'Libro D', anio: 1990 },
    { titulo: 'Libro E', anio: 2000 }
];

const resultadoEstable = mergeSort(
    librosConMismoAnio,
    (a, b) => a.anio - b.anio
);

console.log('Orden original:');
console.log(librosConMismoAnio);

console.log('\nOrden después de Merge Sort:');
console.log(resultadoEstable);

console.log('\nOrden de los libros del año 2000:');

const librosDel2000 = resultadoEstable
    .filter(libro => libro.anio === 2000)
    .map(libro => libro.titulo);

console.log(librosDel2000);

console.log(
    '¿Es estable?',
    JSON.stringify(librosDel2000) ===
    JSON.stringify(['Libro A', 'Libro C', 'Libro E'])
);

