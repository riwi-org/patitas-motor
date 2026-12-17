const assert = require('assert');
const Editor = require('../src/dominio/Editor');

const LOLA = 'Lola (gata)';
const A = { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 };
const B = { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const C = { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

// Motivos del historial de Lola, en orden
function motivos(editor) {
    const historial = editor.registro.obtenerHistorial(LOLA);
    return historial ? historial.aArreglo().map((a) => a.motivo) : [];
}

// Verifica el historial y el tamaño de ambas pilas
function verificar(editor, esperado, deshacer, rehacer, paso) {
    assert.deepStrictEqual(motivos(editor), esperado, `${paso}: historial incorrecto`);
    assert.strictEqual(editor.pilaDeshacer.tamanio(), deshacer, `${paso}: pila de deshacer incorrecta`);
    assert.strictEqual(editor.pilaRehacer.tamanio(), rehacer, `${paso}: pila de rehacer incorrecta`);
    console.log(`✔ ${paso}`);
}

const editor = new Editor();

// Secuencia de la bitácora
editor.agregar(LOLA, A);
verificar(editor, ['Vacunación anual'], 1, 0, 'Paso 1: agregar A');

editor.agregar(LOLA, B);
verificar(editor, ['Vacunación anual', 'Control de peso'], 2, 0, 'Paso 2: agregar B');

editor.eliminar(LOLA, (a) => a.motivo === 'Vacunación anual');
verificar(editor, ['Control de peso'], 3, 0, 'Paso 3: eliminar A');

editor.deshacer();
verificar(editor, ['Vacunación anual', 'Control de peso'], 2, 1, 'Paso 4: deshacer');

editor.deshacer();
verificar(editor, ['Vacunación anual'], 1, 2, 'Paso 5: deshacer');

editor.rehacer();
verificar(editor, ['Vacunación anual', 'Control de peso'], 2, 1, 'Paso 6: rehacer');

editor.agregar(LOLA, C);
verificar(editor, ['Vacunación anual', 'Control de peso', 'Limpieza dental'], 3, 0, 'Paso 7: agregar C (vacía rehacer)');

const sinEfecto = editor.rehacer();
assert.strictEqual(sinEfecto, false, 'Rehacer sin acciones deshechas debe devolver false');
verificar(editor, ['Vacunación anual', 'Control de peso', 'Limpieza dental'], 3, 0, 'Paso 8: rehacer sin efecto');

// Caso borde: deshacer y rehacer con pilas vacías no fallan
const vacio = new Editor();
assert.strictEqual(vacio.deshacer(), false);
assert.strictEqual(vacio.rehacer(), false);
console.log('✔ Caso borde: deshacer y rehacer con pilas vacías');

// Caso borde: eliminar algo que no existe no cambia nada
const sinCambio = new Editor();
sinCambio.agregar(LOLA, A);
assert.strictEqual(sinCambio.eliminar(LOLA, (a) => a.motivo === 'Cirugía'), false);
assert.strictEqual(sinCambio.pilaDeshacer.tamanio(), 1, 'Eliminar inexistente no debe registrar acción');
assert.deepStrictEqual(motivos(sinCambio), ['Vacunación anual']);
console.log('✔ Caso borde: eliminar inexistente no cambia nada');

// Caso borde: deshacer la creación de un historial elimina la mascota del registro
const nueva = new Editor();
nueva.agregar('Toby (perro)', A);
nueva.deshacer();
assert.strictEqual(nueva.registro.obtenerHistorial('Toby (perro)'), null, 'Deshacer la creación debe quitar el historial');
console.log('✔ Caso borde: deshacer la creación de un historial');

console.log('\nTodas las pruebas del editor pasaron.');