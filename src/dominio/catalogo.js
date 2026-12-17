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
// Devuelve el primer servicio con ese nombre, o null. Se detiene al encontrarlo.
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }
  return null;
}

// Devuelve la ruta completa hasta el servicio, por ejemplo
// ["Patitas", "Cirugías", "Esterilización", "Gata"], o null si no existe.
function rutaDeServicio(categoria, nombre) {
  return buscarRuta(categoria, nombre, []);
}

// Función auxiliar: recibe la ruta acumulada hasta la categoría actual
function buscarRuta(categoria, nombre, prefijo) {
  const ruta = [...prefijo, categoria.nombre];
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [...ruta, servicio.nombre];
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrada = buscarRuta(sub, nombre, ruta);
    if (encontrada !== null) {
      return encontrada;
    }
  }
  return null;
}

// Precio del paquete completo: suma todo y aplica el 10 % de descuento una sola vez.
function precioPaquete(categoria) {
  const total = sumaBruta(categoria);
  return Math.round(total * 0.9);
}

// Función auxiliar: suma recursivamente sin aplicar descuentos
function sumaBruta(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total += sumaBruta(sub);
  }
  return total;
}

// Todos los servicios cuyo precio está entre min y max (ambos incluidos), a cualquier nivel.
function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  recolectarEnRango(categoria, min, max, resultado);
  return resultado;
}

// Función auxiliar: acumula en el arreglo que recibe, sin devolver nada
function recolectarEnRango(categoria, min, max, acumulador) {
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      acumulador.push(servicio);
    }
  }
  for (const sub of categoria.subcategorias) {
    recolectarEnRango(sub, min, max, acumulador);
  }
}
// Solo se ejecuta si el archivo se corre directamente con node
if (require.main === module) {
    console.log(`Servicios: ${contarServicios(catalogo)}`);
    console.log(`Profundidad: ${profundidad(catalogo)}`);
    console.log('\nCatálogo:');
    listarCatalogo(catalogo);
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};