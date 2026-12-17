# Patitas Motor

Motor de gestión de historiales, turnos y catálogo de servicios para la clínica veterinaria Patitas.

**Versión:** v1.0

## Qué hace

- Guarda el historial clínico de cada mascota y permite agregar, corregir y deshacer atenciones.
- Atiende la sala de espera con la política de urgencias primero y orden de llegada dentro de cada tipo.
- Calcula esperas, costos y reportes de la mañana.
- Organiza el catálogo de servicios por categorías y subcategorías, con búsqueda, rutas y precios de paquete.

## Estructuras implementadas y su uso en Patitas

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| `Nodo` | Secuencial (base) | Celda de las listas, colas y pilas |
| `ListaEnlazada` | Secuencial | Historial clínico de cada mascota |
| `Cola` | FIFO | Turnos de la sala de espera |
| `Pila` | LIFO | Pilas de deshacer y rehacer del editor |
| `RegistroClinico` | Acceso por clave (`Map`) | Un historial por mascota |
| `Recepcion` | FIFO con prioridad (dos colas) | Urgencias antes que consultas generales |
| `Editor` | Acciones reversibles (dos pilas) | Agregar, eliminar, deshacer y rehacer atenciones |
| Catálogo (`catalogo.js`) | Árbol recursivo | Servicios, precios, rutas y paquetes |

## Requisitos

- Node.js 18 o superior
- Git

No tiene dependencias externas: no hace falta `npm install`.

## Cómo ejecutar

Clonar el repositorio:

```bash
git clone https://github.com/TU-USUARIO/patitas-motor.git
cd patitas-motor
```

Demostración completa (catálogo, simulación, deshacer y rehacer, historiales y búsqueda):

```bash
node demo.js
```

Pruebas finales (OK o FALLA):

```bash
node pruebas/todo.js
```

Pruebas individuales por estructura:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/correcciones.js
node pruebas/cola.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/recepcion.js
node pruebas/integracion.js
node pruebas/catalogo.js
node pruebas/busqueda.js
node pruebas/recursion.js
```

Pruebas de rendimiento (tardan más de un minuto y no forman parte de `todo.js`):

```bash
node pruebas/comparacion_cola.js   # Cola enlazada frente a arreglo con shift
node pruebas/desbordamiento.js     # Límite de la recursión sobre listas grandes
```

Reportes de los historiales de la versión 0.1 (Lola, Toby y Mía):

```bash
node src/reporte.js
```

## Estructura del proyecto

```
patitas-motor/
├── demo.js                     # Demostración de la versión 1.0
├── src/
│   ├── estructuras/            # Estructuras genéricas, sin lógica de la clínica
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/                # Lógica de la clínica
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── simulacion.js           # Simulación de la mañana y reporte de atención
│   └── reporte.js              # Reporte de historiales (v0.1)
├── pruebas/
│   ├── todo.js                 # Pruebas finales de todas las estructuras
│   └── ...                     # Pruebas por estructura y comparaciones
├── bitacora.md                 # Diseño, trazas, mediciones y decisiones
└── README.md
```

## Complejidad de las operaciones

Sea `n` la cantidad de elementos de la estructura. En el catálogo, `N` es la cantidad de servicios y categorías, y `C` la cantidad de categorías.

| Estructura | Operación | Tiempo | Memoria extra | Notas |
|---|---|---|---|---|
| `Nodo` | crear | O(1) | O(1) | |
| `ListaEnlazada` | `agregarAlFinal` | O(1) | O(1) | Usa la referencia `cola` |
| `ListaEnlazada` | `agregarAlInicio` | O(1) | O(1) | Usa la referencia `cabeza` |
| `ListaEnlazada` | `obtenerTamanio`, `estaVacia` | O(1) | O(1) | Contador y comparación con `null` |
| `ListaEnlazada` | `buscar`, `eliminar`, `insertarDespuesDe` | O(n) | O(1) | Recorren hasta encontrar el dato |
| `ListaEnlazada` | `eliminarEn`, `insertarEn` | O(n) | O(1) | Recorren hasta la posición |
| `ListaEnlazada` | `recorrer`, `aArreglo` | O(n) | O(1) o O(n) | `aArreglo` guarda n datos |
| `ListaEnlazada` | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` | O(n) | O(n) | Un marco de pila por nodo |
| `ListaEnlazada` | `imprimirAlReves` | O(n) | O(n) | Pila de llamadas; puede desbordarse con listas muy grandes |
| `Cola` | `encolar`, `desencolar` | O(1) | O(1) | Usa `frente` y `final` |
| `Cola` | `verFrente`, `estaVacia`, `tamanio` | O(1) | O(1) | |
| `Pila` | `apilar`, `desapilar`, `verTope` | O(1) | O(1) | Usa la referencia `cima` |
| `Pila` | `estaVacia`, `tamanio`, `vaciar` | O(1) | O(1) | |
| `RegistroClinico` | `registrarAtencion` | O(1) amortizado | O(1) | Acceso al `Map` y `agregarAlFinal` |
| `RegistroClinico` | `obtenerHistorial`, `eliminarHistorial` | O(1) promedio | O(1) | Acceso por clave en el `Map` |
| `Recepcion` | `registrarLlegada`, `llamarSiguiente` | O(1) | O(1) | Dos colas, siempre atiende urgencias primero |
| `Editor` | `agregar` | O(1) | O(1) | Registra la acción en la pila de deshacer |
| `Editor` | `eliminar`, `deshacer`, `rehacer` | O(n) | O(1) | Ubican o reinsertan una posición en la lista |
| Catálogo | `contarServicios`, `listarCatalogo`, `buscarServicio`, `rutaDeServicio`, `precioPaquete`, `serviciosEnRango` | O(N) | O(C) | Recorren todo el árbol; la memoria es la profundidad |
| Catálogo | `profundidad` | O(N) | O(C) | |

## Decisiones de diseño

- **Lista enlazada para historiales:** las atenciones se agregan al final y se corrigen en cualquier punto. Un arreglo habría requerido mover elementos en cada inserción al inicio.
- **Cola enlazada para turnos:** `desencolar` es O(1). Con `shift()` de un arreglo, cada salida movería todos los elementos restantes.
- **Pila con nodos para el editor:** las operaciones son O(1) en el peor caso, sin los redimensionamientos ocasionales de un arreglo.
- **Recursión en el catálogo:** la jerarquía tiene profundidad de pocos niveles, así que la pila de llamadas no es un riesgo.
- **Versión iterativa como oficial en las operaciones de la lista:** salvo `imprimirAlReves`, que usa recursión porque el orden inverso se expresa de forma natural. Las listas del motor tienen decenas de atenciones, lejos del límite de la pila.
- **Pruebas con `assert`:** sin dependencias externas, para que el proyecto se pueda ejecutar con solo Node.js.

Más detalle en [bitacora.md](bitacora.md).