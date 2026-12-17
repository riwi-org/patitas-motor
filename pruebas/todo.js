const assert = require('assert');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const { catalogo, contarServicios, profundidad, rutaDeServicio, buscarServicio } = require('../src/dominio/catalogo');

let fallas = 0;

function prueba(nombre, fn) {
  try {
    fn();
    console.log(`OK     ${nombre}`);
  } catch (e) {
    fallas++;
    console.log(`FALLA  ${nombre}\n       ${e.message}`);
  }
}

const atencion = (motivo) => ({ fecha: '01/01', motivo, veterinario: 'Dra. Ríos', costo: 1000 });

// Nodo
prueba('Nodo: normal, siguiente inicia en null', () => {
  const n = new Nodo('x');
  assert.strictEqual(n.dato, 'x');
  assert.strictEqual(n.siguiente, null);
});
prueba('Nodo: borde, dato nulo se conserva', () => {
  assert.strictEqual(new Nodo(null).dato, null);
});

// ListaEnlazada
prueba('ListaEnlazada: normal, orden y tamanio', () => {
  const l = new ListaEnlazada().agregarAlFinal('A').agregarAlFinal('B').agregarAlInicio('Z');
  assert.deepStrictEqual(l.aArreglo(), ['Z', 'A', 'B']);
  assert.strictEqual(l.obtenerTamanio(), 3);
});
prueba('ListaEnlazada: borde, operaciones en lista vacía', () => {
  const l = new ListaEnlazada();
  assert.strictEqual(l.eliminar(() => true), null);
  assert.strictEqual(l.eliminarEn(0), null);
  assert.strictEqual(l.buscar(() => true), null);
  assert.strictEqual(l.tamanioRecursivo(), 0);
});

// Cola
prueba('Cola: normal, orden FIFO', () => {
  const c = new Cola().encolar(1).encolar(2).encolar(3);
  assert.deepStrictEqual([c.desencolar(), c.desencolar(), c.desencolar()], [1, 2, 3]);
});
prueba('Cola: borde, desencolar vacía devuelve null y deja frente y final en null', () => {
  const c = new Cola();
  assert.strictEqual(c.desencolar(), null);
  assert.strictEqual(c.frente, null);
  assert.strictEqual(c.final, null);
});

// Pila
prueba('Pila: normal, orden LIFO', () => {
  const p = new Pila().apilar('A').apilar('B');
  assert.deepStrictEqual([p.desapilar(), p.desapilar()], ['B', 'A']);
});
prueba('Pila: borde, desapilar vacía devuelve null', () => {
  assert.strictEqual(new Pila().desapilar(), null);
  assert.strictEqual(new Pila().verTope(), null);
});

// RegistroClinico
prueba('RegistroClinico: normal, crea el historial al registrar', () => {
  const r = new RegistroClinico().registrarAtencion('Lola', atencion('Vacuna'));
  assert.strictEqual(r.obtenerHistorial('Lola').obtenerTamanio(), 1);
});
prueba('RegistroClinico: borde, mascota sin historial devuelve null', () => {
  assert.strictEqual(new RegistroClinico().obtenerHistorial('Nadie'), null);
});

// Recepcion
prueba('Recepcion: normal, urgencias antes que generales', () => {
  const r = new Recepcion();
  r.registrarLlegada({ mascota: 'Max', tipo: 'General' });
  r.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
  assert.strictEqual(r.llamarSiguiente().mascota, 'Luna');
  assert.strictEqual(r.llamarSiguiente().mascota, 'Max');
});
prueba('Recepcion: borde, llamar con sala vacía devuelve null', () => {
  assert.strictEqual(new Recepcion().llamarSiguiente(), null);
});

// Editor
prueba('Editor: normal, agregar y deshacer restauran el estado', () => {
  const e = new Editor();
  e.agregar('Lola', atencion('Vacuna'));
  e.deshacer();
  assert.strictEqual(e.registro.obtenerHistorial('Lola'), null);
  e.rehacer();
  assert.strictEqual(e.registro.obtenerHistorial('Lola').obtenerTamanio(), 1);
});
prueba('Editor: borde, deshacer con pilas vacías devuelve false', () => {
  const e = new Editor();
  assert.strictEqual(e.deshacer(), false);
  assert.strictEqual(e.rehacer(), false);
});

// Catálogo
prueba('Catálogo: normal, contarServicios devuelve 9 y profundidad 3', () => {
  assert.strictEqual(contarServicios(catalogo), 9);
  assert.strictEqual(profundidad(catalogo), 3);
});
prueba('Catálogo: borde, categoría vacía', () => {
  const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };
  assert.strictEqual(contarServicios(vacia), 0);
  assert.strictEqual(buscarServicio(vacia, 'Gata'), null);
});

// Búsqueda y rutas
prueba('Búsqueda: normal, ruta completa de Gata', () => {
  assert.deepStrictEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
});
prueba('Búsqueda: borde, servicio inexistente devuelve null', () => {
  assert.strictEqual(rutaDeServicio(catalogo, 'Peluquería'), null);
});

const total = 15;
console.log(fallas === 0 ? `\nTodas las pruebas OK (${total}).` : `\n${fallas} prueba(s) con FALLA de ${total}.`);
process.exitCode = fallas === 0 ? 0 : 1;