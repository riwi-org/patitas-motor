const { catalogo, listarCatalogo, contarServicios, profundidad, rutaDeServicio, buscarServicio, precioPaquete } = require('./src/dominio/catalogo');
const { simularManana, generarReporte, generarHistoriales } = require('./src/simulacion');
const Editor = require('./src/dominio/Editor');
const { formatear } = require('./src/reporte');

function seccion(titulo) {
  console.log(`\n${'='.repeat(60)}\n${titulo}\n${'='.repeat(60)}`);
}

// 1. Catálogo de servicios con su jerarquía
seccion('1. CATÁLOGO DE SERVICIOS');
console.log(`Servicios: ${contarServicios(catalogo)} | Niveles: ${profundidad(catalogo)}\n`);
listarCatalogo(catalogo);

// 2. Simulación de la mañana con urgencias
seccion('2. SIMULACIÓN DE LA MAÑANA (sábado 05/12)');
const manana = simularManana({ conError: false });
console.log(generarReporte(manana.atenciones));

// 3. Corrección con deshacer y rehacer
seccion('3. DESHACER Y REHACER SOBRE EL HISTORIAL DE LOLA');
const LOLA = 'Lola (gata)';
const A = { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 };
const B = { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const C = { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

const editor = new Editor();
function estado(paso) {
  const historial = editor.registro.obtenerHistorial(LOLA);
  const motivos = historial ? historial.aArreglo().map((a) => a.motivo).join(', ') : '(sin historial)';
  console.log(`${paso.padEnd(24)} historial: [${motivos}] | deshacer: ${editor.pilaDeshacer.tamanio()} | rehacer: ${editor.pilaRehacer.tamanio()}`);
}

editor.agregar(LOLA, A);
estado('agregar A');
editor.agregar(LOLA, B);
estado('agregar B');
editor.eliminar(LOLA, (a) => a.motivo === 'Vacunación anual');
estado('eliminar A');
editor.deshacer();
estado('deshacer');
editor.deshacer();
estado('deshacer');
editor.rehacer();
estado('rehacer');
editor.agregar(LOLA, C);
estado('agregar C');
editor.rehacer();
estado('rehacer (sin efecto)');

// 4. Historiales finales de la simulación con error corregido
seccion('4. HISTORIALES FINALES (con error corregido con deshacer)');
const conError = simularManana({ conError: true });
console.log('Eventos:');
console.log(conError.eventos.join('\n'));
console.log('');
console.log(generarHistoriales(conError.editor.registro));

// 5. Búsqueda de un servicio con su ruta y precio de paquete
seccion('5. BÚSQUEDA, RUTA Y PRECIO DE PAQUETE');
const servicio = buscarServicio(catalogo, 'Gata');
console.log(`Servicio: Gata | Precio: $${formatear(servicio.precio)}`);
console.log(`Ruta: ${rutaDeServicio(catalogo, 'Gata').join(' › ')}`);
console.log(`Paquete de Cirugías (con 10 % de descuento): $${formatear(precioPaquete(catalogo.subcategorias[1]))}`);
console.log(`Servicio inexistente "Peluquería": ${rutaDeServicio(catalogo, 'Peluquería')}`);