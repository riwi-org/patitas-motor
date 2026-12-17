const assert = require('assert');
const Pila = require('../src/estructuras/Pila');

// Caso 0: pila vacía
const p = new Pila();
assert.strictEqual(p.desapilar(), null, 'Vacía: desapilar debe devolver null');
assert.strictEqual(p.verTope(), null, 'Vacía: verTope debe devolver null');
assert.strictEqual(p.estaVacia(), true);
console.log('✔ Caso 0: pila vacía');

// Caso 1: orden LIFO
p.apilar('A').apilar('B').apilar('C');
assert.strictEqual(p.verTope(), 'C');
assert.strictEqual(p.tamanio(), 3);
assert.strictEqual(p.desapilar(), 'C');
assert.strictEqual(p.desapilar(), 'B');
assert.strictEqual(p.desapilar(), 'A');
assert.strictEqual(p.estaVacia(), true);
assert.strictEqual(p.tamanio(), 0);
console.log('✔ Caso 1: orden LIFO');

// Caso 2: vaciar
p.apilar('X').apilar('Y').vaciar();
assert.strictEqual(p.estaVacia(), true);
assert.strictEqual(p.desapilar(), null);
console.log('✔ Caso 2: vaciar');

console.log('\nTodas las pruebas de la pila pasaron.');