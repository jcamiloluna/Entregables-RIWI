const { performance } = require('node:perf_hooks');
const {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
    compararISBN
} = require('./algoritmos');

function generarLibros(cantidad) {
    const libros = [];
    let semilla = 20261203;

    for (let i = 0; i < cantidad; i++) {
        semilla = (semilla * 48271) % 2147483647;
        libros.push({
            isbn: String(9780000000000 + i).padStart(13, '0'),
            titulo: `Libro ${i + 1}`,
            autor: `Autor ${semilla % 1000}`,
            anio: 1900 + (semilla % 127),
            prestamos: semilla % 10000,
            exhibicion: semilla % 2 === 0
        });
    }

    for (let i = libros.length - 1; i > 0; i--) {
        semilla = (semilla * 48271) % 2147483647;
        const indiceAleatorio = semilla % (i + 1);
        const temporal = libros[i];
        libros[i] = libros[indiceAleatorio];
        libros[indiceAleatorio] = temporal;
    }

    return libros;
}

function estaOrdenado(arreglo, comparar) {
    for (let i = 1; i < arreglo.length; i++) {
        if (comparar(arreglo[i - 1], arreglo[i]) > 0) {
            return false;
        }
    }
    return true;
}

const algoritmos = [
    ['Bubble Sort', bubbleSort, [1000, 10000]],
    ['Selection Sort', selectionSort, [1000, 10000]],
    ['Insertion Sort', insertionSort, [1000, 10000]],
    ['Merge Sort', mergeSort, [1000, 10000, 100000]],
    ['Quick Sort (mediana de tres)', quickSort, [1000, 10000, 100000]]
];

console.log('LABORATORIO DE ORDENAMIENTO — LIBRO ABIERTO');
console.log('Comparador: ISBN ascendente; conjuntos deterministas.\n');

for (const [cantidad, algoritmosDisponibles] of [
    [1000, algoritmos],
    [10000, algoritmos],
    [100000, algoritmos.filter(([, , tamanos]) => tamanos.includes(100000))]
]) {
    const libros = generarLibros(cantidad);
    console.log(`\n${cantidad.toLocaleString('es-CO')} libros`);

    for (const [nombre, algoritmo] of algoritmosDisponibles) {
        const inicio = performance.now();
        const resultado = algoritmo(libros, compararISBN);
        const tiempo = performance.now() - inicio;
        const correcto = estaOrdenado(resultado, compararISBN);

        console.log(
            `${nombre}: ${tiempo.toFixed(3)} ms | ` +
            `orden correcto: ${correcto ? 'sí' : 'NO'}`
        );

        if (!correcto) {
            throw new Error(`${nombre} no ordenó correctamente ${cantidad} libros.`);
        }
    }
}

console.log('\nTodos los algoritmos ejecutados ordenaron correctamente.');
