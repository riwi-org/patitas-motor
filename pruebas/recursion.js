const assert = require('assert');
const { cargarDatos } = require('../src/reporte');

const registro = cargarDatos();
const condicion = (a) => a.motivo.includes('Vacunación');
const inexistente = (a) => a.motivo === 'Cirugía';

for (const mascota of registro.mascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  // tamaño: recursivo vs. contador iterativo
  assert.strictEqual(historial.tamanioRecursivo(), historial.obtenerTamanio(), `${mascota}: tamaño`);

  // costo: recursivo vs. suma iterativa
  let sumaIterativa = 0;
  historial.recorrer((a) => { sumaIterativa += a.costo; });
  assert.strictEqual(historial.costoTotalRecursivo(), sumaIterativa, `${mascota}: costo`);

  // búsqueda: recursiva vs. iterativa, con un dato existente y otro inexistente
  assert.deepStrictEqual(historial.buscarRecursivo(condicion), historial.buscar(condicion), `${mascota}: buscar`);
  assert.strictEqual(historial.buscarRecursivo(inexistente), null, `${mascota}: buscar inexistente`);

  // reverso: el orden debe ser el inverso del iterativo
  const reverso = [];
  historial.imprimirAlReves((a) => reverso.push(a.motivo));
  const esperado = historial.aArreglo().map((a) => a.motivo).reverse();
  assert.deepStrictEqual(reverso, esperado, `${mascota}: orden inverso`);

  console.log(`✔ ${mascota}: las cuatro versiones coinciden con las iterativas`);
}

// Lista vacía: todos los casos base
const vacia = new (require('../src/estructuras/ListaEnlazada'))();
assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(condicion), null);
vacia.imprimirAlReves(() => assert.fail('No debe imprimir nada'));
console.log('✔ Lista vacía: casos base');

console.log('\nTodas las pruebas recursivas pasaron.');