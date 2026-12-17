# Bitácora: MiniReto 1 (La consulta cero)

## Diagrama de nodos

Estado con los tres nodos enlazados:

    cabeza
      │
      ▼
    ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
    │ dato: 02/02 ...  │ ──► │ dato: 15/03 ...  │ ──► │ dato: 20/05 ...  │ ──► null
    │ siguiente ───────┘     │ siguiente ───────┘     │ siguiente ───────┘
    └──────────────────┘     └──────────────────┘     └──────────────────┘
          n1                        n2                       n3

## Experimento: enlace perdido

Se ejecutó `n1.siguiente = null;` antes de los recorridos.

    cabeza
      │
      ▼
    ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
    │ dato: 02/02 ...  │  ✗  │ dato: 15/03 ...  │ ──► │ dato: 20/05 ...  │ ──► null
    │ siguiente: null  │     │ siguiente ───────┘     │ siguiente ───────┘
    └──────────────────┘     └──────────────────┘     └──────────────────┘
          n1                        n2                       n3
                              (inalcanzables)

**Qué ocurre:**

- El recorrido de impresión muestra solo la atención del 02/02. El ciclo comienza en `cabeza` (n1), revisa su `siguiente`, encuentra `null` y termina.
- El costo total sería $85.000 en lugar de $275.000.
- n2 y n3 siguen en memoria, con sus enlaces intactos, pero ya no hay ninguna referencia que llegue a ellos. Sin una referencia que los alcance, el programa no puede recorrerlos.

**Por qué:** la lista se define únicamente por las referencias que la conectan. Si se rompe un enlace, todo lo que queda detrás deja de ser accesible, aunque los objetos existan. Esto es exactamente lo que describió la directora médica al decir que "si alguien saca una hoja, ya no sabemos qué pasó después".

---

## MiniReto 2: Cambios de referencias antes de programar

Convención: `C` = cabeza, `T` = cola. `null` marca el fin de la lista.

### Caso A: agregar al final una lista vacía

    Antes:   C = null,  T = null

    Después: C ──► [A] ──► null
             T ──────┘

    Cambios: C y T apuntan al mismo nodo nuevo. No hay siguiente que actualizar.

### Caso B: agregar al final una lista con un nodo

    Antes:   C ──► [A] ──► null
             T ──────┘

    Después: C ──► [A] ──► [B] ──► null
                          T ──────┘

    Cambios:
    1. A.siguiente = B (el nodo anterior de la cola apunta al nuevo)
    2. T = B

### Caso C: agregar al final una lista con varios nodos

    Antes:   C ──► [A] ──► [B] ──► [C] ──► null
                                  T ──────┘

    Después: C ──► [A] ──► [B] ──► [C] ──► [D] ──► null
                                           T ──────┘

    Cambios:
    1. C.siguiente = D
    2. T = D

### Caso D: agregar al inicio una lista vacía

    Antes:   C = null,  T = null

    Después: C ──► [A] ──► null
             T ──────┘

    Cambios: C y T apuntan al mismo nodo nuevo.

### Caso E: agregar al inicio una lista con un nodo

    Antes:   C ──► [A] ──► null
             T ──────┘

    Después: C ──► [Z] ──► [A] ──► null
                          T ──────┘

    Cambios:
    1. Z.siguiente = C (el nuevo nodo apunta a la antigua cabeza)
    2. C = Z
    3. T no cambia, porque la cola sigue siendo A

### Caso F: agregar al inicio una lista con varios nodos

    Antes:   C ──► [A] ──► [B] ──► [C] ──► null
                                  T ──────┘

    Después: C ──► [Z] ──► [A] ──► [B] ──► [C] ──► null
                                           T ──────┘

    Cambios:
    1. Z.siguiente = C (la antigua cabeza)
    2. C = Z
    3. T no cambia

## Complejidad por método

| Método              | Complejidad | Motivo                                                        |
|---------------------|-------------|---------------------------------------------------------------|
| `agregarAlFinal`    | O(1)        | Usa la referencia `cola`; no recorre la lista                 |
| `agregarAlInicio`   | O(1)        | Usa la referencia `cabeza`; no recorre la lista               |
| `recorrer`          | O(n)        | Visita cada uno de los n nodos una vez                        |
| `aArreglo`          | O(n)        | Depende de `recorrer`                                         |
| `estaVacia`         | O(1)        | Compara `cabeza` con `null`                                   |
| `obtenerTamanio`    | O(1)        | Devuelve el contador `tamanio`                                |

---

## MiniReto 3: Complejidad de las operaciones de corrección

| Método              | Mejor caso | Peor caso | Motivo                                                              |
|---------------------|------------|-----------|---------------------------------------------------------------------|
| `buscar`            | O(1)       | O(n)      | Depende de qué tan lejos esté el dato respecto a la cabeza          |
| `insertarDespuesDe` | O(1)       | O(n)      | Buscar el nodo es O(n); la inserción en sí es O(1)                  |
| `eliminar`          | O(1)       | O(n)      | Mejor caso: es la cabeza. Peor caso: la cola o no existe           |

**Por qué eliminar la cola requiere recorrer la lista:**

Cada nodo solo tiene una referencia hacia adelante (`siguiente`), no hacia atrás. Para eliminar la cola hay que:

1. Cambiar `siguiente` del penúltimo nodo a `null`.
2. Actualizar `cola` para que apunte al penúltimo nodo.

Pero desde `cola` no hay forma de llegar al penúltimo nodo, porque nada apunta hacia atrás. La única manera de encontrarlo es partir de `cabeza` y avanzar hasta que el `siguiente` sea la cola. Eso es O(n).

Una lista doblemente enlazada (cada nodo con `anterior` y `siguiente`) resolvería esto en O(1), a costa de más memoria y más referencias que mantener.

---

## MiniReto 4: Lista enlazada vs. arreglo

Sea n la cantidad de atenciones y k la posición consultada (de 1 a n).

| Operación                  | Lista enlazada | Arreglo        | Motivo                                                                                     |
|----------------------------|----------------|----------------|--------------------------------------------------------------------------------------------|
| Agregar al final           | O(1)           | O(1) amortizado| La lista usa la referencia `cola`; el arreglo usa `push`, que puede redimensionar de vez en cuando |
| Agregar al inicio          | O(1)           | O(n)           | En el arreglo hay que desplazar todos los elementos una posición                           |
| Acceder a la atención k    | O(k) → O(n)    | O(1)           | En la lista hay que avanzar k nodos desde `cabeza`; en el arreglo se calcula la posición directamente |
| Buscar                     | O(n)           | O(n)           | Ambas estructuras pueden tener que revisar todos los elementos si el dato no está o está al final |
| Eliminar la primera        | O(1)           | O(n)           | En la lista basta con mover `cabeza`; en el arreglo hay que desplazar los demás elementos |

**Conclusión:** la lista enlazada conviene cuando las operaciones frecuentes ocurren en los extremos (agregar al inicio, agregar al final, eliminar la primera), como sucede con el historial que se digitaliza desde papel. El arreglo conviene cuando se necesita acceder a una posición por índice, como "la atención número 5".

---

## MiniReto 5: Estado de la cola

### Paso 1: encolar Lola, Toby y Mía

    F ──► [Lola] ──► [Toby] ──► [Mía] ──► null
                                 U ──────┘

    Cambios: Lola entra en una cola vacía (F y U apuntan a ella).
    Toby y Mía se enlazan al final: U.siguiente = nuevo, luego U = nuevo.

### Paso 2: desencolar una vez (sale Lola)

    F ──► [Toby] ──► [Mía] ──► null
                       U ──────┘
    (Lola queda desconectada y se descarta)

    Cambios:
    1. Se guarda el dato de F (Lola) para devolverlo.
    2. F = F.siguiente (ahora apunta a Toby).
    3. U no cambia, porque la cola sigue terminando en Mía.

---

## MiniReto 6: Traza manual de la mañana del sábado

Convención: U = cola de urgencias, G = cola de generales, L = llegada.

| Min | Hora  | Evento                                | Urgencias (U)      | Generales (G)           | Consultorio              |
|-----|-------|---------------------------------------|--------------------|-------------------------|--------------------------|
| 0   | 8:00  | Llega Toby (G). Consultorio libre     | –                  | Toby                    | Atiende Toby (8:00–8:20) |
| 5   | 8:05  | Llega Max (G)                         | –                  | Max                     | Toby                     |
| 10  | 8:10  | Llega Luna (U)                        | Luna               | Max                     | Toby                     |
| 20  | 8:20  | Llega Simón (G). Termina Toby         | Luna               | Max, Simón              | Atiende Luna (8:20–8:40) |
| 25  | 8:25  | Llega Kira (U)                        | Kira               | Max, Simón              | Luna                     |
| 40  | 8:40  | Llega Nala (G). Termina Luna          | Kira               | Max, Simón, Nala        | Atiende Kira (8:40–9:00) |
| 60  | 9:00  | Llega Rocky (U). Termina Kira         | Rocky              | Max, Simón, Nala        | Atiende Rocky (9:00–9:20)|
| 80  | 9:20  | Termina Rocky. No hay urgencias       | –                  | Max, Simón, Nala        | Atiende Max (9:20–9:40)  |
| 100 | 9:40  | Termina Max                           | –                  | Simón, Nala             | Atiende Simón (9:40–10:00)|
| 120 | 10:00 | Termina Simón                         | –                  | Nala                    | Atiende Nala (10:00–10:20)|

### Resultado manual

| Mascota | Tipo    | Llegada | Atención | Espera (min) |
|---------|---------|---------|----------|--------------|
| Toby    | General | 8:00    | 8:00     | 0            |
| Luna    | Urgencia| 8:10    | 8:20     | 10           |
| Kira    | Urgencia| 8:25    | 8:40     | 15           |
| Rocky   | Urgencia| 9:00    | 9:00     | 0            |
| Max     | General | 8:05    | 9:20     | 75           |
| Simón   | General | 8:20    | 9:40     | 80           |
| Nala    | General | 8:40    | 10:00    | 80           |

**Promedios:**
- Urgencias: (10 + 15 + 0) / 3 = **8,33 min**
- Generales: (0 + 75 + 80 + 80) / 4 = **58,75 min**

**Verificación de reglas:**
- Ninguna mascota se atiende antes de su llegada.
- Max, Simón y Nala (generales) no se atienden mientras haya urgencias esperando: Kira entra a las 8:40 antes que Max, y Rocky a las 9:00 antes que cualquier general.
- Dentro de cada tipo se respeta el orden de llegada: Luna → Kira → Rocky; Toby → Max → Simón → Nala.

---

## MiniReto 7: Pila y editor con deshacer y rehacer

### Decisión: pila con nodos o con arreglo

Elegí **nodos** (reutilizando `Nodo`) por tres razones:

1. `push` de un arreglo es O(1) *amortizado*: de vez en cuando el motor reserva más memoria y copia todo. Con nodos, cada operación es O(1) en el peor caso.
2. Mantiene la coherencia con las estructuras del motor, todas basadas en nodos.
3. El tope es siempre la cabeza de la cadena, así que `apilar` y `desapilar` solo mueven una referencia.

El costo es una referencia extra por elemento, algo irrelevante para este volumen de datos.

### Traza de las dos pilas

Convención: D = pila de deshacer, R = pila de rehacer. El tope aparece primero.
`agr X` = acción de agregar X. `elim X` = acción de eliminar X.

| Paso | Acción         | Historial de Lola        | D (deshacer)              | R (rehacer)        |
|------|----------------|--------------------------|---------------------------|--------------------|
| 0    | Estado inicial | []                       | []                        | []                 |
| 1    | agregar A      | [A]                      | [agr A]                   | []                 |
| 2    | agregar B      | [A, B]                   | [agr B, agr A]            | []                 |
| 3    | eliminar A     | [B]                      | [elim A, agr B, agr A]    | []                 |
| 4    | deshacer       | [A, B]                   | [agr B, agr A]            | [elim A]           |
| 5    | deshacer       | [A]                      | [agr A]                   | [agr B, elim A]    |
| 6    | rehacer        | [A, B]                   | [agr B, agr A]            | [elim A]           |
| 7    | agregar C      | [A, B, C]                | [agr C, agr B, agr A]     | []                 |
| 8    | rehacer        | [A, B, C] (sin efecto)   | [agr C, agr B, agr A]     | []                 |

**Lectura de los pasos clave:**
- Paso 4: se revierte `elim A` reinsertando A en la posición 0, y esa acción pasa a R.
- Paso 5: se revierte `agr B` eliminando el último elemento. `agr B` queda encima de `elim A` en R.
- Paso 7: `agregar C` es una acción nueva, así que R se vacía. `elim A` ya no se puede rehacer.
- Paso 8: R está vacía, así que `rehacer` no hace nada.

### Complejidad

| Operación                | Complejidad | Motivo                                              |
|--------------------------|-------------|-----------------------------------------------------|
| Pila: apilar, desapilar, verTope, estaVacia, tamanio, vaciar | O(1) | Solo se mueve la referencia `cima` o se consulta un contador |
| Editor.agregar           | O(1)        | Registrar al final (O(1)) y apilar la acción        |
| Editor.eliminar          | O(n)        | Buscar la posición con `condicion` recorre la lista |
| Editor.deshacer (de un agregar) | O(n)  | Eliminar en la posición indicada requiere recorrer hasta ella |
| Editor.deshacer (de un eliminar) | O(n) | Reinsertar en una posición recorre la lista         |
| Editor.rehacer          | Igual que la acción original | Reaplica la misma operación              |

---

## MiniReto 8: Patitas v0.2

### Traza del error simulado

El error ocurre al terminar la atención de Toby (08:20).

| Paso | Acción                                  | Historial de Max | Historial de Toby (perro) | Pila deshacer (tope primero)     | Pila rehacer |
|------|-----------------------------------------|------------------|---------------------------|----------------------------------|--------------|
| 1    | Registrar "Control de vacunas" en Max   | [Control de vacunas] | []                    | [agr Max]                        | []           |
| 2    | Detectar el error y deshacer            | []               | []                        | []                               | [agr Max]    |
| 3    | Registrar "Control de vacunas" en Toby  | []               | [Control de vacunas]      | [agr Toby]                       | []           |

Nota: en el paso 2, deshacer revierte una creación de historial. Por eso el historial de Max desaparece por completo y no queda una lista vacía.

### Tabla de estructuras del motor

| Estructura          | Principio            | Uso en Patitas                                         | Operaciones principales y complejidad |
|---------------------|----------------------|--------------------------------------------------------|----------------------------------------|
| Nodo                | Secuencial (base)    | Celda de listas, colas y pilas                         | Crear: O(1) |
| ListaEnlazada       | Secuencial           | Historial clínico de cada mascota                      | agregarAlFinal, agregarAlInicio: O(1). buscar, insertarDespuesDe, eliminar, eliminarEn, insertarEn, recorrer: O(n) |
| Cola                | FIFO                 | Turnos de urgencias y de consultas generales           | encolar, desencolar, verFrente, estaVacia, tamanio: O(1) |
| Pila                | LIFO                 | Pilas de deshacer y rehacer del editor                 | apilar, desapilar, verTope, estaVacia, tamanio, vaciar: O(1) |
| RegistroClinico     | Acceso por clave (Map) | Un historial por mascota                             | registrarAtencion: O(1) amortizado. obtenerHistorial, eliminarHistorial: O(1) promedio |
| Recepcion           | FIFO con prioridad (dos colas) | Ordena la atención: urgencias primero        | registrarLlegada, llamarSiguiente: O(1) |
| Editor              | Acciones reversibles (dos pilas LIFO) | Agregar, eliminar, deshacer, rehacer | agregar: O(1). eliminar, deshacer y rehacer: O(n), porque ubican o reinsertan una posición en la lista |

### Verificación frente al cálculo manual

Las esperas y horas de atención coinciden con la traza manual del MiniReto 6: urgencias 8,33 min y generales 58,75 min.

---

## MiniReto 9: Diseño de las funciones recursivas

Cada función recibe una categoría `{ nombre, servicios, subcategorias }`.

### contarServicios(categoria)

- **Caso base:** la categoría no tiene subcategorías. Devuelve solo la cantidad de sus servicios.
- **Reducción:** cada subcategoría es una categoría más pequeña, así que la llamada recursiva recibe una de ellas.
- **Combinación:** `servicios.length` más la suma de `contarServicios(sub)` para cada subcategoría.

### listarCatalogo(categoria, nivel)

- **Caso base:** la categoría no tiene subcategorías. Imprime sus servicios con sangría y termina.
- **Reducción:** cada subcategoría se lista con `nivel + 1`.
- **Combinación:** imprimir el nombre de la categoría con sangría `nivel`, luego sus servicios con sangría `nivel + 1`, luego cada subcategoría en orden. No devuelve valor; el efecto es la impresión.

### profundidad(categoria)

- **Caso base:** la categoría no tiene subcategorías. Profundidad 1.
- **Reducción:** calcular la profundidad de cada subcategoría.
- **Combinación:** 1 más el máximo de las profundidades de las subcategorías. Si no hay subcategorías, el máximo se toma como 0, así el caso base queda incluido.

## Traza de la pila de llamadas: contarServicios(Cirugías)

Categoría "Cirugías": 0 servicios directos y dos subcategorías (Esterilización con 2, Limpieza dental con 1).

    contarServicios(Cirugías)                       pila: [Cirugías]
    ├─ contarServicios(Esterilización)              pila: [Cirugías, Esterilización]
    │    servicios = 2; sin subcategorías
    │    retorna 2                                   pila: [Cirugías]
    ├─ contarServicios(Limpieza dental)             pila: [Cirugías, Limpieza dental]
    │    servicios = 1; sin subcategorías
    │    retorna 1                                   pila: [Cirugías]
    └─ combina: 0 + 2 + 1 = 3
    retorna 3                                        pila: []

Profundidad máxima de la pila: 2 marcos (Cirugías más una subcategoría).

## MiniReto 10: Diseño de búsquedas y cálculos

### buscarServicio(categoria, nombre)

- **Caso base:** la categoría no tiene subcategorías y ninguno de sus servicios tiene ese nombre. Devuelve `null`.
- **Reducción:** cada subcategoría es una categoría más pequeña.
- **Combinación:** revisar los servicios directos. Si alguno coincide, devolverlo sin seguir. Si no, probar cada subcategoría y devolver la primera coincidencia que no sea `null`.
- **Retorno temprano:** en cuanto una llamada encuentra el servicio, retorna y las ramas restantes no se visitan.

### rutaDeServicio(categoria, nombre)

- **Caso base:** igual que buscar, pero devuelve `null` en lugar de un servicio.
- **Reducción:** cada subcategoría, pasando como parámetro la ruta acumulada hasta el nodo actual.
- **Combinación:** si el servicio está entre los directos, la ruta es `[...prefijo, nombreCategoria, nombreServicio]`. Si una rama devuelve una ruta, se propaga sin cambios.
- **Papel de la ruta:** se construye de arriba hacia abajo. Cada llamada agrega su propio nombre antes de descender.

### precioPaquete(categoria)

- **Caso base:** sin subcategorías, la suma es la de sus servicios directos.
- **Reducción:** sumar el precio bruto de cada subcategoría.
- **Combinación:** `suma bruta de servicios directos + suma bruta de subcategorías`. El descuento se aplica una sola vez, en la función principal, sobre el total.
- **Separación:** `sumaBruta` es la función recursiva auxiliar y `precioPaquete` aplica el 10 % sobre el resultado.

### serviciosEnRango(categoria, min, max)

- **Caso base:** sin subcategorías, devuelve los servicios directos que cumplen el rango.
- **Reducción:** cada subcategoría.
- **Combinación:** se acumulan los resultados en un arreglo que se pasa por parámetro, así no hay que combinar arreglos en cada nivel.

### Traza de precioPaquete(Cirugías)

    precioPaquete(Cirugías)
      sumaBruta(Cirugías)
        directos = 0
        sumaBruta(Esterilización) = 280000 + 350000 = 630000
        sumaBruta(Limpieza dental) = 150000
        total bruto = 780000
      descuento = 780000 × 0.10 = 78000
    resultado = 780000 − 78000 = 702000

## Error común: aplicar el descuento en cada llamada

Implementación incorrecta:

    precioPaquete(cat) = (servicios directos + Σ precioPaquete(sub)) × 0.9

Con Cirugías:

    Esterilización: (280000 + 350000) × 0.9 = 567000
    Limpieza dental: 150000 × 0.9 = 135000
    Cirugías: (0 + 567000 + 135000) × 0.9 = 631800

Resultado incorrecto: 631.800. Resultado correcto: 702.000.

El error es que el 10 % se aplicó dos veces a Esterilización y Limpieza dental: primero en su propia llamada y otra vez en la de Cirugías. Cada descuento parcial se reduce de nuevo al subir por la recursión. Con tres niveles, el descuento se aplica tantas veces como niveles tenga la rama. La solución es separar la suma recursiva del descuento, como hace el diseño de arriba.

## Resultados

| Función                                | Entrada                  | Resultado esperado                          |
|----------------------------------------|--------------------------|---------------------------------------------|
| rutaDeServicio                         | "Gata"                   | ["Patitas", "Cirugías", "Esterilización", "Gata"] |
| rutaDeServicio                         | "Peluquería"             | null                                        |
| buscarServicio                         | "Peluquería"             | null                                        |
| precioPaquete                          | Cirugías                 | 702.000 (780.000 − 10 %)                    |
| serviciosEnRango                       | 80.000 a 150.000         | Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina |

## MiniReto 11: Recursión sobre la lista enlazada

Una lista es un nodo seguido de otra lista más pequeña. Eso define el caso base y la reducción:

- **Caso base:** el nodo es `null` (la lista está vacía).
- **Reducción:** pasar a `nodo.siguiente`.
- **Combinación:** depende de la operación.

| Operación           | Caso base      | Combinación                                  |
|---------------------|----------------|----------------------------------------------|
| tamanioRecursivo    | `null` → 0     | 1 + tamaño del resto                         |
| costoTotalRecursivo | `null` → 0     | costo del nodo + costo del resto             |
| buscarRecursivo     | `null` → null  | si el nodo cumple, devolverlo; si no, buscar en el resto |
| imprimirAlReves     | `null` → nada  | imprimir el resto primero y luego el nodo actual |

### Por qué la pila de llamadas hace el trabajo de invertir

En `imprimirAlReves`, cada llamada se queda en espera de su resto. Cuando `imprimirDesde(nodo)` llama a `imprimirDesde(nodo.siguiente)`, la llamada actual no termina: su marco (el nodo y la línea donde quedó) se guarda en la pila de llamadas. Las llamadas se apilan desde la cabeza hasta el último nodo. Al llegar a `null`, la pila empieza a desapilarse, y cada marco ejecuta su `callback` después de que volvió el resto. Así el último nodo se imprime primero, sin ningún arreglo ni pila explícita. El orden inverso lo produce la propia pila de llamadas.

El costo de esto: la pila tiene un marco por nodo, así que usa memoria proporcional a n.

## Desbordamiento y comparación

### Desbordamiento con 100.000 nodos

- **Resultado:** `tamanioRecursivo()` lanza `RangeError: Maximum call stack size exceeded`.
- **Causa:** cada llamada recursiva ocupa un marco en la pila de llamadas. Con 100.000 nodos hay 100.000 marcos pendientes antes de que empiece a devolver valores. El motor de JavaScript tiene un tamaño máximo para esa pila, y se supera mucho antes de llegar a 100.000.
- **Límite medido en mi equipo:** [completar con el valor de `pruebas/desbordamiento.js`] nodos. Versión de Node.js: [completar].
- **Versión iterativa:** `obtenerTamanio()` devuelve 100.000 sin problema, porque un `while` reutiliza una sola variable y no crece la pila.

### Tabla comparativa (n = cantidad de nodos)

| Operación           | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria (pila) |
|---------------------|-------------------|--------------------|-------------------|---------------------------|
| tamanio             | O(1) con contador; O(n) contando | O(1)  | O(n)              | O(n)                      |
| costoTotal          | O(n)              | O(1)               | O(n)              | O(n)                      |
| buscar              | O(n) peor caso    | O(1)               | O(n) peor caso    | O(n)                      |
| imprimirAlReves     | O(n)              | O(n) con una pila explícita (Pila) | O(n) | O(n) de pila de llamadas  |

Nota: la versión iterativa de `imprimirAlReves` necesita una pila explícita (la clase `Pila` del MiniReto 7) o un arreglo para invertir el orden, así que su memoria es O(n), igual que la recursiva. La diferencia es que la recursiva usa la pila del lenguaje, que tiene un límite fijo.

### Decisión: versión oficial de cada operación

| Operación       | Versión oficial | Justificación |
|-----------------|-----------------|---------------|
| tamanio         | Iterativa (`obtenerTamanio`, con contador) | O(1), sin límite de profundidad |
| costoTotal      | Iterativa       | Usa O(1) de memoria; la recursiva gasta O(n) sin ninguna ventaja |
| buscar          | Iterativa       | Se detiene igual de pronto y no tiene riesgo de desbordamiento |
| imprimirAlReves | Recursiva       | Es el caso donde la recursión expresa mejor el orden inverso. El historial de una mascota tiene decenas de atenciones, muy lejos del límite de la pila, así que el riesgo es nulo en el uso real |

Las versiones recursivas se conservan como referencia y para pruebas. Si el motor alguna vez necesitara listas de miles de nodos, `imprimirAlReves` debería cambiarse por la versión con `Pila`.

## Cierre: resumen de los 12 MiniRetos

| MiniReto | Qué construí | Estructura elegida | Por qué |
|---|---|---|---|
| 1. La consulta cero | Nodo y recorrido de tres atenciones | Nodos enlazados | Base de todas las demás estructuras |
| 2. Historial como lista | `ListaEnlazada` con cabeza y cola | Lista enlazada | Inserción O(1) al inicio y al final |
| 3. Corregir el historial | Buscar, insertar después de un nodo, eliminar | Lista enlazada | Corrección en cualquier posición sin mover elementos |
| 4. Patitas v0.1 | `RegistroClinico` y reporte | Map de listas | Acceso directo al historial por nombre de mascota |
| 5. Sala de espera | `Cola` FIFO | Cola enlazada | Desencolar en O(1), a diferencia de `shift()` |
| 6. Urgencias primero | `Recepcion` con dos colas y simulación | Dos colas FIFO | La prioridad se resuelve con dos colas sin reordenar |
| 7. Deshacer y rehacer | `Pila` y `Editor` | Dos pilas LIFO | Lo último deshecho es lo primero que se rehace |
| 8. Patitas v0.2 | Simulación integrada y corrección del error | Integración de todas | Un error se corrige con deshacer sin dejar el historial cortado |
| 9. Catálogo anidado | Conteo, listado y profundidad recursivos | Árbol con recursión | La jerarquía se recorre naturalmente con llamadas recursivas |
| 10. Rutas y paquetes | Búsqueda con ruta, precio de paquete, rango | Árbol con recursión | El descuento se aplica una vez, separando la suma del descuento |
| 11. Historial recursivo | Versiones recursivas de la lista | Lista con recursión (comparada) | Se conserva la iterativa salvo `imprimirAlReves`; el límite de la pila queda medido |
| 12. Patitas v1.0 | Demostración, pruebas y documentación | Todas | Cada estructura resuelve el problema que mejor encaja |

### Lecciones de la semana

- Antes de programar, dibujar las referencias evita la mayoría de los errores en listas.
- Separar la suma recursiva del descuento evita aplicarlo varias veces.
- Un límite medido (la pila de llamadas) vale más que un límite supuesto.
- Un arreglo con `push` y `shift` puede ser más rápido de lo que predice la teoría, pero la cola enlazada tiene un costo predecible.