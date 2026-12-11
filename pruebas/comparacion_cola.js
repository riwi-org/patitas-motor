const Cola = require('../src/Cola');

const N = 100000;

// Se crean los turnos antes de medir, para no contar su creación
const turnos = Array.from({ length: N }, (_, i) => ({
    mascota: `Mascota ${i}`,
    tutor: `Tutor ${i}`,
    horaLlegada: '08:00',
    motivo: 'Consulta',
}));

console.log(`Medición con ${N.toLocaleString('es-CO')} turnos\n`);

// --- Cola enlazada ---
const cola = new Cola();
console.time('Cola enlazada: encolar');
for (const t of turnos) cola.encolar(t);
console.timeEnd('Cola enlazada: encolar');

console.time('Cola enlazada: desencolar');
for (let i = 0; i < N; i++) cola.desencolar();
console.timeEnd('Cola enlazada: desencolar');

// --- Arreglo con push y shift ---
const arreglo = [];
console.time('Arreglo: push');
for (const t of turnos) arreglo.push(t);
console.timeEnd('Arreglo: push');

console.time('Arreglo: shift');
for (let i = 0; i < N; i++) arreglo.shift();
console.timeEnd('Arreglo: shift');