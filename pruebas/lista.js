const assert = require('assert');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificarEstado(lista, datosEsperados, nombre) {
    const arreglo = lista.aArreglo();
    assert.deepStrictEqual(arreglo, datosEsperados, `${nombre}: datos incorrectos`);
    assert.strictEqual(lista.obtenerTamanio(), datosEsperados.length, `${nombre}: tamanio incorrecto`);

    if (datosEsperados.length === 0) {
        assert.strictEqual(lista.cabeza, null, `${nombre}: cabeza debería ser null`);
        assert.strictEqual(lista.cola, null, `${nombre}: cola debería ser null`);
    } else {
        assert.strictEqual(lista.cabeza.dato, datosEsperados[0], `${nombre}: cabeza incorrecta`);
        assert.strictEqual(lista.cola.dato, datosEsperados[datosEsperados.length - 1], `${nombre}: cola incorrecta`);
        assert.strictEqual(lista.cola.siguiente, null, `${nombre}: la cola debe apuntar a null`);
    }
    console.log(`✔ ${nombre}`);
}

// Caso A: agregar al final una lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal('A');
verificarEstado(l1, ['A'], 'Caso A: agregar al final en lista vacía');
assert.strictEqual(l1.cabeza, l1.cola, 'Caso A: cabeza y cola deben ser el mismo nodo');

// Caso B: agregar al final una lista con un nodo
l1.agregarAlFinal('B');
verificarEstado(l1, ['A', 'B'], 'Caso B: agregar al final con un nodo');

// Caso C: agregar al final una lista con varios nodos
l1.agregarAlFinal('C');
verificarEstado(l1, ['A', 'B', 'C'], 'Caso C: agregar al final con varios nodos');

// Caso D: agregar al inicio una lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio('A');
verificarEstado(l2, ['A'], 'Caso D: agregar al inicio en lista vacía');
assert.strictEqual(l2.cabeza, l2.cola, 'Caso D: cabeza y cola deben ser el mismo nodo');

// Caso E: agregar al inicio una lista con un nodo
l2.agregarAlInicio('Z');
verificarEstado(l2, ['Z', 'A'], 'Caso E: agregar al inicio con un nodo');

// Caso F: agregar al inicio una lista con varios nodos
const l3 = new ListaEnlazada();
l3.agregarAlFinal('A').agregarAlFinal('B').agregarAlFinal('C');
verificarEstado(l3, ['A', 'B', 'C'], 'Preparación del caso F');
l3.agregarAlInicio('Z');
verificarEstado(l3, ['Z', 'A', 'B', 'C'], 'Caso F: agregar al inicio con varios nodos');

console.log('\nTodas las pruebas pasaron.');