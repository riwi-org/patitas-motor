const assert = require('assert');
const Cola = require('../src/estructuras/Cola');

function turno(mascota, tutor, horaLlegada, motivo) {
    return { mascota, tutor, horaLlegada, motivo };
}

// Vacía la cola y devuelve los datos en el orden en que salieron
function drenar(cola) {
    const salida = [];
    while (!cola.estaVacia()) {
        salida.push(cola.desencolar());
    }
    return salida;
}

// Caso 0: desencolar una cola vacía
const vacia = new Cola();
assert.strictEqual(vacia.desencolar(), null, 'Cola vacía: desencolar debe devolver null');
assert.strictEqual(vacia.verFrente(), null, 'Cola vacía: verFrente debe devolver null');
assert.strictEqual(vacia.tamanio(), 0);
assert.strictEqual(vacia.frente, null);
assert.strictEqual(vacia.final, null);
console.log('✔ Caso 0: desencolar y verFrente en cola vacía');

// Los cinco turnos del sábado, en orden de llegada
const turnos = [
    turno('Toby', 'Tutor de Toby', '08:00', 'Control de vacunas'),
    turno('Max', 'Tutor de Max', '08:05', 'Revisión de piel'),
    turno('Luna', 'Tutor de Luna', '08:10', 'Intoxicación'),
    turno('Simón', 'Tutor de Simón', '08:20', 'Corte de uñas'),
    turno('Kira', 'Tutor de Kira', '08:25', 'Herida en pata'),
];

const cola = new Cola();
for (const t of turnos) {
    cola.encolar(t);
}
assert.strictEqual(cola.tamanio(), 5, 'Tras encolar 5: tamanio debe ser 5');
assert.strictEqual(cola.verFrente(), turnos[0], 'verFrente debe ser el primero que llegó');
assert.strictEqual(cola.tamanio(), 5, 'verFrente no debe sacar el turno');
console.log('✔ Caso 1: encolar cinco turnos y verFrente');

// Desencolar uno: sale Toby y el siguiente pasa a ser el frente
assert.strictEqual(cola.desencolar(), turnos[0]);
assert.strictEqual(cola.tamanio(), 4);
assert.strictEqual(cola.verFrente(), turnos[1]);
console.log('✔ Caso 2: desencolar uno y verificar el nuevo frente');

// Vaciar: los cinco turnos salen en orden FIFO
const resto = drenar(cola);
assert.deepStrictEqual(resto, turnos.slice(1), 'El orden de salida debe ser el de llegada');
console.log('✔ Caso 3: el orden de salida respeta FIFO');

// Al quedar vacía, frente y final deben ser null
assert.strictEqual(cola.frente, null, 'Cola vacía: frente debe ser null');
assert.strictEqual(cola.final, null, 'Cola vacía: final debe ser null');
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.desencolar(), null, 'Desencolar tras vaciar debe devolver null');
console.log('✔ Caso 4: cola vacía deja frente y final en null');

// Reutilizar la cola después de vaciarla
cola.encolar(turnos[2]);
assert.strictEqual(cola.verFrente(), turnos[2]);
assert.strictEqual(cola.final.dato, turnos[2], 'Tras reencolar, final debe apuntar al nuevo turno');
console.log('✔ Caso 5: la cola funciona después de quedar vacía');

console.log('\nTodas las pruebas de la cola pasaron.');