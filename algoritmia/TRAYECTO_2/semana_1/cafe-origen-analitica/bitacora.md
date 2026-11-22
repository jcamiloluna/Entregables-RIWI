# Bitácora de Desarrollo y Análisis Algorítmico — Café Origen

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | Número | Identificador único de cada venta. |
| `fecha` | Texto | Fecha de la transacción en formato `AAAA-MM-DD`. |
| `cliente` | Texto | Código que identifica al comprador (ej. `C01`). |
| `producto` | Texto | Nombre descriptivo del café o accesorio vendido. |
| `ciudad` | Texto | Ciudad donde se registró la compra. |
| `cantidad` | Número | Unidades compradas en la orden. |
| `precio` | Número | Precio unitario del producto en pesos colombianos. |

## Casos borde detectados en los datos

| Caso | Problema identificado | Decisión tomada |
|---|---|---|
| Inconsistencia en mayúsculas de ciudades | En una fila aparece `medellín` en minúscula y en otras `Medellín`. Si agrupamos directo, JavaScript las toma como dos ciudades distintas. | Antes de acumular o comparar, normalizo el texto con `trim().toLowerCase()`. |
| Cantidad en cero | El registro con id `8` tiene `cantidad: 0`, por lo que no es una venta real. | Mantengo el registro en la lista original por trazabilidad, pero lo filtro en los cálculos de ventas y totales (`cantidad > 0`). |
| Clientes repetidos | Varios códigos (`C01`, `C02`, `C03`) salen más de una vez. No es un error del archivo, es que los clientes vuelven a comprar. | Trato cada fila como una orden separada, pero al contar clientes únicos me aseguro de no sumar duplicados. |

## Plan en pseudocódigo

### Total vendido
1. Arranco una variable `total` en 0.
2. Recorro cada venta del arreglo.
3. Si la `cantidad` es mayor a 0, sumo `cantidad * precio` al total.
4. Al terminar el ciclo, retorno `total`.

### Unidades vendidas
1. Arranco `totalUnidades` en 0.
2. Recorro el arreglo de ventas.
3. Si la venta tiene `cantidad > 0`, sumo `cantidad` a `totalUnidades`.
4. Retorno el acumulado.

### Venta más grande
1. Inicializo una variable `mayor` en `null`.
2. Voy pasando por cada venta válida (`cantidad > 0`).
3. Calculo el valor de la venta actual (`cantidad * precio`).
4. Si `mayor` todavía es `null` o el valor actual supera al que tenía guardado en `mayor`, actualizo `mayor` con la venta actual.
5. Retorno el objeto de la venta mayor.

### Ticket promedio por compra
1. Inicio `total` en 0 y `cantidadVentasValidas` en 0.
2. Recorro cada venta: si `cantidad > 0`, sumo el valor al total y aumento el contador en 1.
3. Si `cantidadVentasValidas` quedó en 0, devuelvo 0 para evitar dividir por cero.
4. Si hay ventas válidas, devuelvo `total / cantidadVentasValidas`.

## Verificación manual con tablas de traza

Para calcular los indicadores tomo únicamente las ventas con `cantidad > 0`. La fila con id `8` se ignora en los acumulados.

### Traza de `totalVendido(ventas)`

| id | Operación de la fila | Acumulado |
|---:|---|---:|
| 1 | 2 × 42.000 = 84.000 | 84.000 |
| 2 | 1 × 26.000 = 26.000 | 110.000 |
| 3 | 1 × 95.000 = 95.000 | 205.000 |
| 4 | 1 × 42.000 = 42.000 | 247.000 |
| 5 | 3 × 45.000 = 135.000 | 382.000 |
| 6 | 2 × 26.000 = 52.000 | 434.000 |
| 7 | 1 × 120.000 = 120.000 | 554.000 |
| 8 | cantidad 0 (se ignora) | 554.000 |
| 9 | 2 × 45.000 = 90.000 | 644.000 |
| 10 | 4 × 42.000 = 168.000 | 812.000 |
| 11 | 1 × 95.000 = 95.000 | 907.000 |
| 12 | 3 × 26.000 = 78.000 | 985.000 |

Total manual: **$985.000**. Al ejecutar `totalVendido(ventas)` la función entrega **985000**. Cuadra exacto.

### Traza de `ventaMayor(ventas)`

| id | Valor calculado | Mayor temporal |
|---:|---|---|
| 1 | 84.000 | id 1 ($84.000) |
| 2 | 26.000 | id 1 ($84.000) |
| 3 | 95.000 | id 3 ($95.000) |
| 4 | 42.000 | id 3 ($95.000) |
| 5 | 135.000 | id 5 ($135.000) |
| 6 | 52.000 | id 5 ($135.000) |
| 7 | 120.000 | id 5 ($135.000) |
| 8 | 0 (ignorado) | id 5 ($135.000) |
| 9 | 90.000 | id 5 ($135.000) |
| 10 | 168.000 | id 10 ($168.000) |
| 11 | 95.000 | id 10 ($168.000) |
| 12 | 78.000 | id 10 ($168.000) |

Mayor manual: **id 10** con **$168.000**. El código retorna exactamente el objeto con id `10`, 4 unidades a $42.000.

## Preguntas guía de la sesión

### `totalVendidoM(ventas)`
- **¿Qué recorro?** El arreglo de ventas.
- **¿Qué filtro?** Únicamente las filas donde `cantidad > 0`.
- **¿Qué transformo?** Calculo el subtotal multiplicando `cantidad * precio`.
- **¿Qué acumulo?** La suma total en dinero de todas las ventas válidas.
- **¿Cómo agrupo?** No agrupo, saco un solo valor global con `reduce`.

### `unidadesVendidasM(ventas)`
- **¿Qué recorro?** Las ventas.
- **¿Qué filtro?** Registros con `cantidad > 0`.
- **¿Qué transformo?** Nada, tomo la propiedad `cantidad` de cada objeto.
- **¿Qué acumulo?** La cantidad física de artículos vendidos.
- **¿Cómo agrupo?** No requiere agrupación, es una suma única.

### `ventasPorCiudadM(ventas, ciudad)`
- **¿Qué recorro?** El arreglo de ventas.
- **¿Qué filtro?** Ventas válidas cuya ciudad coincida con la que estoy buscando, ignorando mayúsculas y espacios.
- **¿Qué transformo?** Limpio el nombre de la ciudad con `trim().toLowerCase()`.
- **¿Qué acumulo?** El dinero vendido en esa ciudad puntual.
- **¿Cómo agrupo?** No agrupo varias ciudades; solo filtro por una ciudad específica recibida por parámetro.

### `totalPorCiudad(ventas)`
- **¿Qué recorro?** Las ventas.
- **¿Qué filtro?** Ventas con `cantidad > 0`.
- **¿Qué transformo?** Convierto los nombres de las ciudades a minúsculas limpias para usarlas de clave.
- **¿Qué acumulo?** El dinero de cada venta.
- **¿Cómo agrupo?** En un objeto JavaScript donde cada clave es una ciudad y su valor es la suma acumulada de ventas.

### `unidadesPorProducto(ventas)`
- **¿Qué recorro?** Las ventas.
- **¿Qué filtro?** Las que tengan `cantidad > 0`.
- **¿Qué transformo?** Nada sobre el registro; uso el nombre del producto como propiedad.
- **¿Qué acumulo?** Las unidades vendidas por cada producto.
- **¿Cómo agrupo?** En un objeto con una clave por producto y la suma de unidades como valor.

### `topProductosPorValor(ventas, k)`
- **¿Qué recorro?** Primero las ventas para agrupar, luego las entradas del objeto para ordenar.
- **¿Qué filtro?** Ventas válidas con `cantidad > 0`.
- **¿Qué transformo?** Convierto el objeto acumulador a una lista con `Object.entries` para poder ordenar de mayor a menor.
- **¿Qué acumulo?** El dinero vendido por producto.
- **¿Cómo agrupo?** Por nombre de producto; ordeno el arreglo resultante y recorto con `.slice(0, k)`.

## Notas de clase y prácticas

### 17 de noviembre — Uso del ciclo `while`
Vimos cómo usar el ciclo `while` usando como ejemplo la búsqueda de una canción dentro de una playlist. La conclusión clave fue que el `while` se acomoda mejor cuando no sabemos de antemano cuántas iteraciones se van a necesitar y dependemos de que se cumpla o no una condición, a diferencia del `for`, que encaja directo cuando ya conocemos el tamaño exacto del arreglo.

### 18 de noviembre — Práctica de algoritmos y arreglos
En esta sesión trabajamos dos ejercicios:

1. Búsqueda con `while` (`exercice_while.js`):
Hicimos una búsqueda lineal sobre un arreglo de canciones. Llevé un contador `i = 0` que iba incrementando mientras `i < canciones.length`. Cuando la canción en la posición actual coincidía con la buscada (`canciones[i] == buscada`), metía un `break` para salir del ciclo de inmediato y evitar iteraciones innecesarias sobre el resto de la lista.

2. Manejo de métodos y ordenamiento burbuja (`practice.js`):
Repasamos métodos comunes de arrays: `.push()` para meter al final, `.pop()` para sacar el último, y `.filter()` para quitar un dato específico (en el ejercicio quitamos el 7) sin modificar el arreglo original.
Luego armamos el algoritmo de ordenamiento burbuja con dos ciclos `for`:
- El ciclo de afuera maneja las pasadas necesarias (`numeros.length - 1`).
- El ciclo de adentro compara elementos contiguos (`numeros[i] > numeros[i + 1]`). Para no volver a revisar las posiciones finales que ya quedaron fijas en pasadas anteriores, el límite del ciclo interior se reduce usando `numeros.length - 1 - j`.
- El intercambio se hizo con una variable auxiliar (`let temporal`) para guardar el dato antes de pisarlo.

## Depuración de errores reportados por gerencia

Como el archivo original con los fallos no venía en el repositorio, armé dos casos de prueba en `src/verificarErrores.js` para recrear las condiciones y comprobar que el código actual funcione bien.

### Caso 1: Bogotá aparecía dos veces en el resumen
- **Lo que ocurría:** En el reporte salían dos filas separadas para Bogotá si uno de los registros venía con un espacio al final (`"Bogotá "`) o con diferente uso de mayúsculas.
- **Datos de prueba:** Dos ventas: `{ ciudad: "Bogotá", cantidad: 1, precio: 100 }` y `{ ciudad: "Bogotá ", cantidad: 2, precio: 50 }`.
- **Hipótesis:** Al usar el texto original directo como clave del objeto acumulador, JavaScript interpreta `"Bogotá"` y `"Bogotá "` como propiedades diferentes.
- **Validación:** Ejecuté `totalPorCiudad` con ambas ventas y confirmé con `assert.deepEqual` que agrupara bajo una sola clave: `{ "bogotá": 200 }`.
- **Solución:** Normalicé el texto con `.trim().toLowerCase()` antes de usar la ciudad como clave.

### Caso 2: Ticket promedio entregaba `NaN` en días sin ventas
- **Lo que ocurría:** Si se consultaba una fecha sin transacciones registradas, el ticket promedio arrojaba `NaN`.
- **Datos de prueba:** Un arreglo vacío, simulado con `ventasDelDia(ventas, "1900-01-01")`.
- **Hipótesis:** La función dividía el total vendido entre la cantidad de compras válidas sin comprobar si ese divisor era cero, generando una división `0 / 0`.
- **Validación:** Probé `ticketPromedio([])` y comprobé que retorne `0` y que `Number.isNaN(...)` sea falso.
- **Solución:** Coloqué una guarda al inicio: si `cantidadVentasValidas === 0`, retorna `0` inmediatamente.

## Predicciones teóricas antes de medir

Medí las operaciones contando visitas a elementos y comparaciones lógicas dentro de las funciones instrumentadas. Mi hipótesis era que las tres funciones de análisis tendrían comportamiento lineal O(n): si el tamaño `n` se multiplica por 10, las operaciones deberían subir aproximadamente 10 veces.

| Función | Predicción |
|---|---|
| `totalVendidoInstrumentado` | Hace 1 visita y 1 comparación por venta (`2n` operaciones en total). Al multiplicar `n` por 10, las operaciones aumentan exactamente 10 veces. |
| `ventaMayorInstrumentada` | Visita cada venta y hace al menos una comparación. Si la venta es válida, compara si ya hay un máximo y luego compara los importes. Debe subir unas 10 veces al decuplicar `n`. |
| `totalPorCiudadInstrumentado` | Visita cada venta, valida cantidad y revisa si la clave de ciudad ya existe en el objeto. También espero crecimiento lineal proporcional a `n`. |

## Mediciones reales con diferentes volúmenes

Medí las operaciones con ventas generadas aleatoriamente entre 100 y 100.000 registros:

| n | `primeraVenta` | `totalVendido` | `ventaMayor` | `totalPorCiudad` |
|---:|---:|---:|---:|---:|
| 100 | 1 | 200 | 399 | 300 |
| 1.000 | 1 | 2.000 | 3.999 | 3.000 |
| 10.000 | 1 | 20.000 | 39.999 | 30.000 |
| 100.000 | 1 | 200.000 | 399.999 | 300.000 |

### Clasificación de complejidades
- `primeraVenta` es **O(1)**: Accede directo al índice `[0]`. No le importa si el arreglo tiene 10 o 100.000 registros, siempre hace 1 sola operación.
- `totalVendidoInstrumentado` es **O(n)**: Recorre el arreglo con un ciclo simple. Hace `2n` operaciones exactas.
- `ventaMayorInstrumentada` es **O(n)**: Tiene un solo ciclo. En estos datos dio `4n - 1` operaciones porque revisa la cantidad y actualiza el mayor. Al multiplicar `n` por 10, las operaciones se multiplican por 10.
- `totalPorCiudadInstrumentado` es **O(n)**: Un solo ciclo con costo constante por iteración (`3n` operaciones).

Ninguna de estas funciones tiene ciclos anidados sobre las ventas, lo que descarta que sean cuadráticas O(n²).

## Traza de `clientesRecurrentes` con 5 ventas

Analicé la función de fuerza bruta usando estos clientes: `C01`, `C02`, `C01`, `C03`, `C02`.

| `i` | Parejas comparadas (`j`) | Total comparaciones |
|---:|---|---:|
| 0 | C01 vs C02, C01 vs C01, C01 vs C03, C01 vs C02 | 4 |
| 1 | C02 vs C01, C02 vs C03, C02 vs C02 | 3 |
| 2 | C01 vs C03, C01 vs C02 | 2 |
| 3 | C03 vs C02 | 1 |
| | **Total de comparaciones entre pares** | **10** |

Los clientes identificados como recurrentes son `C01` y `C02`.

La cantidad de comparaciones entre pares para `n` elementos responde a la sumatoria de Gauss:

`(n - 1) + (n - 2) + ... + 1 = n(n - 1) / 2`

Para 5 ventas: `5 × 4 / 2 = 10` comparaciones.

## Comportamiento del tiempo en `clientesRecurrentes`

Al medir los tiempos duplicando el volumen de datos, el tiempo de ejecución se cuadruplica en cada salto. Esto encaja con una complejidad cuadrática **O(n²)**: el ciclo anidado compara cada elemento contra todos los posteriores. Al duplicar `n`, la cantidad de comparaciones sube aproximadamente cuatro veces (`(2n)² = 4n²`).

## Estimación para 100.000 y 1.000.000 de ventas

Con 16.000 ventas la función de fuerza bruta tardó 0,915 segundos en mi equipo. Aplicando la relación cuadrática:
- Para **100.000 ventas**: la proyección matemática da alrededor de 36 a 39 segundos.
- Para **1.000.000 de ventas**: el tiempo calculado sube a cerca de 65 minutos y medio.

Obviamente no dejamos corriendo la prueba de un millón porque bloquearía el proceso más de una hora, lo que demuestra que esta solución no es viable en producción.

## El impacto oculto de `recurrentes.includes`

Dentro del ciclo anidado la función llama a `recurrentes.includes(cliente)`. Como `recurrentes` es un arreglo, `.includes()` hace una búsqueda lineal recorriéndolo desde el principio hasta encontrar el dato o llegar al final. Si la lista de recurrentes crece hasta tamaño `k`, esa comprobación suma operaciones adicionales O(k). En el peor escenario teórico, si casi todos los clientes fueran repetidos, la complejidad combinada podría acercarse a **O(n³)**.

## Explicación para gerencia

El reporte se queda congelado con historiales grandes porque el algoritmo actual toma cada venta y la compara una por una contra todas las demás de la lista para ver si el cliente repite. Y cada vez que encuentra una coincidencia, vuelve a revisar toda la lista de clientes anotados para no duplicarlo. Con 10 o 50 ventas no se nota, pero con miles de transacciones esas comparaciones crecen a millones y el sistema se vuelve insostenible.

## Uso de memoria adicional (espacio auxiliar)

Sin contar el arreglo de entrada `ventas`, evalué la memoria auxiliar que pide cada función:

- **Memoria constante O(1):** `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `primeraVenta` y las versiones instrumentadas. Solo guardan números, referencias o contadores individuales.
- **Memoria lineal O(n):** `totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM` y `ventasDelDia` (porque `.filter()` genera un arreglo nuevo en memoria). `totalPorCiudad` crea un objeto cuyas propiedades crecen según las ciudades. `unidadesPorProducto` y `topProductosPorValor` acumulan productos en objetos y arreglos. `clientesRecurrentes` almacena la lista de repetidos. `generarVentas(n)` construye un arreglo con `n` objetos nuevos.

Aunque `topProductosPorValor` solo devuelva `k` elementos al final, durante el cálculo necesita agrupar todos los productos del arreglo, por lo que su consumo de memoria en el proceso sigue siendo O(n).

## Elección entre versiones de `totalCiudad`

Me quedé con `totalCiudadUnaPasada`. Aunque la versión encadenada con `.map()`, `.filter()` y `.reduce()` se ve moderna, va creando arreglos intermedios en memoria y recorre los datos varias veces. La versión de una pasada con un simple ciclo `for` va directo sumando al acumulador, consume memoria O(1) y no genera basura intermedia.

---

## Reto 9: Clientes recurrentes en tiempo lineal

### Objetivo
Optimizar la detección de clientes recurrentes para que procese hasta 100.000 ventas en tiempo lineal O(n) y en menos de un segundo, eliminando los ciclos anidados y el `.includes()`.

### Casos de prueba considerados
- Lista normal: `["C01", "C02", "C01", "C03", "C02"]` → retorna `["C01", "C02"]`.
- Arreglo vacío: `[]` → retorna `[]`.
- Un solo cliente: `["C01"]` → retorna `[]`.
- Sin repetidos: `["C01", "C02", "C03"]` → retorna `[]`.
- Todos repetidos: `["C01", "C01", "C02", "C02"]` → retorna `["C01", "C02"]`.
- Mismo cliente muchas veces: `["C01", "C01", "C01"]` → retorna `["C01"]` una sola vez.

### Estrategia con Set
Utilicé dos conjuntos con la estructura `Set`:
- `vistos`: guarda los clientes que van apareciendo.
- `recurrentes`: guarda los clientes que aparecen por segunda vez en adelante.

En una sola pasada por el arreglo de ventas:
1. Reviso si el cliente ya está en `vistos`.
2. Si ya está, lo agrego a `recurrentes` (como `Set` no admite duplicados, si el cliente compra 5 veces solo queda guardado una vez).
3. Si no está, lo agrego a `vistos`.
4. Al final devuelvo `[...recurrentes]`.

Como la búsqueda y la inserción en un `Set` operan en tiempo promedio O(1) gracias a su tabla hash interna, todo el proceso corre en **O(n)** de tiempo con **O(n)** de espacio auxiliar.

### Estrategia con Map (`comprasPorCliente`)
Implementé también una variante con `Map` para contar la frecuencia exacta de compras:
1. Recorro las ventas y acumulo el conteo de cada cliente en el mapa.
2. Filtro aquellos clientes cuyo contador sea mayor a 1.
Esta alternativa también tiene complejidad O(n).

### Validación cruzada
Verifiqué que las tres implementaciones (`clientesRecurrentes`, `clientesRecurrentesSet` y `comprasPorCliente`) produjeran el mismo resultado:
- Con las ventas del Día 1: las tres retornan `['C01', 'C02', 'C03']`.
- Con 5.000 ventas generadas: las tres encontraron exactamente los mismos 1.319 clientes recurrentes.

### Tiempos de ejecución medidos

| Cantidad de ventas | Original (fuerza bruta) | Con Set | Con Map |
|---:|---:|---:|---:|
| 1.000 | 5,850 ms | 0,568 ms | 0,471 ms |
| 10.000 | 429,822 ms | 3,302 ms | 2,170 ms |
| 100.000 | No medida | 33,913 ms | 19,000 ms |

Con 100.000 ventas la versión con Map tomó 19 ms y la versión con Set 34 ms. Ambas cumplen sobradamente la meta de bajar de 1 segundo.

### Balance entre tiempo y memoria (Trade-off)
Cambiamos tiempo por espacio: la versión de fuerza bruta no usaba estructuras grandes auxiliares pero tardaba una eternidad por sus comparaciones cuadráticas. Con `Set` y `Map` sacrificamos algo de memoria RAM para guardar las referencias de los clientes a cambio de consultas O(1). Para cualquier escenario real este intercambio es la decisión correcta.

---

## Reto 10: Retos adicionales con Map

### 1. Combo de regalo (`comboRegaloMap`)
Buscamos un par de productos del catálogo que sumen exactamente un valor meta (por ejemplo $87.000).

- **Fuerza bruta (`comboRegalo`):** Recorre todos los pares con dos ciclos anidados. Tiempo O(n²), espacio O(1).
- **Optimizado con Map (`comboRegaloMap`):** Adaptación del problema Two Sum. Recorro el catálogo una sola vez; para cada producto calculo `complemento = valor - producto.precio`. Si el complemento ya está en el Map, retorno el par de inmediato. Si no, guardo el precio en el Map. Tiempo O(n) promedio, espacio O(n).

Traza buscando $87.000:
- Precio 26.000: busca 61.000. No existe en el Map. Guarda 26.000.
- Precio 42.000: busca 45.000. No existe en el Map. Guarda 42.000.
- Precio 45.000: busca 42.000. ¡Lo encuentra!
Retorna: Origen Huila 500 g ($42.000) + Origen Sierra 500 g ($45.000).

Casos comprobados:
- $87.000 → par encontrado.
- $61.000 → par encontrado (Origen Nariño 250 g + Taza de cerámica).
- $50.000 → retorna `null` porque ningún par suma eso.

### 2. Producto estrella por ciudad (`productoEstrellaPorCiudad`)
Agrupa las ventas por ciudad y encuentra cuál fue el producto con mayor cantidad de órdenes en cada una.
- Primer recorrido: llena un `Map` donde cada ciudad apunta a otro `Map` interno con el conteo de cada producto.
- Segundo recorrido: extrae para cada ciudad el producto con mayor frecuencia.
Tiempo: O(n) promedio. Espacio: O(n).

### 3. Primer cliente único (`primerClienteUnico`)
Busca cuál fue el primer cliente que realizó exactamente una compra en todo el registro.
- Primer paso: cuento las apariciones de cada cliente con un `Map`.
- Segundo paso: recorro el arreglo de ventas en su orden original y consulto al mapa. El primero que tenga frecuencia 1 es el elegido (`C04` en los datos del Día 1).
Tiempo: O(n) promedio. Espacio: O(n).

### Tabla de complejidades — Reto 10

| Función | Complejidad Temporal | Complejidad Espacial | Enfoque |
|---|---|---|---|
| `comboRegalo` | O(n²) | O(1) | Fuerza bruta con dos ciclos anidados. |
| `comboRegaloMap` | O(n) promedio | O(n) | Búsqueda de complementos en Map en 1 pasada. |
| `productoEstrellaPorCiudad` | O(n) promedio | O(n) | Conteo anidado en Maps y selección de máximos. |
| `primerClienteUnico` | O(n) promedio | O(n) | Conteo de frecuencias y búsqueda en orden. |

---

## Reto 11: Ventana deslizante y Dos Punteros

### 1. Mejor semana de ventas (Ventana deslizante)
Se busca encontrar los 7 días consecutivos con mayor suma de ventas a lo largo de un historial.

- **Fuerza bruta (`mejorSemanaBruta`):** Por cada posible día de inicio suma los 7 días siguientes desde cero. Requiere `(n - k + 1) * k` sumas. Tiempo: O(n * k), Espacio: O(1).
- **Ventana deslizante (`mejorSemana`):** Suma la primera ventana de 7 días. Luego, para avanzar, le suma el día nuevo que entra a la derecha y le resta el día viejo que sale a la izquierda. Cada avance toma O(1). Tiempo: O(n), Espacio: O(1).

Primeras tres ventanas en septiembre (k = 7):
- Ventana 1 (días 1 al 7): 3.230
- Ventana 2 (días 2 al 8): 3.210
- Ventana 3 (días 3 al 9): 3.090

Resultado del mes de septiembre: mejor racha arrancando el día 24 con un total acumulado de 3.670 (en miles de pesos).

Medición de tiempo con 100.000 días generados:
- Fuerza bruta: 2,248 ms
- Ventana deslizante: 0,520 ms
Ambas arrojaron idéntico resultado numérico y día de inicio, pero la ventana deslizante fue más de 4 veces más rápida.

### 2. Par de productos más cercano al presupuesto (Dos Punteros)
Queremos encontrar dos productos del catálogo cuya suma esté lo más cerca posible de un presupuesto sin pasarse.

Estrategia:
1. Clono y ordeno el catálogo por precio de menor a mayor con `.sort((a, b) => a.precio - b.precio)`: costo **O(n log n)**.
2. Coloco un puntero al inicio (`izquierda = 0`, el más barato) y otro al final (`derecha = length - 1`, el más caro).
3. En cada ciclo calculo `suma = precios[izquierda] + precios[derecha]`:
   - Si `suma <= presupuesto`: es una combinación válida. Si supera la mejor suma guardada hasta el momento, la actualizo. Luego muevo `izquierda++` para intentar acercarme más al presupuesto con un producto más costoso.
   - Si `suma > presupuesto`: nos pasamos, así que muevo `derecha--` para bajar el total.
4. El recorrido de punteros es **O(n)**.

Complejidad total: **O(n log n)** dominada por el ordenamiento inicial, con espacio **O(n)** por la copia ordenada.

Traza buscando la mejor combinación para un presupuesto de $100.000:
Precios ordenados: 18.000, 26.000, 35.000, 42.000, 45.000, 79.000, 95.000, 120.000.

| Izquierda | Derecha | Suma | Condición | Acción |
|---:|---:|---:|---|---|
| 18.000 | 120.000 | 138.000 | Se pasa (> 100k) | Muevo derecha hacia atrás |
| 18.000 | 95.000 | 113.000 | Se pasa (> 100k) | Muevo derecha hacia atrás |
| 18.000 | 79.000 | 97.000 | Válida (<= 100k) | Guardo $97.000 y muevo izquierda |
| 26.000 | 79.000 | 105.000 | Se pasa (> 100k) | Muevo derecha hacia atrás |
| 26.000 | 45.000 | 71.000 | Válida, no supera 97k | Muevo izquierda |
| 35.000 | 45.000 | 80.000 | Válida, no supera 97k | Muevo izquierda |
| 42.000 | 45.000 | 87.000 | Válida, no supera 97k | Muevo izquierda (cruzan punteros) |

Resultado obtenido: Filtros de papel x100 ($18.000) + Origen Huila 1 kg ($79.000) = **$97.000**.

Otras pruebas de presupuesto:
- $140.000 → combinación exacta: Origen Sierra 500 g ($45.000) + Prensa francesa ($95.000) = $140.000.
- $40.000 → retorna `null` porque los dos productos más baratos (18.000 + 26.000 = 44.000) ya superan el presupuesto.

---

## Comparación final de rendimiento v0.1 vs v1.0

Comparé el tiempo de ejecución de la lógica general de reporte entre la versión inicial y la versión optimizada:

| Volumen de ventas | Reporte v0.1 | Reporte v1.0 |
|---:|---:|---:|
| 1.000 ventas | 0,210 ms | 0,176 ms |
| 10.000 ventas | 0,952 ms | 1,548 ms |
| 100.000 ventas | 14,888 ms | 3,925 ms |

En volúmenes pequeños (1.000 a 10.000 ventas) los tiempos son prácticamente instantáneos en ambas versiones y las diferencias suelen ser ruido del recolector de basura o arranque del motor V8. La verdadera ventaja se evidencia al escalar: con 100.000 registros la versión v1.0 es casi 4 veces más rápida, y en operaciones críticas como la detección de clientes recurrentes la mejora pasa de minutos a apenas unos cuantos milisegundos gracias al uso de estructuras basadas en hash.
