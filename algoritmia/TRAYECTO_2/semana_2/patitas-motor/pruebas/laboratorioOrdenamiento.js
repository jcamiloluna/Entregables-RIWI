const { mergeSort } = require('../src/mergeSort');
const {
    quickSort,
    quickSortMedianaTres
} = require('../src/quickSort');
const {
    compararPrestamosDescendente,
    topPrestados,
    topPrestadosSeleccion
} = require('../src/catalogoLibros');

function bubbleSort(arreglo, comparar) {
    const copia = [...arreglo];
    for (let i = 0; i < copia.length - 1; i++) {
        for (let j = 0; j < copia.length - 1 - i; j++) {
            if (comparar(copia[j], copia[j + 1]) > 0) {
                const temporal = copia[j];
                copia[j] = copia[j + 1];
                copia[j + 1] = temporal;
            }
        }
    }
    return copia;
}

function selectionSort(arreglo, comparar) {
    const copia = [...arreglo];
    for (let i = 0; i < copia.length - 1; i++) {
        let menor = i;
        for (let j = i + 1; j < copia.length; j++) {
            if (comparar(copia[j], copia[menor]) < 0) {
                menor = j;
            }
        }
        const temporal = copia[i];
        copia[i] = copia[menor];
        copia[menor] = temporal;
    }
    return copia;
}

function insertionSort(arreglo, comparar) {
    const copia = [...arreglo];
    for (let i = 1; i < copia.length; i++) {
        const actual = copia[i];
        let j = i - 1;
        while (j >= 0 && comparar(copia[j], actual) > 0) {
            copia[j + 1] = copia[j];
            j--;
        }
        copia[j + 1] = actual;
    }
    return copia;
}

function generarLibros(cantidad) {
    const libros = [];
    for (let i = 0; i < cantidad; i++) {
        libros.push({
            id: i + 1,
            anio: Math.floor(Math.random() * 50) + 1970
        });
    }
    return libros;
}

function compararPorAnio(a, b) {
    return a.anio - b.anio;
}

function generarLibrosUnicos(cantidad) {
    const libros = Array.from({ length: cantidad }, (_, i) => ({
        id: i + 1,
        anio: i + 1
    }));

    for (let i = libros.length - 1; i > 0; i--) {
        const indiceAleatorio = Math.floor(Math.random() * (i + 1));
        const temporal = libros[i];
        libros[i] = libros[indiceAleatorio];
        libros[indiceAleatorio] = temporal;
    }

    return libros;
}

function medirTiempo(nombre, algoritmo, libros) {
    const inicio = process.hrtime.bigint();
    const resultado = algoritmo([...libros], compararPorAnio);
    const fin = process.hrtime.bigint();
    const tiempoMs = Number(fin - inicio) / 1_000_000;
    console.log(`${nombre}: ${tiempoMs.toFixed(3)} ms`);
    return resultado;
}

const libros = generarLibros(4000);

console.log('LABORATORIO DE ORDENAMIENTO');
console.log(`Cantidad de libros: ${libros.length}`);

medirTiempo('Merge Sort', mergeSort, libros);
medirTiempo('Bubble Sort', bubbleSort, libros);
medirTiempo('Selection Sort', selectionSort, libros);
medirTiempo('Insertion Sort', insertionSort, libros);

function medirQuickSort(nombre, algoritmo, datos) {
    let comparaciones = 0;
    const compararContando = (a, b) => {
        comparaciones++;
        return compararPorAnio(a, b);
    };

    const inicio = process.hrtime.bigint();
    const resultado = algoritmo(datos, compararContando);
    const fin = process.hrtime.bigint();
    const tiempoMs = Number(fin - inicio) / 1_000_000;
    const correcto = resultado.every(
        (libro, indice) =>
            indice === 0 || resultado[indice - 1].anio <= libro.anio
    );

    console.log(
        `${nombre}: ${comparaciones.toLocaleString('es-CO')} comparaciones, ` +
        `${tiempoMs.toFixed(3)} ms, orden correcto: ${correcto}`
    );
}

const librosDiezMilAleatorios = generarLibrosUnicos(10000);
const librosDiezMilOrdenados = [...librosDiezMilAleatorios].sort(
    compararPorAnio
);

console.log('\nQUICK SORT: 10.000 LIBROS');
medirQuickSort('Pivote final / aleatorios', quickSort, librosDiezMilAleatorios);
medirQuickSort('Pivote final / ordenados', quickSort, librosDiezMilOrdenados);
medirQuickSort(
    'Mediana de tres / ordenados',
    quickSortMedianaTres,
    librosDiezMilOrdenados
);

function medirTopK(nombre, funcion, catalogo, k) {
    let comparaciones = 0;
    const compararContando = (a, b) => {
        comparaciones++;
        return compararPrestamosDescendente(a, b);
    };

    const inicio = process.hrtime.bigint();
    const resultado = funcion(catalogo, k, compararContando);
    const fin = process.hrtime.bigint();
    const tiempoMs = Number(fin - inicio) / 1_000_000;

    console.log(
        `${nombre}, k=${k}: ${comparaciones.toLocaleString('es-CO')} comparaciones, ` +
        `${tiempoMs.toFixed(3)} ms (${resultado.length} resultados)`
    );
}

const catalogoTopK = generarLibros(10000).map((libro, indice) => ({
    ...libro,
    titulo: `Libro ${indice + 1}`,
    prestamos: Math.floor(Math.random() * 100000)
}));

console.log('\nTOP-K: 10.000 LIBROS');
for (const k of [10, 5000]) {
    medirTopK('Merge Sort completo', topPrestados, catalogoTopK, k);
    medirTopK('Selección parcial', topPrestadosSeleccion, catalogoTopK, k);
}