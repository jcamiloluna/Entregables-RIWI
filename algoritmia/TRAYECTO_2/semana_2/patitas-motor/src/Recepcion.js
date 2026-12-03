const Cola = require('./Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo.toLowerCase() === 'urgencia') {
            this.urgencias.encolar(turno);
        } else {
            this.generales.encolar(turno);
        }
    }

    llamarSiguiente() {
        if (this.urgencias.estaVacia() === false) {
            return this.urgencias.desencolar();
        }
        if (this.generales.estaVacia() === false) {
            return this.generales.desencolar();
        }
        return null;
    }

    hayPendientes() {
        return this.urgencias.estaVacia() === false || this.generales.estaVacia() === false;
    }
}

module.exports = Recepcion;
