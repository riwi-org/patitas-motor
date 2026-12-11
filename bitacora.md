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