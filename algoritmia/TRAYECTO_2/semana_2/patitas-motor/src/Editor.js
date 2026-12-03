const Pila = require('./Pila');

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({
            tipo: 'agregar',
            mascota,
            atencion
        });
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let indice = 0;
        let anteriorDato = null;
        let encontrado = false;
        let actual = historial.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                encontrado = true;
                break;
            }
            anteriorDato = actual.dato;
            actual = actual.siguiente;
            indice++;
        }

        if (encontrado === false) {
            return null;
        }

        const eliminado = historial.eliminar(condicion);
        this.pilaDeshacer.apilar({
            tipo: 'eliminar',
            mascota,
            atencion: eliminado,
            indice,
            anteriorDato
        });
        this.pilaRehacer = new Pila();
        return eliminado;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();
        const historial = this.registro.obtenerHistorial(accion.mascota);

        if (accion.tipo === 'agregar') {
            if (historial !== null) {
                historial.eliminar((dato) => dato === accion.atencion);
            }
        } else if (accion.tipo === 'eliminar') {
            if (historial !== null) {
                if (accion.indice === 0) {
                    historial.agregarAlInicio(accion.atencion);
                } else {
                    historial.insertarDespuesDe(
                        (dato) => dato === accion.anteriorDato,
                        accion.atencion
                    );
                }
            } else {
                this.registro.registrarAtencion(accion.mascota, accion.atencion);
            }
        }

        this.pilaRehacer.apilar(accion);
        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else if (accion.tipo === 'eliminar') {
            const historial = this.registro.obtenerHistorial(accion.mascota);
            if (historial !== null) {
                historial.eliminar((dato) => dato === accion.atencion);
            }
        }

        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}

module.exports = Editor;
