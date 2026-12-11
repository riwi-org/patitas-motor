const Recepcion = require('./Recepcion');

const DURACION = 20;              // minutos por atención
const INICIO = aMinutos('08:00');

// "08:20" -> 500
function aMinutos(hora) {
    const [h, m] = hora.split(':').map(Number);
    return h * 60 + m;
}

// 500 -> "08:20"
function aHora(minutos) {
    const h = Math.floor(minutos / 60).toString().padStart(2, '0');
    const m = (minutos % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
}

// Agenda del sábado. Se escribe en el orden de la tabla.
const agenda = [
    { mascota: 'Toby',  tipo: 'General', motivo: 'Control de vacunas',      llegada: aMinutos('08:00') },
    { mascota: 'Max',   tipo: 'General', motivo: 'Revisión de piel',        llegada: aMinutos('08:05') },
    { mascota: 'Luna',  tipo: 'Urgencia',motivo: 'Intoxicación',            llegada: aMinutos('08:10') },
    { mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas',           llegada: aMinutos('08:20') },
    { mascota: 'Kira',  tipo: 'Urgencia',motivo: 'Herida en pata',          llegada: aMinutos('08:25') },
    { mascota: 'Nala',  tipo: 'General', motivo: 'Desparasitación',         llegada: aMinutos('08:40') },
    { mascota: 'Rocky', tipo: 'Urgencia',motivo: 'Dificultad para respirar',llegada: aMinutos('09:00') },
];

// Recorre el tiempo minuto a minuto y devuelve las atenciones en orden de salida
function simular(agenda) {
    const recepcion = new Recepcion();
    const pendientes = [...agenda].sort((a, b) => a.llegada - b.llegada);
    const atenciones = [];

    let i = 0;
    let libreEn = INICIO;   // minuto en que el consultorio queda libre
    let t = INICIO;

    while (i < pendientes.length || recepcion.hayEnEspera() > 0 || libreEn > t) {
        // 1. Registrar las llegadas que ocurren en este minuto
        while (i < pendientes.length && pendientes[i].llegada === t) {
            recepcion.registrarLlegada(pendientes[i]);
            i++;
        }

        // 2. Si el consultorio está libre, llamar al siguiente
        if (t >= libreEn) {
            const turno = recepcion.llamarSiguiente();
            if (turno !== null) {
                atenciones.push({
                    mascota: turno.mascota,
                    tipo: turno.tipo,
                    motivo: turno.motivo,
                    llegada: turno.llegada,
                    inicio: t,
                    fin: t + DURACION,
                    espera: t - turno.llegada,
                });
                libreEn = t + DURACION;
            }
        }
        t++;
    }

    return atenciones;
}

// Promedio de espera para un tipo ('Urgencia' o 'General')
function promedioEspera(atenciones, tipo) {
    const filtradas = atenciones.filter((a) => a.tipo === tipo);
    if (filtradas.length === 0) return 0;
    const suma = filtradas.reduce((acc, a) => acc + a.espera, 0);
    return suma / filtradas.length;
}

// Construye el reporte de la mañana
function generarReporte(atenciones) {
    const lineas = [];
    lineas.push('Llegada | Atención | Espera | Mascota | Tipo');
    lineas.push('-'.repeat(55));
    for (const a of atenciones) {
        lineas.push(
            `${aHora(a.llegada)}   | ${aHora(a.inicio)}    | ${String(a.espera).padStart(3)} min | ${a.mascota.padEnd(6)} | ${a.tipo}`
        );
    }
    lineas.push('');
    lineas.push(`Espera promedio de urgencias: ${promedioEspera(atenciones, 'Urgencia').toFixed(2)} min`);
    lineas.push(`Espera promedio de generales: ${promedioEspera(atenciones, 'General').toFixed(2)} min`);
    return lineas.join('\n');
}

// Solo se ejecuta si el archivo se corre directamente con node
if (require.main === module) {
    console.log(generarReporte(simular(agenda)));
}

module.exports = { simular, promedioEspera, generarReporte, aMinutos, aHora, agenda };