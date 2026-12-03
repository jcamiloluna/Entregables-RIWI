const { mergeSort } = require('./mergeSort');

function compararPrestamosDescendente(libroA, libroB) {
    return libroB.prestamos - libroA.prestamos || libroA.id - libroB.id;
}

function topPrestados(libros, k, comparar = compararPrestamosDescendente) {
    const cantidad = Math.max(0, Math.min(Math.floor(k), libros.length));
    return mergeSort(libros, comparar).slice(0, cantidad);
}

function topPrestadosSeleccion(
    libros,
    k,
    comparar = compararPrestamosDescendente
) {
    const copia = [...libros];
    const cantidad = Math.max(0, Math.min(Math.floor(k), copia.length));

    for (let posicion = 0; posicion < cantidad; posicion++) {
        let posicionMaxima = posicion;

        for (let actual = posicion + 1; actual < copia.length; actual++) {
            if (comparar(copia[actual], copia[posicionMaxima]) < 0) {
                posicionMaxima = actual;
            }
        }

        const temporal = copia[posicion];
        copia[posicion] = copia[posicionMaxima];
        copia[posicionMaxima] = temporal;
    }

    return copia.slice(0, cantidad);
}

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function obtenerTitulo(libroOTitulo) {
    return typeof libroOTitulo === 'string'
        ? libroOTitulo
        : libroOTitulo.titulo;
}

function compararPorTitulo(libroA, libroB) {
    const tituloA = normalizarTexto(obtenerTitulo(libroA));
    const tituloB = normalizarTexto(obtenerTitulo(libroB));

    if (tituloA < tituloB) {
        return -1;
    }
    if (tituloA > tituloB) {
        return 1;
    }
    return 0;
}

function ordenarLibrosPorTitulo(libros) {
    return mergeSort(libros, compararPorTitulo);
}

function primeraPosicionPrefijo(titulosOrdenados, prefijo) {
    const prefijoNormalizado = normalizarTexto(prefijo);
    let inicio = 0;
    let fin = titulosOrdenados.length;

    while (inicio < fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const titulo = normalizarTexto(obtenerTitulo(titulosOrdenados[medio]));

        if (titulo < prefijoNormalizado) {
            inicio = medio + 1;
        } else {
            fin = medio;
        }
    }

    return inicio;
}

function autocompletar(librosOrdenadosPorTitulo, prefijo, max = 10) {
    const limite = Math.max(0, Math.floor(max));
    const prefijoNormalizado = normalizarTexto(prefijo);
    const resultados = [];
    let posicion = primeraPosicionPrefijo(
        librosOrdenadosPorTitulo,
        prefijoNormalizado
    );

    while (
        posicion < librosOrdenadosPorTitulo.length &&
        resultados.length < limite
    ) {
        const titulo = obtenerTitulo(librosOrdenadosPorTitulo[posicion]);
        if (!normalizarTexto(titulo).startsWith(prefijoNormalizado)) {
            break;
        }
        resultados.push(titulo);
        posicion++;
    }

    return resultados;
}

module.exports = {
    compararPrestamosDescendente,
    topPrestados,
    topPrestadosSeleccion,
    normalizarTexto,
    compararPorTitulo,
    ordenarLibrosPorTitulo,
    primeraPosicionPrefijo,
    autocompletar
};
