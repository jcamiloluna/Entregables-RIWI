# Mi bitácora: Motor Patitas

En esta semana trabajé con listas enlazadas, recursión y algoritmos de ordenamiento. Fui anotando cómo funciona cada parte y qué resultados obtuve al probarla. Dejé también los ejemplos y algunos errores que me sirvieron para entender mejor las estructuras.

---

## MiniReto 1: Nodos enlazados

**Archivos:** `src/Nodo.js` y `pruebas/nodos.js`

Un nodo guarda el dato y la referencia al que viene después. En este ejercicio, el dato tiene `fecha`, `motivo`, `veterinario` y `costo`. Al crear el nodo, `siguiente` empieza en `null`; todavía no está conectado con otro.

`cabeza` es la referencia al primer nodo de la lista.

```text
cabeza
  |
  v
[Vacunación | siguiente] ---> [Control de peso | siguiente] ---> [Limpieza dental | null]
```

### Recorrer y sumar el historial (`pruebas/nodos.js`)

Para recorrerla usé `actual`, empezando en `cabeza`, y avancé con `actual = actual.siguiente` hasta llegar a `null`. No moví `cabeza`, porque si la cambio durante el recorrido pierdo la referencia al inicio. En cada vuelta leí el dato del nodo y sumé el costo.

La suma manual y la que mostró el programa coincidieron:

```text
$85.000 + $40.000 + $150.000 = $275.000
```

### Prueba: perder el primer enlace

Quise comprobar qué pasa si se rompe un enlace, así que puse `null` en el `siguiente` del nodo de vacunación:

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

Al recorrer desde `cabeza` solo aparece la vacunación. Los otros nodos siguen existiendo, pero ya no se pueden alcanzar porque se cortó el enlace. Al terminar la prueba, volví a conectar vacunación con control de peso para dejar la lista como estaba.

---

## Ejercicio previo al MiniReto 2: ¿Qué referencias cambian al agregar nodos?

Antes de programar `ListaEnlazada.js`, dibujé qué referencias tenía que cambiar al insertar nodos. Los dibujos me ayudaron a revisar los casos de lista vacía, un nodo y varios nodos.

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

## MiniReto 2: Clase `ListaEnlazada`

**Archivo:** `src/ListaEnlazada.js`

### 1. Estructura base de la clase

En `ListaEnlazada.js` importé `Nodo` con `require` y armé la clase que administra los enlaces. El constructor deja `cabeza` y `cola` en `null` y el tamaño en cero. Al final exporto la clase para usarla desde las pruebas y desde los otros archivos.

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

Si la lista está vacía, el nuevo nodo queda como `cabeza` y `cola`. Si ya tiene elementos, conecto el nodo que era la cola con el nuevo y actualizo `cola`. En ambos casos incremento `tamanio`.

La operación es O(1): guardo una referencia a la cola y no tengo que recorrer la lista para encontrar el último nodo.

---

## Resumen de conceptos aprendidos en JavaScript

1. **Separar el código:** `require` y `module.exports` me permitieron tener el nodo, la lista y las pruebas en archivos distintos.
2. **Clases:** el constructor prepara las referencias y el contador cada vez que creo una lista.
3. **Referencias:** `a.siguiente = b` conecta con `b`; no crea una copia. Si pongo `siguiente = null`, los nodos que vienen después quedan fuera del recorrido desde `cabeza`.
4. **Recorrido:** con `actual` y un `while` puedo avanzar sin cambiar la cabeza.
5. **Costo:** conservar `cola` hace que agregar al final sea O(1), en vez de recorrer los nodos para encontrar el último.

---

## Pendientes que anoté durante el MiniReto 2

Esta lista corresponde a lo que me faltaba hacer cuando escribí esta parte de la bitácora:

- [ ] Implementar `agregarAlInicio(dato)` en O(1) (recordando manejar también el caso de lista vacía actualizando `cabeza` y `cola`).
- [ ] Implementar `mostrar()` usando un ciclo `while` con variable auxiliar `actual` para recorrer e imprimir todos los nodos desde `cabeza` hasta `null`.
- [ ] Probar ambos métodos desde un archivo en `pruebas/` verificando casos borde (lista vacía, un nodo, varios nodos).

## MiniReto 3 · Búsqueda en la lista

- **Prompts utilizados:** *"Implementa `buscar(condicion)`, que devuelva el primer dato que cumple una función de condición, o `null` si no existe."* → *"@ListaEnlazada.js"*
- **Recorrido de referencias:**

```
cabeza → [ dato 1 | ● ] → [ dato 2 | ● ] → [ dato 3 | null ]
             ↑                 ↑
          actual            actual
```

- **Qué hace:** `actual` empieza en `this.cabeza` y avanza por `siguiente`. En cada nodo le paso el dato a `condicion`; si cumple, devuelvo ese dato y paro. Si llego al final, devuelvo `null`.
- En el peor caso reviso los `n` nodos, así que el tiempo es `O(n)`. El espacio adicional es `O(1)`, porque solo necesito la referencia `actual`.

### Inserción después del primer nodo que cumple una condición

- **Prompts utilizados:** *"Implementa insertarDespuesDe(condicion, dato), que inserte un nuevo nodo después del primer nodo que cumpla la condición. Si el nodo encontrado es la cola, actualiza la cola."*
- **Qué tuve que cuidar:** al encontrar el nodo, conecto el nuevo con el que seguía y después conecto el actual con el nuevo. Si el actual era la cola, también actualizo `cola`. Solo inserto después de la primera coincidencia y aumento el tamaño una vez.
- Buscar dónde insertar puede tomar `O(n)`; los cambios de enlaces ocupan `O(1)` espacio adicional, aparte del nodo nuevo.

### Diagramas previos: eliminar el primer nodo que cumple una condición

#### Caso 1 · Eliminar la cabeza

```
ANTES:
cabeza → [ A | ● ] → [ B | ● ] → [ C | null ]
          eliminar

DESPUÉS:
cabeza ─────────────────→ [ B | ● ] → [ C | null ]
```

Para eliminar la cabeza, moví `cabeza` al nodo que seguía.

#### Caso 2 · Eliminar un nodo intermedio

```
ANTES:
cabeza → [ A | ● ] → [ B | ● ] → [ C | null ]
                     eliminar

DESPUÉS:
cabeza → [ A | ─────────────────→ [ C | null ]
```

En el caso del medio, `A` queda conectado directamente con `C`.

#### Caso 3 · Eliminar la cola

```
ANTES:
cabeza → [ A | ● ] → [ B | ● ] → [ C | null ]
                                  eliminar
                           cola ─────┘

DESPUÉS:
cabeza → [ A | ● ] → [ B | null ]
                     cola ───┘
```

Al eliminar la cola, `B` pasa a ser la nueva `cola` y su `siguiente` queda en `null`.

### Eliminación del primer nodo que cumple una condición

- **Prompts utilizados:** *"Implementa `eliminar(condicion)`, que elimine el primer nodo que cumpla la condición y devuelva el dato eliminado. Dibuja antes en la bitácora los tres casos: eliminar la cabeza, eliminar un nodo intermedio y eliminar la cola."*
- **Qué hace el método:** guardo el nodo anterior en `anterior` mientras `actual` recorre la lista. Si el nodo a quitar es la cabeza, avanzo `cabeza`; si no, conecto el anterior con el siguiente. Guardo el dato antes de cambiar los enlaces para poder devolverlo.
- Si elimino el único nodo, `cabeza` y `cola` quedan en `null`. Si saco la cola, el nodo anterior se convierte en la nueva cola. Cuando no hay coincidencia, devuelvo `null` y no cambio la lista.
- La búsqueda puede recorrer toda la lista, así que cuesta `O(n)` tiempo y `O(1)` espacio adicional. Aunque conozca la cola, para borrarla igual tengo que buscar desde la cabeza el nodo anterior: cada nodo solo apunta hacia adelante.

### Pruebas de casos borde y complejidad de operaciones

- **Prompts utilizados:** *"Escribe pruebas para estos casos borde: eliminar en una lista vacía, eliminar el único nodo, eliminar la cabeza, eliminar la cola, eliminar algo que no existe e insertar después de la cola. Verifica después de cada prueba que `cabeza`, `cola` y `tamanio` son correctos."* → *"revisa. por fa. y por ultimo Escribe en la bitácora la complejidad de cada operación y explica por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla"*
- **Verificación:** corrí `node pruebas/lista.js`. Pasaron las seis pruebas de inserción y eliminación. Revisé `cabeza`, `cola` y `tamanio`; en las pruebas que quitan la cola también comprobé que `cola.siguiente === null`.

| Operación | Tiempo | Espacio adicional |
|---|---:|---:|
| `agregarAlInicio` | `O(1)` | `O(1)` |
| `agregarAlFinal` | `O(1)` | `O(1)` |
| `recorrer` | `O(n)` | `O(1)` |
| `aArreglo` | `O(n)` | `O(n)` por el arreglo que retorna |
| `estaVacia` | `O(1)` | `O(1)` |
| `obtenerTamanio` | `O(1)` | `O(1)` |
| `buscar` | `O(n)` | `O(1)` |
| `insertarDespuesDe` | `O(n)` | `O(1)` adicional, más el nuevo nodo |
| `eliminar` | `O(n)` | `O(1)` |

`agregarAlFinal` es `O(1)` porque la lista conserva una referencia directa a `cola`, así que no recorre los nodos para añadir uno. En cambio, `eliminar` la cola requiere `O(n)`: la lista es simplemente enlazada y cada nodo solo conoce al siguiente. Aunque `cola` identifica el último nodo, no permite saber cuál es su anterior. Por eso se debe empezar en `cabeza` y recorrer hasta encontrar el nodo cuyo `siguiente` es `cola`; ese nodo se convierte en la nueva cola.

---

## MiniReto 4: Patitas v0.1 — Historiales completos

**Archivos:** `src/RegistroClinico.js`, `src/reporte.js`, `README.md`

Para guardar los historiales hice `RegistroClinico` con un `Map`: la clave es el nombre de la mascota y el valor es su `ListaEnlazada`. Cuando registro una atención de una mascota nueva, creo su lista y agrego la atención al final en `O(1)`.

En `src/reporte.js` cargué ocho atenciones de Lola, Toby y Mía. El reporte mostró:
- **Lola (gata):** 3 atenciones, total `$275.000`, última vacunación `02/02 (Dra. Ríos)`.
- **Toby (perro):** 3 atenciones, total `$265.000`, última vacunación `05/04 (Dra. Ríos)`.
- **Mía (gata):** 2 atenciones, total `$280.000`, última vacunación `sin registro`.

### Tabla comparativa: `ListaEnlazada` vs. Arreglo

| Operación | `ListaEnlazada` | Arreglo | Explicación |
|---|---:|---:|---|
| Agregar al final | `O(1)` | `O(1)` amortizado | La lista tiene puntero directo a `cola`; el arreglo inserta al final sin desplazar elementos. |
| Agregar al inicio | `O(1)` | `O(n)` | La lista solo actualiza `nuevo.siguiente` y `cabeza`; el arreglo debe mover todos los elementos una posición. |
| Acceder a la atención `k` | `O(n)` | `O(1)` | La lista debe recorrer nodo por nodo desde `cabeza`; el arreglo calcula la posición directa en memoria con el índice. |
| Buscar | `O(n)` | `O(n)` | En ambas estructuras sin ordenar toca revisar elemento por elemento hasta hallar coincidencia. |
| Eliminar la primera | `O(1)` | `O(n)` | En la lista solo se mueve `cabeza = cabeza.siguiente`; en el arreglo (`shift`) se corren todos los demás elementos. |



## Día 2 - Semana 2: Sesión 9 - Recursión y pensamiento recursivo

### MiniReto 9: Catálogo de servicios anidado

En este reto recorrí el catálogo de Patitas con recursión. Como una categoría puede tener subcategorías y estas pueden tener otras, no basta con revisar solo el primer nivel.

`contarServicios()` suma los servicios de la categoría actual y luego los de cada subcategoría. `listarServicios()` hace un recorrido parecido, pero conserva la jerarquía al mostrar los resultados. Para `calcularProfundidad()`, el caso base es una categoría sin subcategorías: su profundidad es 1. Si sí tiene ramas, tomo la más profunda y le sumo el nivel actual.

### Traza de pila: contarServicios("Cirugías")

1. Empiezo en `Cirugías`. No tiene servicios propios y tiene dos subcategorías.

2. `Esterilización` devuelve 2: tiene Gata y Perra, y no tiene más subcategorías.

3. Vuelvo a `Cirugías` con ese subtotal: `0 + 2 = 2`.

4. `Limpieza dental` devuelve 1 por el servicio «Con anestesia».

5. Sumo el resultado: `2 + 1 = 3`.

El total para `Cirugías` es **3 servicios**. Seguir las llamadas y los retornos me ayudó a ver dónde se acumula cada subtotal.


### Error común: aplicar el descuento en cada llamada recursiva

Al implementar `precioPaquete()` probé qué pasaría si aplicaba el descuento del 10 % en cada llamada recursiva.

El descuento se aplicaba primero en las subcategorías y otra vez al sumar en la categoría principal.

**Ejemplo con la categoría Cirugías:**

- Esterilización:
  - Gata: $280.000
  - Perra: $350.000
  - Subtotal: $630.000
  - Con descuento: $567.000

- Limpieza dental:
  - Con anestesia: $150.000
  - Con descuento: $135.000

Después, Cirugías suma los resultados y vuelve a aplicar el descuento:

$567.000 + $135.000 = $702.000

$702.000 - 10 % = $631.800

**Resultado incorrecto: $631.800**

El resultado correcto debería ser:

$630.000 + $150.000 = $780.000

$780.000 - 10 % = $702.000

**Resultado correcto: $702.000**

El error era descontar más de una vez. Lo corregí separando el cálculo en dos pasos: `sumarPrecios` recorre las categorías y obtiene el subtotal; después `precioPaquete` aplica el descuento una sola vez.

### Prueba de recursión con 100.000 atenciones

Probé `tamanioRecursivo()` con una lista enlazada de 100.000 atenciones.

**Resultado obtenido:**

- Atenciones creadas: 100.000.
- Error: `RangeError`.
- Mensaje: `Maximum call stack size exceeded`.

En mi ejecución apareció `RangeError: Maximum call stack size exceeded`. Cada llamada a `_contarNodos()` esperaba a que terminara la siguiente; con 100.000 nodos, la pila de JavaScript no alcanzó.

La complejidad espacial de esta implementación recursiva es **O(n)**, porque puede necesitar una llamada pendiente por cada nodo.

En comparación, una versión iterativa puede recorrer los mismos 100.000 nodos utilizando una variable auxiliar, con complejidad espacial **O(1)**.

Para listas grandes me conviene la versión iterativa: puede recorrer los nodos con una variable auxiliar y no deja una llamada pendiente por nodo. En esta prueba, esa diferencia fue concreta: la recursiva falló con 100.000 elementos.

## Comparación de complejidad: versiones iterativas y recursivas

Esta tabla resume el costo de las operaciones del historial en tiempo y memoria:

| Operación | Versión | Tiempo | Memoria auxiliar |
|---|---|---:|---:|
| Contar nodos | Iterativa (`obtenerTamanio`) | O(1) | O(1) |
| Contar nodos | Recursiva (`tamanioRecursivo`) | O(n) | O(n) |
| Sumar costos | Iterativa | O(n) | O(1) |
| Sumar costos | Recursiva (`costoTotalRecursivo`) | O(n) | O(n) |
| Buscar atención | Iterativa (`buscar`) | O(n) | O(1) |
| Buscar atención | Recursiva (`buscarRecursivo`) | O(n) | O(n) |
| Imprimir al revés | Iterativa (con pila auxiliar) | O(n) | O(n) |
| Imprimir al revés | Recursiva (`imprimirAlReves`) | O(n) | O(n) |

Aquí, `n` es la cantidad de nodos. Una búsqueda puede terminar antes si encuentra lo que busca, pero en el peor caso revisa toda la lista.

`obtenerTamanio()` solo consulta `this.tamanio`, que se actualiza al insertar o eliminar nodos. Por eso devuelve el tamaño en O(1).

Las versiones recursivas ocupan espacio en la pila de llamadas. Las iterativas de búsqueda y suma solo usan variables auxiliares.

## 2. Decisión: versiones oficiales del motor

| Operación | Versión oficial | Justificación |
|---|---|---|
| Contar nodos | Iterativa (`obtenerTamanio`) | Es O(1), porque utiliza el contador almacenado. Es más eficiente que recorrer la lista recursivamente. |
| Sumar costos | Iterativa | Recorre todos los nodos con O(1) de memoria auxiliar y evita desbordamientos de pila. |
| Buscar atención | Iterativa | Tiene O(1) de memoria auxiliar y permite recorrer listas grandes sin acumular llamadas recursivas. |
| Imprimir al revés | Recursiva para el ejercicio; iterativa si se necesita procesar listas grandes | La recursión es sencilla, pero utiliza O(n) de pila. Una versión iterativa también necesita O(n) de memoria si utiliza una pila auxiliar. |

### Justificación general

Para las operaciones principales del motor prefiero las versiones iterativas: usan menos memoria auxiliar y no dependen de la profundidad máxima de llamadas. Dejo las recursivas como parte del ejercicio y para comparar ambas formas de resolverlo.

## Trazado de Merge Sort con años

**Arreglo original:**

`[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`

### 1. Árbol de divisiones

```text
                  [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]
                                    /                 \
                 [2006, 1967, 2004, 1924]       [1999, 2007, 1988, 2002]
                       /        \                    /        \
              [2006, 1967]  [2004, 1924]      [1999, 2007]  [1988, 2002]
                 /    \        /    \            /    \        /    \
              [2006] [1967] [2004] [1924]    [1999] [2007] [1988] [2002]
```

Fui dividiendo por la mitad hasta tener ocho arreglos de un elemento.

### 2. Mezclas

Después mezclé cada par de partes en orden:

```text
              [1967, 2006]       [1924, 2004]       [1999, 2007]       [1988, 2002]
                    \                  /                  \                  /
                 [1967, 2006]         [1924, 2004]       [1999, 2007]       [1988, 2002]
                         \              /                       \              /
                 [1924, 1967, 2004, 2006]              [1988, 1999, 2002, 2007]
                                  \                            /
                         [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]
```

### 3. Resultado final

`[1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]`

### Análisis

Con ocho elementos hubo tres niveles de divisiones. Lo importante es que, al mezclar cada par, ya sabía que las dos partes estaban ordenadas. El trabajo total crece como **O(n log n)**: hay cerca de `log n` niveles y en cada nivel se procesan los elementos.

### Experimento: complejidad y estabilidad de Merge Sort

**1. Conteo de comparaciones**

Probé 1.000, 10.000 y 100.000 registros. Comparé el conteo del programa con la referencia `n · log₂(n)`:

| Cantidad de libros | Comparaciones reales | Referencia n · log₂(n) |
|---:|---:|---:|
| 1.000 | 8.395 | 9.966 |
| 10.000 | 116.292 | 132.877 |
| 100.000 | 1.493.143 | 1.660.964 |

Al multiplicar los datos por diez, las comparaciones crecieron entre trece y catorce veces, no cien veces. En esta prueba eso coincide con el crecimiento esperado de **O(n log n)**.

**2. Experimento de estabilidad**

También revisé la estabilidad con cinco libros:

- Libro A: 2000
- Libro B: 1995
- Libro C: 2000
- Libro D: 1990
- Libro E: 2000

Los libros del año 2000 quedaron como Libro A, Libro C y Libro E, igual que en el arreglo original. En `mezclar()`, cuando el comparador da empate, se toma primero el elemento de la mitad izquierda (`<= 0`); por eso esta implementación conserva el orden y es estable.

### Laboratorio: comparación de algoritmos de ordenamiento

**Qué hice:** agregué Merge Sort al laboratorio y lo comparé con tres algoritmos básicos usando 4.000 libros.

**1. Algoritmos implementados**

- **Merge Sort:** divide el arreglo en partes y después las combina ordenadamente.
- **Bubble Sort:** compara elementos vecinos e intercambia los que están fuera de orden.
- **Selection Sort:** busca el elemento menor y lo coloca en su posición correspondiente.
- **Insertion Sort:** inserta cada elemento en su posición correcta dentro de la parte ya ordenada.

Los cuatro ordenaron los mismos datos y usaron el comparador por año.

**2. Resultados de rendimiento**

Generé 4.000 libros con años aleatorios y medí el tiempo con `process.hrtime.bigint()`.

| Algoritmo | Tiempo de ejecución |
|---|---:|
| Merge Sort | 3.824 ms |
| Bubble Sort | 15.862 ms |
| Selection Sort | 12.066 ms |
| Insertion Sort | 6.652 ms |

**3. Análisis de complejidad**

| Algoritmo | Complejidad temporal promedio |
|---|---|
| Merge Sort | O(n log n) |
| Bubble Sort | O(n²) |
| Selection Sort | O(n²) |
| Insertion Sort | O(n²) |

**4. Conclusiones**

En esa corrida Merge Sort fue el más rápido (3.824 ms) y Bubble Sort el más lento (15.862 ms), una diferencia de unas 4,15 veces. Es solo una medición y puede cambiar entre ejecuciones, pero ya se nota la ventaja de O(n log n) frente a O(n²) cuando crece la cantidad de datos.

Con este laboratorio practiqué cómo contar tiempo, comparar algoritmos con la misma entrada y devolver una copia para no alterar los datos originales.

## MiniReto 10: Quick Sort y el pivote

**Archivos:** `src/quickSort.js`, `pruebas/quickSortPrueba.js` y `pruebas/laboratorioOrdenamiento.js`

### Implementaciones

`particion(arreglo, inicio, fin, comparar)` utiliza el esquema de Lomuto. El último elemento es el pivote; los valores menores o iguales se van intercambiando hacia el inicio y, al final, el pivote queda en su posición definitiva.

`quickSort(arreglo, comparar)` ordena una copia del arreglo y conserva el original. `quickSortMedianaTres(arreglo, comparar)` también ordena una copia, pero elige como pivote la mediana entre el primer elemento, el del medio y el último.

También cuidé la profundidad de las llamadas: Quick Sort resuelve primero la partición más pequeña y sigue con la otra usando un ciclo. Así la pila no crece sin límite en una entrada ordenada. Esto no quita las comparaciones cuadráticas que puede causar el pivote final.

### Traza de la primera partición

**Entrada:** `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`
**Pivote:** `2002` (último elemento)

| Valor revisado | ¿Es menor o igual al pivote? | Arreglo después de la acción |
|---:|:---:|---|
| 2006 | No | `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 1967 | Sí | `[1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 2004 | No | `[1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 1924 | Sí | `[1967, 1924, 2004, 2006, 1999, 2007, 1988, 2002]` |
| 1999 | Sí | `[1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002]` |
| 2007 | No | `[1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002]` |
| 1988 | Sí | `[1967, 1924, 1999, 1988, 2004, 2007, 2006, 2002]` |

Al terminar el recorrido, se intercambia el pivote con el elemento que sigue a los menores o iguales:

`[1967, 1924, 1999, 1988, 2002, 2007, 2006, 2004]`

El pivote queda en el índice `4`; a su izquierda quedan valores menores o iguales y a su derecha, valores mayores.

### Medición de pivotes con 10.000 libros

El laboratorio usó años únicos para distinguir el efecto del pivote de los casos con muchos valores repetidos. En cada fila se verificó que el resultado quedara ordenado.

| Datos y versión | Comparaciones | Tiempo observado | Resultado |
|---|---:|---:|---|
| Aleatorios, pivote final | 162.943 | 4,964 ms | Correcto |
| Ordenados, pivote final | 49.995.000 | 193,910 ms | Correcto |
| Ordenados, mediana de tres | 125.439 | 1,311 ms | Correcto |

En la lista ordenada, el pivote final quedó en un extremo cada vez. La siguiente partición solo tenía un elemento menos, hasta sumar `9.999 + 9.998 + ... + 1 = 49.995.000` comparaciones: eso es **O(n²)**. La mediana de tres eligió un pivote más central para esta entrada y bajó el conteo a 125.439. Ayudó mucho en esta prueba, aunque no garantiza evitar O(n²) para cualquier distribución.

Los tiempos son una sola ejecución en este equipo y pueden cambiar entre ejecuciones; el número de comparaciones hace más clara la diferencia algorítmica.

### Estabilidad

Se ordenaron estos registros por año: Libro A (2000), Libro B (2000) y Libro C (1990). Con el pivote final, el resultado fue Libro C, Libro B, Libro A. Los dos registros con año 2000 cambiaron su orden relativo, por lo que Quick Sort con esta partición **no es estable**. La prueba está en `pruebas/quickSortPrueba.js`.

### Merge Sort frente a Quick Sort

| Algoritmo | Mejor caso | Promedio | Peor caso | Memoria adicional | Estabilidad |
|---|---:|---:|---:|---|---|
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n), para las mitades y la mezcla | Sí, si se conserva primero el elemento izquierdo cuando empatan |
| Quick Sort, pivote final | O(n log n) | O(n log n) | O(n²) | Partición en el arreglo; pila O(log n) | No |
| Quick Sort, mediana de tres | O(n log n) | O(n log n) | O(n²) | Partición en el arreglo; pila O(log n) | No |

En estas versiones, Quick Sort particiona la copia en el lugar y no crea arreglos para cada mitad. Al recursar sobre la partición pequeña, la pila queda en O(log n), incluso si el tiempo de ordenar llega al peor caso. Merge Sort necesita O(n) memoria adicional, pero mantiene O(n log n) y es estable. La diferencia que más me quedó clara es que en Quick Sort importa mucho dónde cae el pivote.

## MiniReto 11: Top-K y autocompletar

**Archivos:** `src/catalogoLibros.js` y `pruebas/catalogoLibrosPrueba.js`

### Libros más prestados

Para el ranking hice dos funciones. `topPrestados(libros, k)` ordena una copia completa con Merge Sort y devuelve los primeros `k`. `topPrestadosSeleccion(libros, k)` busca el máximo restante en cada pasada y no ordena el resto. Si hay empate en préstamos, uso el identificador para mantener un resultado consistente.

**Medición con 10.000 libros** (comparaciones y tiempo de una ejecución):

| Método | k | Comparaciones | Tiempo observado |
|---|---:|---:|---:|
| Merge Sort completo | 10 | 120.479 | 9,904 ms |
| Selección parcial | 10 | 99.945 | 3,670 ms |
| Merge Sort completo | 5.000 | 120.479 | 4,102 ms |
| Selección parcial | 5.000 | 37.497.500 | 152,725 ms |

Merge Sort cuesta **O(n log n)** aunque cambie `k`; la selección parcial puede llegar a **O(k·n)**. En mis resultados, seleccionar fue más rápido para `k = 10`, pero para `k = 5.000` terminó haciendo muchas más comparaciones. Me quedo con la selección para un Top pequeño y con ordenar todo cuando necesito una parte grande del catálogo. Los milisegundos pueden variar en otra máquina.

### Autocompletar

Primero ordeno una copia por título con Merge Sort, ignorando mayúsculas y tildes. `primeraPosicionPrefijo` busca con binaria dónde podría empezar el prefijo. Desde ahí, `autocompletar` revisa títulos con `startsWith` y para cuando dejan de coincidir o alcanza `max`.

| Caso probado | Prefijo | Resultado |
|---|---|---|
| Frecuente | `la ca` | `La casa azul`, `La casa de papel`, `La casa verde` |
| Un resultado | `ALGEBRA` | `Álgebra fácil` |
| Sin resultados | `zorro` | `[]` |
| Cadena vacía, máximo 3 | `""` | Los primeros tres títulos del catálogo ordenado |

La parte binaria cuesta O(log n), y después solo recorro las coincidencias que devuelvo: **O(log n + k)**. Con prefijo vacío coinciden todos los títulos, así que `max` es importante para no mostrar el catálogo entero.

**Pruebas ejecutadas:** `node pruebas/quickSortPrueba.js`, `node pruebas/catalogoLibrosPrueba.js` y `node pruebas/laboratorioOrdenamiento.js`. Las pruebas cubren arreglos aleatorios, ordenados e invertidos, copias, partición, estabilidad, Top-K y los cuatro casos del autocompletar.

## Cierre de la semana: qué hice en los MiniRetos 9 al 12

| MiniReto | Lo que hice | Lo que me quedó claro |
|---|---|---|
| 9. Catálogo de servicios anidado | Escribí recorridos recursivos para listar y contar servicios, medir profundidad, buscar y sumar precios. | El caso base me dice cuándo parar. También encontré que aplicar el descuento en cada nivel cambia el total; lo correcto fue sumar primero y descontar al final. |
| 10. Quick Sort y el pivote | Hice la partición de Lomuto, la versión con pivote final y la de mediana de tres; anoté una traza y medí 10.000 elementos. | Con datos ordenados, el pivote final hizo casi 50 millones de comparaciones. La mediana de tres redujo bastante ese número, pero Quick Sort todavía puede tener peor caso O(n²). También comprobé que no mantiene el orden de elementos empatados. |
| 11. Los más prestados y el autocompletar | Probé Top-K ordenando todo y con selección parcial. Para sugerencias, ordené por título y busqué el inicio del prefijo con binaria. | Para pedir pocos libros, la selección puede ahorrar trabajo; cuando k crece, conviene ordenar una vez. En autocompletar, la búsqueda binaria evita empezar desde el principio del catálogo. |
| 12. Libro Abierto v1.0 | En `../libro-abierto` junté consultas, ranking, sugerencias y exhibición; además dejé un laboratorio que comprueba los resultados de los cinco algoritmos. | Pude ver las diferencias al correrlo con más datos. También dejé en el README cómo ejecutarlo y qué límites tiene cada algoritmo. |

Al final, lo que más me sirvió fue comparar las implementaciones con datos de prueba y no quedarme solo con que “funcionan”. Los conteos de comparaciones hicieron visible por qué un pivote malo afecta tanto y por qué cambia la conveniencia de Top-K según el valor de `k`.