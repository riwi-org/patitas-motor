const Pila = require('../estructuras/Pila');
const RegistroClinico = require('./RegistroClinico');

// Devuelve la posición del primer dato que cumple la condición, o -1
function indiceDe(historial, condicion) {
    let encontrado = -1;
    historial.recorrer((dato, i) => {
        if (encontrado === -1 && condicion(dato)) {
            encontrado = i;
        }
    });
    return encontrado;
}

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // Agrega una atención al final del historial de la mascota
    agregar(mascota, atencion) {
        const historialPrevio = this.registro.obtenerHistorial(mascota);
        const creoHistorial = historialPrevio === null;
        const indice = creoHistorial ? 0 : historialPrevio.obtenerTamanio();

        this.registro.registrarAtencion(mascota, atencion);
        this.registrarAccion({ tipo: 'agregar', mascota, indice, atencion, creoHistorial });
        return true;
    }

    // Elimina la primera atención que cumple la condición. Devuelve false si no hay nada que eliminar
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return false;
        }
        const indice = indiceDe(historial, condicion);
        if (indice === -1) {
            return false;
        }
        const atencion = historial.eliminarEn(indice);
        this.registrarAccion({ tipo: 'eliminar', mascota, indice, atencion });
        return true;
    }

    // Revierte la última acción. Devuelve false si no hay nada que deshacer
    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return false;
        }
        const accion = this.pilaDeshacer.desapilar();
        this.revertir(accion);
        this.pilaRehacer.apilar(accion);
        return true;
    }

    // Vuelve a aplicar la última acción deshecha. Devuelve false si no hay nada que rehacer
    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return false;
        }
        const accion = this.pilaRehacer.desapilar();
        this.aplicar(accion);
        this.pilaDeshacer.apilar(accion);
        return true;
    }

    // Toda acción nueva entra en la pila de deshacer y vacía la de rehacer
    registrarAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.vaciar();
    }

    // Aplica una acción guardada (usado por rehacer)
    aplicar(accion) {
        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else {
            this.registro.obtenerHistorial(accion.mascota).eliminarEn(accion.indice);
        }
    }

    // Revierte una acción guardada (usado por deshacer)
    revertir(accion) {
        if (accion.tipo === 'agregar') {
            this.registro.obtenerHistorial(accion.mascota).eliminarEn(accion.indice);
            if (accion.creoHistorial) {
                this.registro.eliminarHistorial(accion.mascota);
            }
        } else {
            this.registro.obtenerHistorial(accion.mascota).insertarEn(accion.indice, accion.atencion);
        }
    }
}

module.exports = Editor;