# Bitácora · Patitas Motor

---

## Ejercicio previo: ¿Qué referencias cambian al agregar nodos?

Antes de escribir código, dibujé aquí qué referencias cambian en cada caso.
Cada nodo tiene dos partes: `dato` (el valor) y `siguiente` (la flecha que apunta al próximo nodo).
`cabeza` es la variable que siempre apunta al primer nodo de la lista.

---

### Agregar al FINAL

#### Caso 1 · Lista vacía

```
ANTES:
  cabeza → null

DESPUÉS de agregar "Luna":
  cabeza → [ Luna | null ]

¿Qué cambió?
  - cabeza dejó de apuntar a null y ahora apunta al nuevo nodo.
  - El nuevo nodo tiene siguiente = null porque no hay nadie después.
```

#### Caso 2 · Lista con un nodo

```
ANTES:
  cabeza → [ Luna | null ]

DESPUÉS de agregar "Max":
  cabeza → [ Luna | ● ] → [ Max | null ]
                 ↑
         siguiente de Luna ahora apunta a Max

¿Qué cambió?
  - El último nodo (Luna) tenía siguiente = null.
  - Se creó el nuevo nodo Max con siguiente = null.
  - Se hizo Luna.siguiente = Max.
  - cabeza no se toca.
```

#### Caso 3 · Lista con varios nodos

```
ANTES:
  cabeza → [ Luna | ● ] → [ Max | ● ] → [ Coco | null ]

DESPUÉS de agregar "Toby":
  cabeza → [ Luna | ● ] → [ Max | ● ] → [ Coco | ● ] → [ Toby | null ]
                                                ↑
                                   siguiente de Coco ahora apunta a Toby

¿Qué cambió?
  - Hay que recorrer la lista hasta llegar al último nodo (Coco).
  - Se creó el nuevo nodo Toby con siguiente = null.
  - Se hizo Coco.siguiente = Toby.
  - cabeza no se toca.
```

---

### Agregar al INICIO

#### Caso 1 · Lista vacía

```
ANTES:
  cabeza → null

DESPUÉS de agregar "Luna":
  cabeza → [ Luna | null ]

¿Qué cambió?
  - Se creó el nuevo nodo Luna con siguiente = null.
  - cabeza apunta ahora al nuevo nodo.
```

#### Caso 2 · Lista con un nodo

```
ANTES:
  cabeza → [ Max | null ]

DESPUÉS de agregar "Luna" al inicio:
  cabeza → [ Luna | ● ] → [ Max | null ]
                 ↑
         siguiente de Luna apunta al que antes era el primero

¿Qué cambió?
  - Se creó el nuevo nodo Luna.
  - Se hizo nuevo.siguiente = cabeza (apunta a Max).
  - Luego cabeza = nuevo (ahora Luna es el primero).
  - El orden importa: primero conectar, luego mover cabeza.
```

#### Caso 3 · Lista con varios nodos

```
ANTES:
  cabeza → [ Max | ● ] → [ Coco | ● ] → [ Toby | null ]

DESPUÉS de agregar "Luna" al inicio:
  cabeza → [ Luna | ● ] → [ Max | ● ] → [ Coco | ● ] → [ Toby | null ]
                 ↑
         siguiente de Luna apunta al que antes era cabeza (Max)

¿Qué cambió?
  - Se creó el nuevo nodo Luna.
  - Se hizo nuevo.siguiente = cabeza (apunta a Max).
  - Luego cabeza = nuevo.
  - Los demás nodos no se tocan para nada. No hay que recorrer la lista.
```

---

### Resumen: la regla de oro

| Operación        | ¿Hay que recorrer la lista? | ¿Qué referencia cambia siempre?                     |
|------------------|-----------------------------|------------------------------------------------------|
| Agregar al final | Sí, hasta el último nodo    | `ultimo.siguiente` del que era el último             |
| Agregar al inicio | No                         | `cabeza` siempre cambia                              |

> **Nota:** Al agregar al inicio el orden de las dos líneas importa mucho:
> 1. Primero: `nuevoNodo.siguiente = cabeza` → conectar el nuevo con la lista actual
> 2. Después: `cabeza = nuevoNodo` → mover la puerta de entrada al nuevo nodo
>
> Si lo haces al revés pierdes la referencia a toda la lista.
