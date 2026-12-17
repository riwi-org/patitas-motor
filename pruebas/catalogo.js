const assert = require('assert');
const { catalogo, contarServicios, profundidad } = require('../src/dominio/catalogo');

// Caso 1: conteo con el catálogo original
assert.strictEqual(contarServicios(catalogo), 9, 'El catálogo original debe tener 9 servicios');
console.log('✔ contarServicios devuelve 9 con el catálogo original');

// Caso 2: profundidad con el catálogo original (Patitas > Consultas > Especializada)
assert.strictEqual(profundidad(catalogo), 3, 'Profundidad original incorrecta');
console.log('✔ profundidad devuelve 3 con el catálogo original');

// Caso 3: categoría sin subcategorías (caso base)
const hoja = { nombre: 'Rabia', servicios: [{ nombre: 'Rabia', precio: 45000 }], subcategorias: [] };
assert.strictEqual(contarServicios(hoja), 1);
assert.strictEqual(profundidad(hoja), 1);
console.log('✔ Caso base: categoría sin subcategorías');

// Caso 4: categoría vacía
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };
assert.strictEqual(contarServicios(vacia), 0);
assert.strictEqual(profundidad(vacia), 1);
console.log('✔ Caso borde: categoría vacía');

console.log('\nTodas las pruebas del catálogo pasaron.');