const assert = require('assert');
const { simular, promedioEspera, agenda, aMinutos } = require('../src/simulacion');

const atenciones = simular(agenda);

// nadie se atiende antes de su hora de llegada
for (const a of atenciones) {
    assert.ok(a.inicio >= a.llegada, `${a.mascota} atendida antes de llegar`);
}
console.log('✔ Ninguna mascota se atiende antes de su llegada');

// ninguna general empieza mientras haya una urgencia esperando
for (const general of atenciones.filter((a) => a.tipo === 'General')) {
    const urgenciaEsperando = atenciones.some(
        (u) => u.tipo === 'Urgencia' && u.llegada <= general.inicio && u.inicio > general.inicio
    );
    assert.ok(!urgenciaEsperando, `${general.mascota} atendida mientras esperaba una urgencia`);
}
console.log('✔ Ninguna consulta general se atiende con una urgencia esperando');

// orden de llegada dentro de cada tipo
for (const tipo of ['Urgencia', 'General']) {
    const orden = atenciones.filter((a) => a.tipo === tipo).map((a) => a.mascota);
    const esperado = agenda
        .filter((a) => a.tipo === tipo)
        .sort((a, b) => a.llegada - b.llegada)
        .map((a) => a.mascota);
    assert.deepStrictEqual(orden, esperado, `Orden incorrecto en ${tipo}`);
}
console.log('✔ Dentro de cada tipo se respeta el orden de llegada');

// resultado frente al cálculo manual de la bitácora
assert.deepStrictEqual(
    atenciones.map((a) => [a.mascota, a.inicio, a.espera]),
    [
        ['Toby', aMinutos('08:00'), 0],
        ['Luna', aMinutos('08:20'), 10],
        ['Kira', aMinutos('08:40'), 15],
        ['Rocky', aMinutos('09:00'), 0],
        ['Max', aMinutos('09:20'), 75],
        ['Simón', aMinutos('09:40'), 80],
        ['Nala', aMinutos('10:00'), 80],
    ],
    'La simulación no coincide con el cálculo manual'
);
assert.ok(Math.abs(promedioEspera(atenciones, 'Urgencia') - 25 / 3) < 1e-9);
assert.strictEqual(promedioEspera(atenciones, 'General'), 58.75);
console.log('✔ El resultado coincide con el cálculo manual de la bitácora');

console.log('\nTodas las pruebas de recepción pasaron.');