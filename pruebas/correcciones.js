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

const igual = (valor) => (dato) => dato === valor;

// Caso 1: eliminar en una lista vacía
const l1 = new ListaEnlazada();
assert.strictEqual(l1.eliminar(igual('A')), null, 'Lista vacía: debe devolver null');
verificarEstado(l1, [], 'Caso 1: eliminar en lista vacía');

// Caso 2: eliminar el único nodo
const l2 = new ListaEnlazada();
l2.agregarAlFinal('A');
assert.strictEqual(l2.eliminar(igual('A')), 'A', 'Único nodo: debe devolver el dato eliminado');
verificarEstado(l2, [], 'Caso 2: eliminar el único nodo');

// Caso 3: eliminar la cabeza
const l3 = new ListaEnlazada();
l3.agregarAlFinal('A').agregarAlFinal('B').agregarAlFinal('C');
assert.strictEqual(l3.eliminar(igual('A')), 'A');
verificarEstado(l3, ['B', 'C'], 'Caso 3: eliminar la cabeza');

// Caso 4: eliminar la cola
const l4 = new ListaEnlazada();
l4.agregarAlFinal('A').agregarAlFinal('B').agregarAlFinal('C');
assert.strictEqual(l4.eliminar(igual('C')), 'C');
verificarEstado(l4, ['A', 'B'], 'Caso 4: eliminar la cola');

// Caso 5: eliminar un dato que no existe
const l5 = new ListaEnlazada();
l5.agregarAlFinal('A').agregarAlFinal('B');
assert.strictEqual(l5.eliminar(igual('Z')), null, 'Inexistente: debe devolver null');
verificarEstado(l5, ['A', 'B'], 'Caso 5: eliminar dato inexistente (sin cambios)');

// Caso 6: insertar después de la cola
const l6 = new ListaEnlazada();
l6.agregarAlFinal('A').agregarAlFinal('B');
assert.strictEqual(l6.insertarDespuesDe(igual('B'), 'C'), true);
assert.strictEqual(l6.cola.dato, 'C', 'Insertar tras la cola: la cola debe actualizarse');
verificarEstado(l6, ['A', 'B', 'C'], 'Caso 6: insertar después de la cola');

// Extra: eliminar un nodo intermedio
const l7 = new ListaEnlazada();
l7.agregarAlFinal('A').agregarAlFinal('B').agregarAlFinal('C');
assert.strictEqual(l7.eliminar(igual('B')), 'B');
verificarEstado(l7, ['A', 'C'], 'Extra: eliminar un nodo intermedio');

// Extra: insertar en medio, sin tocar la cola
const l8 = new ListaEnlazada();
l8.agregarAlFinal('A').agregarAlFinal('C');
assert.strictEqual(l8.insertarDespuesDe(igual('A'), 'B'), true);
verificarEstado(l8, ['A', 'B', 'C'], 'Extra: insertar en medio');

// Extra: buscar devuelve el primer dato que cumple, o null
const l9 = new ListaEnlazada();
l9.agregarAlFinal('vacuna').agregarAlFinal('control').agregarAlFinal('vacuna');
assert.strictEqual(l9.buscar(igual('vacuna')), 'vacuna');
assert.strictEqual(l9.buscar(igual('cirugía')), null);
console.log('✔ Extra: buscar');

console.log('\nTodas las pruebas de casos borde pasaron.');