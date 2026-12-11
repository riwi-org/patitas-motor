const catalogo = {
    nombre: 'Patitas',
    servicios: [],
    subcategorias: [
        {
            nombre: 'Consultas',
            servicios: [
                { nombre: 'Consulta general', precio: 60000 },
                { nombre: 'Consulta a domicilio', precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: 'Especializada',
                    servicios: [
                        { nombre: 'Dermatología', precio: 110000 },
                        { nombre: 'Cardiología', precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: 'Cirugías',
            servicios: [],
            subcategorias: [
                {
                    nombre: 'Esterilización',
                    servicios: [
                        { nombre: 'Gata', precio: 280000 },
                        { nombre: 'Perra', precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: 'Limpieza dental',
                    servicios: [
                        { nombre: 'Con anestesia', precio: 150000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: 'Vacunas',
            servicios: [
                { nombre: 'Rabia', precio: 45000 },
                { nombre: 'Triple felina', precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

// Caso base: sin subcategorías, solo cuenta sus servicios.
// Combinación: servicios directos + conteo de cada subcategoría.
function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);
    }
    return total;
}

// Imprime la categoría y su contenido con sangría según el nivel.
// Caso base: sin subcategorías, solo imprime sus servicios.
function listarCatalogo(categoria, nivel = 0) {
    const sangria = ' '.repeat(nivel * 2);
    console.log(`${sangria}${categoria.nombre}`);
    for (const servicio of categoria.servicios) {
        console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')}`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1);
    }
}

// Número de niveles del catálogo. Caso base: sin subcategorías, profundidad 1.
function profundidad(categoria) {
    let maxHijos = 0;
    for (const sub of categoria.subcategorias) {
        maxHijos = Math.max(maxHijos, profundidad(sub));
    }
    return 1 + maxHijos;
}

// Solo se ejecuta si el archivo se corre directamente con node
if (require.main === module) {
    console.log(`Servicios: ${contarServicios(catalogo)}`);
    console.log(`Profundidad: ${profundidad(catalogo)}`);
    console.log('\nCatálogo:');
    listarCatalogo(catalogo);
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };