function compararISBN(libroA, libroB) {
    return libroA.isbn < libroB.isbn ? -1 : libroA.isbn > libroB.isbn ? 1 : 0;
}

function compararTitulo(libroA, libroB) {
    const tituloA = normalizarTexto(libroA.titulo);
    const tituloB = normalizarTexto(libroB.titulo);
    return tituloA < tituloB ? -1 : tituloA > tituloB ? 1 : 0;
}

function compararExhibicion(libroA, libroB) {
    return libroA.anio - libroB.anio || compararTitulo(libroA, libroB);
}

function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function bubbleSort(arreglo, comparar) {
    const copia = [...arreglo];

    for (let i = 0; i < copia.length - 1; i++) {
        let huboIntercambio = false;
        for (let j = 0; j < copia.length - 1 - i; j++) {
            if (comparar(copia[j], copia[j + 1]) > 0) {
                const temporal = copia[j];
                copia[j] = copia[j + 1];
                copia[j + 1] = temporal;
                huboIntercambio = true;
            }
        }
        if (!huboIntercambio) {
            break;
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
        if (menor !== i) {
            const temporal = copia[i];
            copia[i] = copia[menor];
            copia[menor] = temporal;
        }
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

function mergeSort(arreglo, comparar) {
    if (arreglo.length <= 1) {
        return [...arreglo];
    }

    const mitad = Math.floor(arreglo.length / 2);
    const izquierda = mergeSort(arreglo.slice(0, mitad), comparar);
    const derecha = mergeSort(arreglo.slice(mitad), comparar);
    const resultado = [];
    let i = 0;
    let j = 0;

    while (i < izquierda.length && j < derecha.length) {
        if (comparar(izquierda[i], derecha[j]) <= 0) {
            resultado.push(izquierda[i]);
            i++;
        } else {
            resultado.push(derecha[j]);
            j++;
        }
    }

    while (i < izquierda.length) {
        resultado.push(izquierda[i]);
        i++;
    }
    while (j < derecha.length) {
        resultado.push(derecha[j]);
        j++;
    }

    return resultado;
}

function intercambiar(arreglo, indiceA, indiceB) {
    const temporal = arreglo[indiceA];
    arreglo[indiceA] = arreglo[indiceB];
    arreglo[indiceB] = temporal;
}

function quickSort(arreglo, comparar) {
    const copia = [...arreglo];

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const medio = Math.floor((inicio + fin) / 2);
            let pivote = inicio;

            if (comparar(copia[inicio], copia[medio]) < 0) {
                if (comparar(copia[medio], copia[fin]) < 0) {
                    pivote = medio;
                } else {
                    pivote = comparar(copia[inicio], copia[fin]) < 0
                        ? fin
                        : inicio;
                }
            } else if (comparar(copia[inicio], copia[fin]) < 0) {
                pivote = inicio;
            } else {
                pivote = comparar(copia[medio], copia[fin]) < 0
                    ? fin
                    : medio;
            }

            intercambiar(copia, pivote, fin);
            const valorPivote = copia[fin];
            let menor = inicio - 1;

            for (let actual = inicio; actual < fin; actual++) {
                if (comparar(copia[actual], valorPivote) <= 0) {
                    menor++;
                    intercambiar(copia, menor, actual);
                }
            }

            const posicionPivote = menor + 1;
            intercambiar(copia, posicionPivote, fin);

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

module.exports = {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
    normalizarTexto,
    compararISBN,
    compararTitulo,
    compararExhibicion
};
