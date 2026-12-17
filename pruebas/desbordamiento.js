const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

// Construye una lista de n nodos con datos simples
function construir(n) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) {
    lista.agregarAlFinal({ fecha: '01/01', motivo: `Atención ${i}`, veterinario: 'Dra. Ríos', costo: 1000 });
  }
  return lista;
}

// Devuelve true si tamanioRecursivo funciona con n nodos, false si desborda la pila
function funciona(n) {
  try {
    construir(n).tamanioRecursivo();
    return true;
  } catch (e) {
    if (e instanceof RangeError) return false;
    throw e;
  }
}

// Caso del reto: 100.000 nodos
const N = 100000;
const grande = construir(N);
console.log(`Iterativo: obtenerTamanio() = ${grande.obtenerTamanio()}`);
try {
  console.log(`Recursivo: tamanioRecursivo() = ${grande.tamanioRecursivo()}`);
} catch (e) {
  console.log(`Recursivo con ${N.toLocaleString('es-CO')} nodos: ${e.name}: ${e.message}`);
}

// Búsqueda del límite aproximado: duplicar hasta fallar
let ultimoOk = 1000;
let n = 1000;
while (funciona(n)) {
  ultimoOk = n;
  n *= 2;
}
console.log(`\nLímite aproximado: funciona con ${ultimoOk.toLocaleString('es-CO')} nodos, falla con ${n.toLocaleString('es-CO')}.`);