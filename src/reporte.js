const RegistroClinico = require('./RegistroClinico');
const ListaEnlazada = require('./ListaEnlazada');

// formatea COP
function formatear(valor) {
    return '$' + valor.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

const tabla = [
    ['Lola (gata)', '02/02', 'Vacunación anual', 'Dra. Ríos', 85000],
    ['Lola (gata)', '15/03', 'Control de peso', 'Dr. Gómez', 40000],
    ['Lola (gata)', '20/05', 'Limpieza dental', 'Dra. Ríos', 150000],
    ['Toby (perro)', '10/01', 'Consulta por cojera', 'Dr. Gómez', 60000],
    ['Toby (perro)', '12/01', 'Radiografía de pata', 'Dr. Gómez', 120000],
    ['Toby (perro)', '05/04', 'Vacunación anual', 'Dra. Ríos', 85000],
    ['Mía (gata)', '18/02', 'Esterilización', 'Dra. Ríos', 280000],
    ['Mía (gata)', '25/02', 'Control posquirúrgico', 'Dra. Ríos', 0],
];

// carga la tabla en RegistroClinico, en el orden en que aparece
function cargarDatos() {
    const registro = new RegistroClinico();
    for (const [mascota, fecha, motivo, veterinario, costo] of tabla) {
        registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
    }
    return registro;
}

// devuelve la última vacunación del historial, o null si no hay ninguna.
// buscar devuelve el PRIMER coincidente, así que invertimos la lista primero
// para que la última vacunación quede al frente.
function ultimaVacunacion(historial) {
    const invertida = new ListaEnlazada();
    historial.recorrer((atencion) => invertida.agregarAlInicio(atencion));
    return invertida.buscar((atencion) => atencion.motivo.includes('Vacunación'));
}

// construye el texto del reporte recorriendo cada historial
function generarReporte(registro) {
    const lineas = [];

    for (const mascota of registro.mascotas()) {
        const historial = registro.obtenerHistorial(mascota);
        let total = 0;

        lineas.push(`=== ${mascota} ===`);
        historial.recorrer((atencion) => {
            total += atencion.costo;
            lineas.push(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatear(atencion.costo)}`);
        });

        const vacuna = ultimaVacunacion(historial);
        lineas.push(`Atenciones: ${historial.obtenerTamanio()}`);
        lineas.push(`Costo total: ${formatear(total)}`);
        lineas.push(`Última vacunación: ${vacuna ? `${vacuna.fecha} (${vacuna.veterinario})` : 'sin registro'}`);
        lineas.push('');
    }

    return lineas.join('\n');
}

// Solo se imprime si el archivo se ejecuta directamente con node
if (require.main === module) {
    console.log(generarReporte(cargarDatos()));
}

module.exports = { cargarDatos, generarReporte, formatear };