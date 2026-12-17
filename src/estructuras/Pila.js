const Nodo = require('./Nodo');

// Pila LIFO construida con nodos: el tope es la cabeza de la cadena
class Pila {
    constructor() {
        this.cima = null;
        this.contador = 0;
    }

    // O(1)
    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cima;
        this.cima = nuevo;
        this.contador++;
        return this;
    }

    // O(1): devuelve el tope y lo quita, o null si la pila está vacía
    desapilar() {
        if (this.estaVacia()) {
            return null;
        }
        const dato = this.cima.dato;
        this.cima = this.cima.siguiente;
        this.contador--;
        return dato;
    }

    // O(1): mira el tope sin quitarlo
    verTope() {
        return this.estaVacia() ? null : this.cima.dato;
    }

    // O(1)
    estaVacia() {
        return this.cima === null;
    }

    // O(1)
    tamanio() {
        return this.contador;
    }

    // O(1): descarta todos los nodos soltando una sola referencia
    vaciar() {
        this.cima = null;
        this.contador = 0;
        return this;
    }
}

module.exports = Pila;