const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];
        this.recorrer(dato => resultado.push(dato));
        return resultado;
    }

    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    tamanioRecursivo() {
        return this._contarNodos(this.cabeza);
    }

    _contarNodos(nodo) {
        if (nodo === null) {
            return 0;
        }

        return 1 + this._contarNodos(nodo.siguiente);
    }

    costoTotalRecursivo() {
        return this._sumarCostos(this.cabeza);
    }

    _sumarCostos(nodo) {
        if (nodo === null) {
            return 0;
        }

        return nodo.dato.costo + this._sumarCostos(nodo.siguiente);
    }

    buscarRecursivo(condicion) {
        return this._buscarNodo(this.cabeza, condicion);
    }

    _buscarNodo(nodo, condicion) {
        if (nodo === null) {
            return null;
        }

        if (condicion(nodo.dato)) {
            return nodo.dato;
        }

        return this._buscarNodo(nodo.siguiente, condicion);
    }

    imprimirAlReves() {
        this._imprimirAlReves(this.cabeza);
    }

    _imprimirAlReves(nodo) {
        if (nodo === null) {
            return;
        }
        this._imprimirAlReves(nodo.siguiente);
        console.log(nodo.dato);
    }

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;
                if (actual === this.cola) {
                    this.cola = nuevo;
                }
                this.tamanio++;
                return;
            }
            actual = actual.siguiente;
        }
    }

    eliminar(condicion) {
        let actual = this.cabeza;
        let anterior = null;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoEliminado = actual.dato;
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                    if (this.cabeza === null) {
                        this.cola = null;
                    }
                } else {
                    anterior.siguiente = actual.siguiente;
                    if (actual === this.cola) {
                        this.cola = anterior;
                    }
                }
                this.tamanio--;
                return datoEliminado;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }
}


module.exports = ListaEnlazada;
