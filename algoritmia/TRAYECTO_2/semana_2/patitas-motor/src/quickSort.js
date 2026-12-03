function intercambiar(arreglo, indiceA, indiceB) {
    const temporal = arreglo[indiceA];
    arreglo[indiceA] = arreglo[indiceB];
    arreglo[indiceB] = temporal;
}

function particion(arreglo, inicio, fin, comparar) {
    const pivote = arreglo[fin];
    let indiceMenor = inicio - 1;

    for (let actual = inicio; actual < fin; actual++) {
        if (comparar(arreglo[actual], pivote) <= 0) {
            indiceMenor++;
            intercambiar(arreglo, indiceMenor, actual);
        }
    }

    const posicionPivote = indiceMenor + 1;
    intercambiar(arreglo, posicionPivote, fin);
    return posicionPivote;
}

function indiceMedianaDeTres(arreglo, inicio, fin, comparar) {
    const medio = Math.floor((inicio + fin) / 2);

    if (comparar(arreglo[inicio], arreglo[medio]) < 0) {
        if (comparar(arreglo[medio], arreglo[fin]) < 0) {
            return medio;
        }
        return comparar(arreglo[inicio], arreglo[fin]) < 0 ? fin : inicio;
    }

    if (comparar(arreglo[inicio], arreglo[fin]) < 0) {
        return inicio;
    }
    return comparar(arreglo[medio], arreglo[fin]) < 0 ? fin : medio;
}

function ordenarConQuickSort(arreglo, comparar, elegirPivote) {
    const copia = [...arreglo];

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            if (elegirPivote !== null) {
                const posicionElegida = elegirPivote(
                    copia,
                    inicio,
                    fin,
                    comparar
                );
                intercambiar(copia, posicionElegida, fin);
            }

            const posicionPivote = particion(copia, inicio, fin, comparar);

            if (posicionPivote - inicio < fin - posicionPivote) {
                ordenar(inicio, posicionPivote - 1);
                inicio = posicionPivote + 1;
            } else {
                ordenar(posicionPivote + 1, fin);
                fin = posicionPivote - 1;
            }
        }
    }

    ordenar(0, copia.length - 1);
    return copia;
}

function quickSort(arreglo, comparar) {
    return ordenarConQuickSort(arreglo, comparar, null);
}

function quickSortMedianaTres(arreglo, comparar) {
    return ordenarConQuickSort(arreglo, comparar, indiceMedianaDeTres);
}

module.exports = {
    particion,
    quickSort,
    quickSortMedianaTres
};
