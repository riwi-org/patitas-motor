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