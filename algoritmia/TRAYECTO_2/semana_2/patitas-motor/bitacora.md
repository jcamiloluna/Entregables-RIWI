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

## MiniReto 3 · Búsqueda en la lista

- **Prompts utilizados:** *"Implementa `buscar(condicion)`, que devuelva el primer dato que cumple una función de condición, o `null` si no existe."* → *"@ListaEnlazada.js"*
- **Recorrido de referencias:**

```
cabeza → [ dato 1 | ● ] → [ dato 2 | ● ] → [ dato 3 | null ]
             ↑                 ↑
          actual            actual
```

- **Cómo funciona y qué se aprendió:**
  - `actual` comienza en `this.cabeza` y avanza mediante `actual.siguiente`.
  - En cada nodo, `condicion(actual.dato)` recibe el dato. Si la condición se cumple, `buscar` retorna ese dato inmediatamente; si termina el recorrido sin encontrarlo, retorna `null`.
  - La búsqueda toma `O(n)` tiempo en el peor caso porque puede visitar todos los nodos y `O(1)` espacio adicional porque solo usa una referencia de recorrido.

### Inserción después del primer nodo que cumple una condición

- **Prompts utilizados:** *"Implementa insertarDespuesDe(condicion, dato), que inserte un nuevo nodo después del primer nodo que cumpla la condición. Si el nodo encontrado es la cola, actualiza la cola."*
- **Cómo funciona y qué se aprendió:**
  - El método recorre desde `this.cabeza` y evalúa cada nodo con `condicion(actual.dato)`.
  - Al encontrar el primer resultado, conecta primero el nodo nuevo con el siguiente nodo actual y luego conecta `actual` con el nuevo. Así se conserva el resto de la lista.
  - Si `actual` era `this.cola`, la cola pasa a ser el nuevo nodo. El tamaño aumenta en uno y el método termina para no insertar después de otra coincidencia.
  - La operación toma `O(n)` tiempo en el peor caso por la búsqueda y `O(1)` espacio adicional (sin contar el nuevo nodo).

### Diagramas previos: eliminar el primer nodo que cumple una condición

#### Caso 1 · Eliminar la cabeza

```
ANTES:
cabeza → [ A | ● ] → [ B | ● ] → [ C | null ]
          eliminar

DESPUÉS:
cabeza ─────────────────→ [ B | ● ] → [ C | null ]
```

La referencia `cabeza` debe pasar al nodo que seguía al nodo eliminado.

#### Caso 2 · Eliminar un nodo intermedio

```
ANTES:
cabeza → [ A | ● ] → [ B | ● ] → [ C | null ]
                     eliminar

DESPUÉS:
cabeza → [ A | ─────────────────→ [ C | null ]
```

El nodo anterior (`A`) debe apuntar al nodo que seguía al eliminado (`C`).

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

El nodo anterior a la cola pasa a ser la nueva `cola`, y su propiedad `siguiente` debe quedar en `null`.

### Eliminación del primer nodo que cumple una condición

- **Prompts utilizados:** *"Implementa `eliminar(condicion)`, que elimine el primer nodo que cumpla la condición y devuelva el dato eliminado. Dibuja antes en la bitácora los tres casos: eliminar la cabeza, eliminar un nodo intermedio y eliminar la cola."*
- **Cómo funciona y qué se aprendió:**
  - `actual` recorre los nodos y `anterior` conserva el nodo previo. Si `anterior === null`, se encontró la cabeza; de lo contrario, se reconecta `anterior.siguiente` con `actual.siguiente`.
  - Antes de reconectar, el dato se guarda para devolverlo. Al eliminar la cola, `anterior` pasa a ser la cola y ya apunta a `null`. Si se elimina el único nodo, tanto `cabeza` como `cola` quedan en `null`.
  - Cada eliminación exitosa disminuye `tamanio` y retorna el dato eliminado. Si no se encuentra la condición (incluida una lista vacía), retorna `null` sin modificar la lista.
  - El peor caso cuesta `O(n)` tiempo porque puede recorrer toda la lista. Eliminar la cola también cuesta `O(n)`: aunque se conozca la cola, en una lista simplemente enlazada se debe recorrer desde la cabeza para encontrar el nodo anterior. Usa `O(1)` espacio adicional.

### Pruebas de casos borde y complejidad de operaciones

- **Prompts utilizados:** *"Escribe pruebas para estos casos borde: eliminar en una lista vacía, eliminar el único nodo, eliminar la cabeza, eliminar la cola, eliminar algo que no existe e insertar después de la cola. Verifica después de cada prueba que `cabeza`, `cola` y `tamanio` son correctos."* → *"revisa. por fa. y por ultimo Escribe en la bitácora la complejidad de cada operación y explica por qué eliminar la cola en una lista simplemente enlazada requiere recorrerla"*
- **Verificación:** Se ejecutó `node pruebas/lista.js`. Las seis pruebas de eliminación e inserción terminaron con `Prueba superada`. Cada una comprueba los datos relevantes de `cabeza`, `cola` y `tamanio`; los casos de cola también comprueban que `cola.siguiente === null`.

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

Se creó la clase `RegistroClinico` usando un `Map` donde cada clave es el nombre de la mascota y su valor es una instancia de `ListaEnlazada`. Al llamar a `registrarAtencion(mascota, atencion)`, si la mascota todavía no tiene historial, se instancia una lista nueva y se agrega la atención al final en `O(1)`.

En `src/reporte.js` se cargaron las 8 atenciones de Lola, Toby y Mía, obteniendo:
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

El objetivo es recorrer el catálogo de servicios de Patitas mediante funciones recursivas.

El catálogo tiene categorías que contienen servicios y subcategorías. Cada subcategoría puede contener más subcategorías, por lo que no sabemos de antemano cuántos niveles existen.

### 1. Función contarServicios()

- **Caso base:** Si una categoría no tiene subcategorías, se cuentan únicamente sus servicios.
- **Reducción:** Recorrer cada subcategoría llamando nuevamente a contarServicios().
- **Combinación:** Sumar la cantidad de servicios de la categoría actual con la cantidad de servicios encontrados en sus subcategorías.

### 2. Función listarServicios()

- **Caso base:** Si una categoría no tiene servicios ni subcategorías, no hay elementos adicionales que listar.
- **Reducción:** Recorrer las subcategorías llamando nuevamente a listarServicios().
- **Combinación:** Reunir los servicios de la categoría actual y los resultados de sus subcategorías, conservando su jerarquía.

### 3. Función calcularProfundidad()

- **Caso base:** Si una categoría no tiene subcategorías, su profundidad es 1.
- **Reducción:** Calcular recursivamente la profundidad de cada subcategoría.
- **Combinación:** Tomar la mayor profundidad encontrada entre las subcategorías y sumarle 1 para incluir la categoría actual.



### Traza de pila: contarServicios("Cirugías")

1. Se llama contarServicios("Cirugías").
   - Servicios propios: 0.
   - Subcategorías: Esterilización y Limpieza dental.

2. Se llama contarServicios("Esterilización").
   - Servicios propios: 2 (Gata y Perra).
   - No tiene subcategorías.
   - Devuelve 2.

3. Se regresa a Cirugías.
   - Acumulado: 0 + 2 = 2.

4. Se llama contarServicios("Limpieza dental").
   - Servicios propios: 1 (Con anestesia).
   - No tiene subcategorías.
   - Devuelve 1.

5. Se regresa a Cirugías.
   - Acumulado: 2 + 1 = 3.

Resultado final: 3 servicios.

La función procesa las subcategorías recursivamente y suma sus resultados al total de la categoría actual.


### Error común: aplicar el descuento en cada llamada recursiva

Uno de los errores que se pueden cometer al implementar `precioPaquete()` es aplicar el descuento del 10 % dentro de cada llamada recursiva.

Esto provoca que cada subcategoría aplique su propio descuento y que la categoría principal vuelva a descontar el 10 % sobre el resultado acumulado.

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

**¿Por qué ocurre el error?**

Porque el descuento se aplica varias veces durante el recorrido recursivo. Esto reduce el precio más de lo debido.

**Solución:** separar las responsabilidades. Primero, una función auxiliar (`sumarPrecios`) recorre todas las categorías y suma los precios. Después, `precioPaquete` recibe ese subtotal y aplica el descuento una sola vez, al finalizar el recorrido.

### Prueba de recursión con 100.000 atenciones

Se creó una lista enlazada con 100.000 atenciones y se ejecutó el método `tamanioRecursivo()`.

**Resultado obtenido:**

- Atenciones creadas: 100.000.
- Error: `RangeError`.
- Mensaje: `Maximum call stack size exceeded`.

**Análisis:**

La prueba demuestra que la recursión tiene un límite práctico de profundidad. Cada llamada a `_contarNodos()` genera una nueva llamada que permanece pendiente en la pila hasta que se alcanza el caso base.

Al intentar procesar 100.000 nodos, JavaScript supera el límite de llamadas permitido y genera un error.

La complejidad espacial de esta implementación recursiva es **O(n)**, porque puede necesitar una llamada pendiente por cada nodo.

En comparación, una versión iterativa puede recorrer los mismos 100.000 nodos utilizando una variable auxiliar, con complejidad espacial **O(1)**.

**Conclusión:** La recursión permite escribir soluciones claras y elegantes, pero para listas muy grandes puede provocar un desbordamiento de la pila de llamadas. En estos casos, la versión iterativa resulta más adecuada.

## Comparación de complejidad: versiones iterativas y recursivas

En esta tabla se comparan las operaciones del historial clínico según su complejidad de tiempo y memoria.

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

**Nota:** n representa la cantidad de nodos de la lista. La búsqueda puede terminar antes si encuentra el elemento, pero en el peor caso recorre toda la lista.

El método `obtenerTamanio()` aprovecha el atributo `this.tamanio`, que se actualiza cuando se agregan o eliminan nodos. Por eso obtiene el tamaño en O(1), sin recorrer la lista.

Las versiones recursivas necesitan memoria adicional en la pila de llamadas. En cambio, las versiones iterativas de búsqueda y suma utilizan variables auxiliares, sin crear una llamada nueva por cada nodo.

## 2. Decisión: versiones oficiales del motor

| Operación | Versión oficial | Justificación |
|---|---|---|
| Contar nodos | Iterativa (`obtenerTamanio`) | Es O(1), porque utiliza el contador almacenado. Es más eficiente que recorrer la lista recursivamente. |
| Sumar costos | Iterativa | Recorre todos los nodos con O(1) de memoria auxiliar y evita desbordamientos de pila. |
| Buscar atención | Iterativa | Tiene O(1) de memoria auxiliar y permite recorrer listas grandes sin acumular llamadas recursivas. |
| Imprimir al revés | Recursiva para el ejercicio; iterativa si se necesita procesar listas grandes | La recursión es sencilla, pero utiliza O(n) de pila. Una versión iterativa también necesita O(n) de memoria si utiliza una pila auxiliar. |

### Justificación general

Se decidió priorizar las versiones iterativas en las operaciones principales del motor porque ofrecen un mejor control del consumo de memoria y evitan el límite de profundidad de las llamadas recursivas.

La prueba con 100.000 atenciones confirmó que `tamanioRecursivo()` puede generar un `RangeError: Maximum call stack size exceeded`.

Las implementaciones recursivas se conservan para demostrar el funcionamiento de la recursión y comparar sus ventajas y limitaciones.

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

Se divide el arreglo por la mitad hasta obtener ocho arreglos de un solo elemento.

### 2. Árbol de mezclas

Ahora se combinan los elementos ordenándolos de menor a mayor.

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

Merge Sort divide el arreglo repetidamente en dos mitades y después combina las partes de manera ordenada.

Para ocho elementos se realizan tres niveles de divisiones hasta llegar a elementos individuales.

La combinación permite ordenar los datos sin importar cómo estaban organizados originalmente.

El algoritmo tiene una complejidad temporal de **O(n log n)**, porque divide el problema en niveles logarítmicos y procesa todos los elementos en cada nivel.

### Experimento: complejidad y estabilidad de Merge Sort

**1. Conteo de comparaciones**

Realicé pruebas con 1.000, 10.000 y 100.000 libros para comparar las operaciones reales de Merge Sort con la referencia matemática \(n \cdot \log_2(n)\).

| Cantidad de libros | Comparaciones reales | Referencia n · log₂(n) |
|---:|---:|---:|
| 1.000 | 8.395 | 9.966 |
| 10.000 | 116.292 | 132.877 |
| 100.000 | 1.493.143 | 1.660.964 |

**Conclusión:** Los resultados muestran que las comparaciones crecen aproximadamente siguiendo \(O(n \log n)\). Al aumentar diez veces la cantidad de libros, las comparaciones aumentan aproximadamente entre trece y catorce veces. Esto confirma que Merge Sort es adecuado para ordenar catálogos grandes, porque evita el crecimiento cuadrático de algoritmos más lentos.

**2. Experimento de estabilidad**

Repetí el experimento de estabilidad utilizando cinco libros:

- Libro A: 2000
- Libro B: 1995
- Libro C: 2000
- Libro D: 1990
- Libro E: 2000

Después de ordenar por año, los libros del año 2000 conservaron el orden original: Libro A, Libro C y Libro E.

**Conclusión:** Merge Sort es un algoritmo estable en nuestra implementación. Esto se debe a que, cuando dos elementos tienen el mismo valor, la función `mezclar()` selecciona primero el elemento de la lista izquierda mediante la condición `comparar(...) <= 0`.

**Conclusión general:** Merge Sort ofrece una complejidad temporal de \(O(n \log n)\) y conserva el orden relativo de los elementos iguales. Por estas características es una buena opción para organizar catálogos grandes de libros o servicios.

### Laboratorio: comparación de algoritmos de ordenamiento

**Objetivo:** Incorporar Merge Sort al laboratorio y comparar su rendimiento frente a tres algoritmos básicos utilizando 4.000 libros.

**1. Algoritmos implementados**

- **Merge Sort:** divide el arreglo en partes y después las combina ordenadamente.
- **Bubble Sort:** compara elementos vecinos e intercambia los que están fuera de orden.
- **Selection Sort:** busca el elemento menor y lo coloca en su posición correspondiente.
- **Insertion Sort:** inserta cada elemento en su posición correcta dentro de la parte ya ordenada.

Los cuatro algoritmos utilizan el mismo comparador por año de publicación y reciben los mismos datos de prueba.

**2. Resultados de rendimiento**

Se generaron 4.000 libros con identificador y año de publicación aleatorio. Se utilizó `process.hrtime.bigint()` para medir el tiempo de ejecución en milisegundos.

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

En esta ejecución, Merge Sort obtuvo el menor tiempo, con 3.824 ms, mientras que Bubble Sort registró el mayor tiempo, con 15.862 ms.

Merge Sort fue aproximadamente 4,15 veces más rápido que Bubble Sort en esta prueba.

Los resultados permiten observar la ventaja de utilizar un algoritmo con complejidad O(n log n) frente a algoritmos básicos de complejidad O(n²) cuando aumenta la cantidad de elementos.

Los tiempos pueden variar entre ejecuciones debido a la generación aleatoria de datos y las condiciones del equipo. Por eso, estos resultados representan una medición experimental y no un tiempo absoluto.

**Conceptos aprendidos:** comparación de algoritmos, complejidad temporal, ordenamiento por comparación, medición de rendimiento con `process.hrtime.bigint()` y uso de copias para trabajar con los mismos datos sin modificar el arreglo original.

## MiniReto 10: Quick Sort y el pivote

**Archivos:** `src/quickSort.js`, `pruebas/quickSortPrueba.js` y `pruebas/laboratorioOrdenamiento.js`

### Implementaciones

`particion(arreglo, inicio, fin, comparar)` utiliza el esquema de Lomuto. El último elemento es el pivote; los valores menores o iguales se van intercambiando hacia el inicio y, al final, el pivote queda en su posición definitiva.

`quickSort(arreglo, comparar)` ordena una copia del arreglo y conserva el original. `quickSortMedianaTres(arreglo, comparar)` también ordena una copia, pero elige como pivote la mediana entre el primer elemento, el del medio y el último.

Para evitar que los datos ordenados provoquen miles de llamadas pendientes y desborden la pila, la función recursiva procesa primero la partición más pequeña y continúa la más grande con un ciclo. Esto limita la profundidad de pila, pero no evita las comparaciones cuadráticas del pivote final.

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

En los datos ordenados con pivote final, cada partición deja el pivote en un extremo y solo reduce el problema en un elemento. El total es `9.999 + 9.998 + ... + 1 = 49.995.000` comparaciones, que crece como **O(n²)**. La mediana de tres elige un pivote cercano al centro en esta entrada y reduce el conteo a una cantidad del orden de **n log n**. No garantiza eliminar todo posible peor caso: Quick Sort todavía puede llegar a O(n²) con otras distribuciones.

Los tiempos son una sola ejecución en este equipo y pueden cambiar entre ejecuciones; el número de comparaciones hace más clara la diferencia algorítmica.

### Estabilidad

Se ordenaron estos registros por año: Libro A (2000), Libro B (2000) y Libro C (1990). Con el pivote final, el resultado fue Libro C, Libro B, Libro A. Los dos registros con año 2000 cambiaron su orden relativo, por lo que Quick Sort con esta partición **no es estable**. La prueba está en `pruebas/quickSortPrueba.js`.

### Merge Sort frente a Quick Sort

| Algoritmo | Mejor caso | Promedio | Peor caso | Memoria adicional | Estabilidad |
|---|---:|---:|---:|---|---|
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n), para las mitades y la mezcla | Sí, si se conserva primero el elemento izquierdo cuando empatan |
| Quick Sort, pivote final | O(n log n) | O(n log n) | O(n²) | Partición en el arreglo; pila O(log n) | No |
| Quick Sort, mediana de tres | O(n log n) | O(n log n) | O(n²) | Partición en el arreglo; pila O(log n) | No |

Los dos Quick Sort hacen la partición en el arreglo de trabajo, sin crear arreglos auxiliares para cada mitad. La implementación recurre sobre la partición menor, así que su pila se mantiene en O(log n), incluso cuando el tiempo de ejecución cae en el peor caso. Merge Sort requiere memoria adicional lineal, pero mantiene O(n log n) incluso en el peor caso y es estable. Quick Sort suele ser rápido y ahorra memoria de mezcla; la calidad de sus particiones depende de la elección del pivote.

## MiniReto 11: Top-K y autocompletar

**Archivos:** `src/catalogoLibros.js` y `pruebas/catalogoLibrosPrueba.js`

### Libros más prestados

`topPrestados(libros, k)` ordena una copia completa con Merge Sort por préstamos descendentes y toma los primeros `k`. `topPrestadosSeleccion(libros, k)` hace una copia y busca el máximo restante en cada una de las primeras `k` posiciones. Ambas devuelven los libros de mayor a menor número de préstamos; los empates se resuelven por identificador.

**Medición con 10.000 libros** (comparaciones y tiempo de una ejecución):

| Método | k | Comparaciones | Tiempo observado |
|---|---:|---:|---:|
| Merge Sort completo | 10 | 120.479 | 9,904 ms |
| Selección parcial | 10 | 99.945 | 3,670 ms |
| Merge Sort completo | 5.000 | 120.479 | 4,102 ms |
| Selección parcial | 5.000 | 37.497.500 | 152,725 ms |

Merge Sort completo cuesta **O(n log n)** independientemente de `k`. La selección parcial cuesta **O(k·n)** en el caso general (más exactamente, examina el resto del arreglo en cada pasada). Para `k = 10` la selección fue más rápida en esta muestra porque evitó ordenar los elementos que no necesitábamos; para `k = 5.000`, ordenar una vez fue mucho más conveniente. Los tiempos dependen del equipo y de la ejecución.

### Autocompletar

`ordenarLibrosPorTitulo` ordena una copia con Merge Sort comparando los títulos en minúsculas y sin tildes. `primeraPosicionPrefijo` hace una búsqueda binaria de límite inferior: encuentra la primera posición cuyo título normalizado es mayor o igual al prefijo. `autocompletar` recorre desde allí, usa `startsWith` y se detiene al encontrar un título que ya no coincide o al llegar a `max`.

| Caso probado | Prefijo | Resultado |
|---|---|---|
| Frecuente | `la ca` | `La casa azul`, `La casa de papel`, `La casa verde` |
| Un resultado | `ALGEBRA` | `Álgebra fácil` |
| Sin resultados | `zorro` | `[]` |
| Cadena vacía, máximo 3 | `""` | Los primeros tres títulos del catálogo ordenado |

La búsqueda binaria cuesta O(log n) y la salida revisa solamente las coincidencias que devuelve (hasta `max`), por lo que la operación cuesta **O(log n + k)** para `k` resultados. Una cadena vacía coincide con cualquier título; por eso se usa `max` para limitar las sugerencias.

**Pruebas ejecutadas:** `node pruebas/quickSortPrueba.js`, `node pruebas/catalogoLibrosPrueba.js` y `node pruebas/laboratorioOrdenamiento.js`. Las pruebas cubren arreglos aleatorios, ordenados e invertidos, copias, partición, estabilidad, Top-K y los cuatro casos del autocompletar.