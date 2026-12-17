const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // O(1): no recorre la lista
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
        return this;
    }

    // O(1): no recorre la lista
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }
        this.tamanio++;
        return this;
    }

    // Devuelve el primer dato que cumple la condición, o null si no existe. O(n)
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

    // Inserta un dato después del primer nodo que cumple la condición.
    // Devuelve true si insertó, false si no encontró el nodo. O(n)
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
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    // Elimina el primer nodo que cumple la condición y devuelve su dato,
    // o null si no existe. O(n) en el peor caso
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;   // caso 1: eliminar la cabeza
                } else {
                    anterior.siguiente = actual.siguiente; // casos 2 y 3: intermedio o cola
                }
                if (actual === this.cola) {
                    this.cola = anterior;             // caso 3: eliminar la cola
                }
                const dato = actual.dato;
                actual.siguiente = null;            // se corta el nodo eliminado
                this.tamanio--;
                return dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    // Ejecuta callback(dato, indice) por cada elemento, en orden. O(n)
    recorrer(callback) {
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null) {
            callback(actual.dato, indice);
            actual = actual.siguiente;
            indice++;
        }
    }

    // Devuelve los datos en un arreglo (útil para pruebas). O(n)
    aArreglo() {
        const resultado = [];
        this.recorrer((dato) => resultado.push(dato));
        return resultado;
    }

    // Elimina el dato en la posición indicada (0 = cabeza) y lo devuelve.
    // Devuelve null si la posición no existe. O(n)
    eliminarEn(indice) {
        if (indice < 0 || indice >= this.tamanio) {
            return null;
        }
        let anterior = null;
        let actual = this.cabeza;
        let i = 0;
        while (i < indice) {
            anterior = actual;
            actual = actual.siguiente;
            i++;
        }
        if (anterior === null) {
            this.cabeza = actual.siguiente;
        } else {
            anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) {
            this.cola = anterior;
        }
        const dato = actual.dato;
        actual.siguiente = null;
        this.tamanio--;
        return dato;
    }

    // Inserta el dato en la posición indicada (0 = cabeza). Devuelve false si
    // la posición no es válida. O(n)
    insertarEn(indice, dato) {
        if (indice < 0 || indice > this.tamanio) {
            return false;
        }
        if (indice === 0) {
            this.agregarAlInicio(dato);
            return true;
        }
        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }
        let anterior = this.cabeza;
        let i = 1;
        while (i < indice) {
            anterior = anterior.siguiente;
            i++;
        }
        const nuevo = new Nodo(dato);
        nuevo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevo;
        this.tamanio++;
        return true;
    }
    // Recursivo. O(n) tiempo, O(n) pila de llamadas
    tamanioRecursivo() {
        return contarDesde(this.cabeza);
    }

    // Recursivo. Suma el campo costo de cada atención. O(n) tiempo, O(n) pila
    costoTotalRecursivo() {
        return costoDesde(this.cabeza);
    }

    // Recursivo. Devuelve el primer dato que cumple la condición, o null. O(n) tiempo, O(n) pila
    buscarRecursivo(condicion) {
        return buscarDesde(this.cabeza, condicion);
    }

    // Recursivo. Llama a mostrar con cada dato, de la más reciente a la más antigua.
    // No usa arreglos ni pilas explícitas. O(n) tiempo, O(n) pila de llamadas
    imprimirAlReves(mostrar = console.log) {
        imprimirDesde(this.cabeza, mostrar);
    }
    estaVacia() {
        return this.cabeza === null;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}
// Cuenta los nodos desde el nodo dado hasta el final
function contarDesde(nodo) {
    if (nodo === null) return 0;
    return 1 + contarDesde(nodo.siguiente);
}

// Suma el costo de los nodos desde el nodo dado
function costoDesde(nodo) {
    if (nodo === null) return 0;
    return nodo.dato.costo + costoDesde(nodo.siguiente);
}

// Devuelve el primer dato que cumple la condición, desde el nodo dado
function buscarDesde(nodo, condicion) {
    if (nodo === null) return null;
    if (condicion(nodo.dato)) return nodo.dato;
    return buscarDesde(nodo.siguiente, condicion);
}

// Llama a mostrar primero con el resto de la lista y luego con el dato actual
function imprimirDesde(nodo, mostrar) {
    if (nodo === null) return;
    imprimirDesde(nodo.siguiente, mostrar);
    mostrar(nodo.dato);
}
module.exports = ListaEnlazada;