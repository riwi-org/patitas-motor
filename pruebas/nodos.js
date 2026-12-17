const Nodo = require('../src/estructuras/Nodo');

// formato COP
function formatear(valor) {
    return '$' + valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// crear los tres nodos con las atenciones de Lola
const n1 = new Nodo({ fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
const n2 = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const n3 = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

// enlazar manualmente en orden cronológico
n1.siguiente = n2;
n2.siguiente = n3;

// guardar la referencia al primero
const cabeza = n1;

// imprimir cada atención
console.log('--- Historial de Lola ---');
let actual = cabeza;
while (actual !== null) {
    const a = actual.dato;
    console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${formatear(a.costo)}`);
    actual = actual.siguiente;
}

// calcular el costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`\nCosto total: ${formatear(total)}`);