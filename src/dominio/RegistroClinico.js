const ListaEnlazada = require('../estructuras/ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = new Map(); // clave: nombre de la mascota, valor: ListaEnlazada
    }

    // Crea el historial si no existe y agrega la atención al final. O(1) amortizado
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
        return this;
    }

    // Devuelve la ListaEnlazada de la mascota, o null si no tiene historial
    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    // Nombres de las mascotas en el orden en que se registraron
    mascotas() {
        return [...this.historiales.keys()];
    }

    // Elimina el historial completo de una mascota. Devuelve true si existía. O(1)
    eliminarHistorial(mascota) {
        return this.historiales.delete(mascota);
    }
}

module.exports = RegistroClinico;