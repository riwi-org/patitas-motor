const Nodo = require('./Nodo');

class Cola {
    constructor() {
        this.frente = null;   // primer turno (el próximo en salir)
        this.final = null;    // último turno (el último en llegar)
        this.contador = 0;
    }

    // O(1): no recorre la cola
    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }
        this.contador++;
        return this;
    }

    // O(1): devuelve el dato del frente, o null si la cola está vacía
    desencolar() {
        if (this.estaVacia()) {
            return null;
        }
        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        if (this.frente === null) {
            this.final = null;  // la cola quedó vacía: final también debe ser null
        }
        this.contador--;
        return dato;
    }

    // O(1): mira el frente sin sacarlo
    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    // O(1)
    estaVacia() {
        return this.frente === null;
    }

    // O(1)
    tamanio() {
        return this.contador;
    }
}

module.exports = Cola;