# Bitácora · Motor Patitas (Semana 2: Listas Enlazadas)

---

## MiniReto 1: Nodos enlazados

**Archivos:** `src/Nodo.js` y `pruebas/nodos.js`

Cada nodo es una unidad que guarda dos cosas:
- `dato`: la información (en este caso, los datos de una atención veterinaria: `fecha`, `motivo`, `veterinario`, `costo`).
- `siguiente`: la referencia (conexión) al próximo nodo. Cuando un nodo nace en el constructor de `Nodo`, `this.siguiente` empieza en `null` porque todavía no apunta a ningún otro nodo.

La variable `cabeza` guarda la referencia al primer nodo de la cadena.

```text
cabeza
  |
  v
[Vacunación | siguiente] ---> [Control de peso | siguiente] ---> [Limpieza dental | null]
```

### Recorrido y cálculo del historial (`pruebas/nodos.js`)

- Para recorrer la lista se usa una variable auxiliar `actual` que empieza igual que `cabeza` (`let actual = cabeza`).
- **¿Por qué no mover `cabeza` directamente?** Porque `cabeza` es la única referencia al inicio de la cadena. Si se modifica `cabeza` al avanzar, se pierde el acceso a los nodos anteriores.
- Se usa un ciclo `while (actual !== null)` porque no siempre sabemos de antemano cuántos nodos hay; el ciclo se detiene justo cuando `actual` llega a `null` (después del último nodo).
- En cada vuelta del ciclo, se lee `actual.dato` y luego se avanza con `actual = actual.siguiente`.

El costo total del historial calculado manualmente y por el programa es:

```text
$85.000 + $40.000 + $150.000 = $275.000
```

### Prueba: perder el primer enlace

Para probar qué ocurre cuando falta un enlace, se asigna `null` a `siguiente` del nodo de vacunación:

```js
nodoVacunacion.siguiente = null;
```

Después de ese cambio, el diagrama queda así:

```text
cabeza
  |
  v
[Vacunación | null]     [Control de peso] ---> [Limpieza dental | null]
```

Al recorrer desde `cabeza`, solo se muestra la atención de vacunación. El recorrido llega al primer nodo, muestra sus datos y luego sigue su referencia `siguiente`, que ahora vale `null`; por eso el ciclo termina. Los otros dos nodos todavía existen, pero ya no se pueden alcanzar empezando desde `cabeza`, porque se perdió la conexión con ellos.

La prueba es temporal: al terminarla, se vuelve a crear el enlace entre vacunación y control de peso para conservar la cadena normal.

---

## Ejercicio previo al MiniReto 2: ¿Qué referencias cambian al agregar nodos?

Antes de escribir código en `ListaEnlazada.js`, dibujé qué referencias cambian en cada caso al insertar nodos.

### Agregar al FINAL

#### Caso 1 · Lista vacía

```text
ANTES:
  cabeza → null

DESPUÉS de agregar "Luna":
  cabeza → [ Luna | null ]

¿Qué cambió?
  - cabeza dejó de apuntar a null y ahora apunta al nuevo nodo.
  - El nuevo nodo tiene siguiente = null porque no hay nadie después.
```

#### Caso 2 · Lista con un nodo

```text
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
  - cabeza no cambia.
```

#### Caso 3 · Lista con varios nodos

```text
ANTES:
  cabeza → [ Luna | ● ] → [ Max | ● ] → [ Coco | null ]

DESPUÉS de agregar "Toby":
  cabeza → [ Luna | ● ] → [ Max | ● ] → [ Coco | ● ] → [ Toby | null ]
                                                ↑
                                   siguiente de Coco ahora apunta a Toby

¿Qué cambió?
  - Sin referencia al último nodo, habría que recorrer toda la lista hasta llegar a Coco.
  - Con la propiedad cola apuntando directo al último, se conecta sin recorrer.
  - Se creó el nuevo nodo Toby con siguiente = null.
  - Se hizo Coco.siguiente = Toby.
  - cabeza no cambia.
```

### Agregar al INICIO

#### Caso 1 · Lista vacía

```text
ANTES:
  cabeza → null

DESPUÉS de agregar "Luna":
  cabeza → [ Luna | null ]

¿Qué cambió?
  - Se creó el nuevo nodo Luna con siguiente = null.
  - cabeza (y cola, si se usa) apuntan ahora al nuevo nodo.
```

#### Caso 2 · Lista con un nodo

```text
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

```text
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
  - Los demás nodos no se modifican y no hay que recorrer la lista.
```

### Resumen: qué cambia en cada operación

| Operación | ¿Necesita recorrer la lista? | ¿Qué referencia cambia? |
|---|---|---|
| Agregar al final (sin `cola`) | Sí, desde `cabeza` hasta el último | `ultimo.siguiente` (y `cabeza` si estaba vacía) |
| Agregar al final (con `cola`) | No (directo en O(1)) | `cola.siguiente` y luego `cola` (y `cabeza` si estaba vacía) |
| Agregar al inicio | No (directo en O(1)) | `nuevo.siguiente` y luego `cabeza` (y `cola` si estaba vacía) |

> **Regla importante al agregar al inicio:** el orden de las dos asignaciones es obligatorio:
> 1. Primero: `nuevo.siguiente = this.cabeza` (conecta el nodo nuevo con el resto de la lista).
> 2. Después: `this.cabeza = nuevo` (actualiza el inicio de la lista).
>
> Si se cambia `this.cabeza` antes de conectar `nuevo.siguiente`, se pierde la referencia al resto de la lista.

---

## MiniReto 2 (en progreso): Clase `ListaEnlazada`

**Archivo:** `src/ListaEnlazada.js`

### 1. Estructura base de la clase

- `const Nodo = require('./Nodo')`: importa la clase `Nodo` desde el archivo `Nodo.js` en la misma carpeta para poder crear nodos nuevos dentro de la lista.
- `class ListaEnlazada`: define la estructura que administrará todos los nodos.
- `constructor()`: se ejecuta automáticamente cada vez que se crea una lista con `new ListaEnlazada()`. Inicializa:
  - `this.cabeza = null`: al inicio no hay primer nodo.
  - `this.cola = null`: al inicio no hay último nodo.
  - `this.tamanio = 0`: la lista comienza con 0 nodos.
- `module.exports = ListaEnlazada`: exporta la clase para poder usarla en archivos de prueba o en el resto del proyecto.

### 2. Método `agregarAlFinal(dato)` en O(1)

```js
agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
        this.cabeza = nuevo;
        this.cola = nuevo;
    } else {
        this.cola.siguiente = nuevo;
        this.cola = nuevo;
    }
    this.tamanio++;
}
```

**¿Por qué funciona así?**
1. `const nuevo = new Nodo(dato)`: crea el nodo con el valor recibido y `siguiente = null`.
2. **Caso lista vacía (`this.cabeza === null`):** cuando no hay nodos, el nuevo nodo es al mismo tiempo el primero (`this.cabeza = nuevo`) y el último (`this.cola = nuevo`).
3. **Caso lista con nodos (`else`):**
   - `this.cola.siguiente = nuevo`: el nodo que era el último ahora apunta al nodo nuevo.
   - `this.cola = nuevo`: actualizamos `this.cola` para que ahora apunte al nuevo último nodo.
4. `this.tamanio++`: aumenta el contador de nodos en 1 sin importar qué caso ocurrió.

**¿Por qué es O(1)?**
Porque gracias a que guardamos la propiedad `this.cola`, vamos directo al último nodo sin usar ningún ciclo (`while` o `for`). Siempre ejecuta la misma cantidad de pasos, tenga la lista 2 nodos o 10.000 nodos.

---

## Resumen de conceptos aprendidos en JavaScript

1. **Modularización (`require` y `module.exports`):** separar el código en archivos (`Nodo.js`, `ListaEnlazada.js`, `pruebas/nodos.js`) para mantener cada parte ordenada y reutilizable.
2. **Clases y `constructor`:** una clase define qué propiedades (`this.dato`, `this.siguiente`, `this.cabeza`, `this.cola`, `this.tamanio`) y métodos tiene cada objeto que creamos con `new`.
3. **Referencias en memoria:** asignar `a.siguiente = b` no copia el objeto `b`, sino que guarda el enlace hacia él. Por eso, si se rompe una referencia (`siguiente = null`), los nodos siguientes siguen existiendo pero quedan inaccesibles desde `cabeza`.
4. **Ciclo `while` para recorrer nodos:** se usa `let actual = cabeza` y `while (actual !== null)` para avanzar nodo por nodo (`actual = actual.siguiente`) sin modificar `cabeza`.
5. **Eficiencia O(1) vs O(n):** guardar `cola` evita tener que recorrer los `n` nodos cada vez que se agrega un elemento al final.

---

## Próximos pasos (pendiente por implementar en `ListaEnlazada.js`)

- [ ] Implementar `agregarAlInicio(dato)` en O(1) (recordando manejar también el caso de lista vacía actualizando `cabeza` y `cola`).
- [ ] Implementar `mostrar()` usando un ciclo `while` con variable auxiliar `actual` para recorrer e imprimir todos los nodos desde `cabeza` hasta `null`.
- [ ] Probar ambos métodos desde un archivo en `pruebas/` verificando casos borde (lista vacía, un nodo, varios nodos).
