const Recepcion = require('./Recepcion');
const Editor = require('./Editor');

const DURACION = 20;                  // minutos por atención
const INICIO = aMinutos('08:00');
const FECHA = '05/12';                // sábado pasado
const MENSAJE_SIN_ESPERA = 'No hay mascotas en espera.';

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

// "clave" es el nombre con el que se guarda el historial.
// Toby ya tiene historial registrado como "Toby (perro)".
const agenda = [
    { mascota: 'Toby',  clave: 'Toby (perro)', tipo: 'General',  motivo: 'Control de vacunas',        llegada: aMinutos('08:00') },
    { mascota: 'Max',   clave: 'Max',          tipo: 'General',  motivo: 'Revisión de piel',          llegada: aMinutos('08:05') },
    { mascota: 'Luna',  clave: 'Luna',         tipo: 'Urgencia', motivo: 'Intoxicación',              llegada: aMinutos('08:10') },
    { mascota: 'Simón', clave: 'Simón',        tipo: 'General',  motivo: 'Corte de uñas',             llegada: aMinutos('08:20') },
    { mascota: 'Kira',  clave: 'Kira',         tipo: 'Urgencia', motivo: 'Herida en pata',            llegada: aMinutos('08:25') },
    { mascota: 'Nala',  clave: 'Nala',         tipo: 'General',  motivo: 'Desparasitación',           llegada: aMinutos('08:40') },
    { mascota: 'Rocky', clave: 'Rocky',        tipo: 'Urgencia', motivo: 'Dificultad para respirar',  llegada: aMinutos('09:00') },
];

// Llama al siguiente sin fallar si no hay nadie en espera: devuelve { turno, mensaje }
function llamarConSeguridad(recepcion) {
    if (recepcion.hayEnEspera() === 0) {
        return { turno: null, mensaje: MENSAJE_SIN_ESPERA };
    }
    return { turno: recepcion.llamarSiguiente(), mensaje: null };
}

// Registra una atención terminada en el historial. Si hay un error simulado
// para esta mascota, la registra primero en la mascota equivocada, la detecta,
// la deshace y luego la registra en la correcta.
function registrarAtencion(editor, turno, minuto, errorEn, eventos) {
    const atencion = { fecha: FECHA, motivo: turno.motivo, veterinario: 'Por confirmar', costo: null };
    const clave = turno.clave || turno.mascota;

    if (errorEn && errorEn.en === turno.mascota) {
        const equivocada = errorEn.confundidaCon;
        editor.agregar(equivocada, atencion);
        eventos.push(`${aHora(minuto)} Error: la atención de ${turno.mascota} se registró en ${equivocada}.`);
        editor.deshacer();
        eventos.push(`${aHora(minuto)} Detectado al revisar la hoja. Se deshace la acción.`);
    }

    editor.agregar(clave, atencion);
}

// Recorre la mañana minuto a minuto. Si se pasa un editor, cada atención
// terminada se registra en el historial de su mascota.
function correrManana({ agenda: lista, editor = null, errorEn = null }) {
    const recepcion = new Recepcion();
    const pendientes = [...lista].sort((a, b) => a.llegada - b.llegada);
    const atenciones = [];
    const eventos = [];

    let i = 0;
    let enCurso = null;        // { turno, inicio, fin }
    let libreEn = INICIO;      // minuto en que el consultorio queda libre
    let t = INICIO;

    while (i < pendientes.length || recepcion.hayEnEspera() > 0 || enCurso !== null) {
        // 1. Llegadas de este minuto
        while (i < pendientes.length && pendientes[i].llegada === t) {
            recepcion.registrarLlegada(pendientes[i]);
            i++;
        }

        // 2. Termina la atención en curso: se registra en el historial
        if (enCurso !== null && enCurso.fin === t) {
            if (editor) {
                registrarAtencion(editor, enCurso.turno, t, errorEn, eventos);
            }
            enCurso = null;
        }

        // 3. Consultorio libre y alguien esperando: llamar al siguiente
        if (enCurso === null && recepcion.hayEnEspera() > 0) {
            const turno = recepcion.llamarSiguiente();
            enCurso = { turno, inicio: t, fin: t + DURACION };
            libreEn = enCurso.fin;
            atenciones.push({
                mascota: turno.mascota,
                tipo: turno.tipo,
                motivo: turno.motivo,
                llegada: turno.llegada,
                inicio: t,
                fin: enCurso.fin,
                espera: t - turno.llegada,
            });
        }
        t++;
    }

    return { atenciones, eventos, recepcion, editor, libreEn };
}

// Simula la mañana completa: atenciones, historiales, error simulado y
// un intento de llamar con la sala vacía al final.
function simularManana({ conError = true } = {}) {
    const editor = new Editor();
    const errorEn = conError ? { en: 'Toby', confundidaCon: 'Max' } : null;
    const resultado = correrManana({ agenda, editor, errorEn });

    const intento = llamarConSeguridad(resultado.recepcion);
    resultado.eventos.push(`${aHora(resultado.libreEn)} Intento de llamar al siguiente: ${intento.mensaje}`);

    return resultado;
}

// Atenciones de una agenda, sin historiales (la forma que usan las pruebas del MiniReto 6)
function simular(lista) {
    return correrManana({ agenda: lista }).atenciones;
}

// Promedio de espera para un tipo ('Urgencia' o 'General')
function promedioEspera(atenciones, tipo) {
    const filtradas = atenciones.filter((a) => a.tipo === tipo);
    if (filtradas.length === 0) return 0;
    const suma = filtradas.reduce((acc, a) => acc + a.espera, 0);
    return suma / filtradas.length;
}

// Reporte de atención: orden, horas y esperas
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

// Historial actualizado de cada mascota atendida, en orden alfabético
function generarHistoriales(registro) {
    const lineas = [];
    const nombres = registro.mascotas().sort((a, b) => a.localeCompare('es'));
    for (const mascota of nombres) {
        lineas.push(`=== ${mascota} ===`);
        registro.obtenerHistorial(mascota).recorrer((a) => {
            const costo = a.costo === null ? 'pendiente' : a.costo;
            lineas.push(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${costo}`);
        });
        lineas.push('');
    }
    return lineas.join('\n');
}

// Solo se ejecuta si el archivo se corre directamente con node
if (require.main === module) {
    const resultado = simularManana({ conError: true });
    console.log('REPORTE DE ATENCIÓN\n');
    console.log(generarReporte(resultado.atenciones));
    console.log('\nEVENTOS\n');
    console.log(resultado.eventos.join('\n'));
    console.log('\nHISTORIALES ACTUALIZADOS\n');
    console.log(generarHistoriales(resultado.editor.registro));
}

module.exports = {
    simular,
    simularManana,
    correrManana,
    llamarConSeguridad,
    promedioEspera,
    generarReporte,
    generarHistoriales,
    aMinutos,
    aHora,
    agenda,
    MENSAJE_SIN_ESPERA,
};