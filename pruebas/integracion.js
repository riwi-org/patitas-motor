const assert = require('assert');
const { simularManana, llamarConSeguridad, MENSAJE_SIN_ESPERA } = require('../src/simulacion');
const Recepcion = require('../src/dominio/Recepcion');

// Motivos del historial de una clave, en orden
const motivosDe = (registro, clave) =>
    registro.obtenerHistorial(clave).aArreglo().map((a) => a.motivo);

// --- Con error simulado y corregido ---
const { editor, eventos } = simularManana({ conError: true });
const registro = editor.registro;

// Caso 1: siete atenciones, una por mascota
assert.strictEqual(registro.mascotas().length, 7, 'Deben existir siete historiales');
const total = registro.mascotas().reduce((acc, m) => acc + registro.obtenerHistorial(m).obtenerTamanio(), 0);
assert.strictEqual(total, 7, 'Deben quedar siete atenciones en total');
console.log('✔ Siete atenciones registradas, una por mascota');

// Caso 2: el error no dejó nada en Max ni en Toby
assert.deepStrictEqual(motivosDe(registro, 'Toby (perro)'), ['Control de vacunas'], 'Toby debe tener solo su atención');
assert.deepStrictEqual(motivosDe(registro, 'Max'), ['Revisión de piel'], 'Max solo debe tener su atención');
console.log('✔ La atención registrada por error se corrigió en el historial correcto');

// Caso 3: la acción de corrección quedó en la pila de deshacer, sin nada por rehacer
assert.strictEqual(editor.pilaDeshacer.tamanio(), 7, 'Debe haber siete acciones deshacibles');
assert.strictEqual(editor.pilaRehacer.tamanio(), 0, 'Después de agregar, la pila de rehacer debe estar vacía');
console.log('✔ La pila de deshacer refleja las siete acciones válidas');

// Caso 4: el error y su detección quedaron registrados
assert.ok(eventos.some((e) => e.includes('Error')), 'Debe registrarse el error');
assert.ok(eventos.some((e) => e.includes('Detectado')), 'Debe registrarse la detección');
console.log('✔ El error y su detección quedan en la bitácora de eventos');

// --- Sin error ---
const limpia = simularManana({ conError: false });
assert.strictEqual(limpia.editor.registro.mascotas().length, 7);
assert.strictEqual(limpia.editor.pilaDeshacer.tamanio(), 7);
assert.ok(!limpia.eventos.some((e) => e.includes('Error')), 'Sin error no debe haber eventos de error');
console.log('✔ Sin error simulado, el resultado es el mismo');

// Caso 5: llamar al siguiente con la sala vacía no falla
const vacia = new Recepcion();
const intento = llamarConSeguridad(vacia);
assert.strictEqual(intento.turno, null, 'Sin espera no debe haber turno');
assert.strictEqual(intento.mensaje, MENSAJE_SIN_ESPERA, 'Debe mostrarse el mensaje');
console.log('✔ Llamar al siguiente con la sala vacía muestra un mensaje sin fallar');

console.log('\nTodas las pruebas de integración pasaron.');