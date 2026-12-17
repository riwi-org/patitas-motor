const assert = require('assert');
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

// Caso 1: servicio de nivel superior en la jerarquía (Consultas > Consulta general)
assert.deepStrictEqual(buscarServicio(catalogo, 'Consulta general'), { nombre: 'Consulta general', precio: 60000 });
assert.deepStrictEqual(rutaDeServicio(catalogo, 'Consulta general'), ['Patitas', 'Consultas', 'Consulta general']);
console.log('✔ Servicio de nivel superior: buscar y ruta');

// Caso 2: servicio en el nivel más profundo
assert.deepStrictEqual(buscarServicio(catalogo, 'Gata'), { nombre: 'Gata', precio: 280000 });
assert.deepStrictEqual(
  rutaDeServicio(catalogo, 'Gata'),
  ['Patitas', 'Cirugías', 'Esterilización', 'Gata']
);
console.log('✔ Servicio más profundo: buscar y ruta completa');

// Caso 3: servicio que no existe
assert.strictEqual(buscarServicio(catalogo, 'Peluquería'), null);
assert.strictEqual(rutaDeServicio(catalogo, 'Peluquería'), null);
console.log('✔ Servicio inexistente devuelve null');

// Caso 4: el primer resultado es el que se devuelve (retorno temprano)
const duplicado = {
  nombre: 'Raíz',
  servicios: [],
  subcategorias: [
    { nombre: 'A', servicios: [{ nombre: 'Vacuna', precio: 1 }], subcategorias: [] },
    { nombre: 'B', servicios: [{ nombre: 'Vacuna', precio: 2 }], subcategorias: [] },
  ],
};
assert.strictEqual(buscarServicio(duplicado, 'Vacuna').precio, 1, 'Debe devolver la primera coincidencia');
assert.deepStrictEqual(rutaDeServicio(duplicado, 'Vacuna'), ['Raíz', 'A', 'Vacuna']);
console.log('✔ Retorno temprano: se devuelve la primera coincidencia');

// Caso 5: paquete de Cirugías con descuento aplicado una sola vez
assert.strictEqual(precioPaquete(catalogo.subcategorias[1]), 702000);
console.log('✔ precioPaquete(Cirugías) = 702.000 (780.000 con 10 % de descuento)');

// Caso 6: categoría vacía
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };
assert.strictEqual(precioPaquete(vacia), 0);
assert.deepStrictEqual(serviciosEnRango(vacia, 0, 1000000), []);
assert.strictEqual(buscarServicio(vacia, 'Gata'), null);
assert.strictEqual(rutaDeServicio(vacia, 'Gata'), null);
console.log('✔ Categoría vacía');

// Caso 7: rango de precios en cualquier nivel
const enRango = serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
assert.deepStrictEqual(
  enRango.sort(),
  ['Cardiología', 'Consulta a domicilio', 'Con anestesia', 'Dermatología', 'Triple felina'].sort(),
  'serviciosEnRango debe devolver los cinco servicios correctos'
);
console.log('✔ serviciosEnRango(80000, 150000) devuelve los cinco servicios correctos');

console.log('\nTodas las pruebas de búsqueda pasaron.');