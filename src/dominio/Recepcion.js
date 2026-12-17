const Cola = require('../estructuras/Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    // Coloca el turno en la cola que corresponde a su tipo. O(1)
    registrarLlegada(turno) {
        if (turno.tipo === 'Urgencia') {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === 'General') {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno desconocido: ${turno.tipo}`);
        }
        return this;
    }

    // Saca el siguiente turno: primero urgencias, luego generales.
    // Devuelve null si no hay nadie esperando. O(1)
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }
        return this.generales.desencolar(); // devuelve null si también está vacía
    }

    // Cantidad total de mascotas esperando. O(1)
    hayEnEspera() {
        return this.urgencias.tamanio() + this.generales.tamanio();
    }
}

module.exports = Recepcion;