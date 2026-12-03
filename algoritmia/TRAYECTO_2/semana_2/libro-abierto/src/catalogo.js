const libros = require('./datos');
const {
    mergeSort,
    normalizarTexto,
    compararISBN,
    compararTitulo,
    compararExhibicion
} = require('./algoritmos');

const catalogoPorISBN = mergeSort(libros, compararISBN);
const catalogoPorTitulo = mergeSort(libros, compararTitulo);

function buscarISBN(isbn) {
    let inicio = 0;
    let fin = catalogoPorISBN.length - 1;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const libro = catalogoPorISBN[medio];

        if (libro.isbn === isbn) {
            return libro;
        }
        if (libro.isbn < isbn) {
            inicio = medio + 1;
        } else {
            fin = medio - 1;
        }
    }

    return null;
}

function buscarPorTitulo(titulo) {
    const tituloBuscado = normalizarTexto(titulo);
    return libros.filter(
        libro => normalizarTexto(libro.titulo) === tituloBuscado
    );
}

function buscarPorAutor(autor) {
    const autorBuscado = normalizarTexto(autor);
    return libros.filter(
        libro => normalizarTexto(libro.autor).includes(autorBuscado)
    );
}

function primeraPosicionPrefijo(prefijo) {
    const prefijoNormalizado = normalizarTexto(prefijo);
    let inicio = 0;
    let fin = catalogoPorTitulo.length;

    while (inicio < fin) {
        const medio = Math.floor((inicio + fin) / 2);
        const titulo = normalizarTexto(catalogoPorTitulo[medio].titulo);
        if (titulo < prefijoNormalizado) {
            inicio = medio + 1;
        } else {
            fin = medio;
        }
    }

    return inicio;
}

function autocompletar(prefijo, max = 10) {
    const limite = Math.max(0, Math.floor(max));
    const prefijoNormalizado = normalizarTexto(prefijo);
    const resultados = [];
    let posicion = primeraPosicionPrefijo(prefijoNormalizado);

    while (
        posicion < catalogoPorTitulo.length &&
        resultados.length < limite
    ) {
        const titulo = catalogoPorTitulo[posicion].titulo;
        if (!normalizarTexto(titulo).startsWith(prefijoNormalizado)) {
            break;
        }
        resultados.push(titulo);
        posicion++;
    }

    return resultados;
}

function topPrestados(cantidad = 10) {
    const ordenados = mergeSort(
        libros,
        (libroA, libroB) =>
            libroB.prestamos - libroA.prestamos ||
            compararISBN(libroA, libroB)
    );
    return ordenados.slice(0, Math.max(0, Math.floor(cantidad)));
}

function librosDeExhibicion() {
    return mergeSort(
        libros.filter(libro => libro.exhibicion),
        compararExhibicion
    );
}

function listarCatalogo() {
    return [...catalogoPorISBN];
}

module.exports = {
    buscarISBN,
    buscarPorTitulo,
    buscarPorAutor,
    autocompletar,
    primeraPosicionPrefijo,
    topPrestados,
    librosDeExhibicion,
    listarCatalogo,
};

if (require.main === module) {
    console.log('LIBRO ABIERTO v1.0');
    console.log(`Catálogo cargado: ${libros.length} libros\n`);

    console.log('CONSULTA POR TÍTULO: "el principito"');
    console.table(buscarPorTitulo('el principito'));

    console.log('CONSULTA POR AUTOR: "garcía márquez"');
    console.table(buscarPorAutor('garcía márquez'));

    console.log('CONSULTA POR ISBN: 9788491050295');
    console.table([buscarISBN('9788491050295')].filter(Boolean));

    console.log('TOP 10 MÁS PRESTADOS');
    console.table(
        topPrestados(10).map(({ titulo, autor, prestamos }) => ({
            titulo,
            autor,
            prestamos
        }))
    );

    console.log('AUTOCOMPLETAR "la ca"');
    console.log(autocompletar('la ca', 10));
    console.log('AUTOCOMPLETAR "el pr"');
    console.log(autocompletar('el pr', 10));
    console.log('AUTOCOMPLETAR "xyz"');
    console.log(autocompletar('xyz', 10));

    console.log('CATÁLOGO DE LA EXHIBICIÓN, ORDENADO POR AÑO');
    console.table(
        librosDeExhibicion().map(({ titulo, anio, autor }) => ({
            anio,
            titulo,
            autor
        }))
    );
}
