
function mezclar(izquierda, derecha, comparar) {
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


function mergeSort(arreglo, comparar) {
    if (arreglo.length <= 1) {
        return arreglo;
    }
    const mitad = Math.floor(arreglo.length / 2);
    const izquierda = arreglo.slice(0, mitad);
    const derecha = arreglo.slice(mitad);
    const izquierdaOrdenada = mergeSort(izquierda, comparar);
    const derechaOrdenada = mergeSort(derecha, comparar);
    return mezclar(izquierdaOrdenada, derechaOrdenada, comparar);
}

module.exports = { mezclar, mergeSort };
