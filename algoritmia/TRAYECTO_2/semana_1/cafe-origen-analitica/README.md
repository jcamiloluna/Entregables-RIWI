# Café Origen — Motor de analítica de ventas v1.0

## Descripción

Café Origen es un proyecto desarrollado en JavaScript y Node.js para analizar información de ventas de un negocio de café.

El sistema procesa datos reales o ventas generadas automáticamente y presenta un reporte en consola con indicadores comerciales, agrupaciones, frecuencias y recomendaciones.

La versión 1.0 integra algoritmos optimizados y estructuras de datos como `Set` y `Map`, además de técnicas como ventana deslizante y dos punteros.

## Requisitos

- Node.js instalado.
- Terminal o consola.
- Proyecto descargado o clonado.

## Cómo ejecutar el proyecto

Desde la carpeta raíz:

**1. Reporte con los datos reales del Día 1**

```bash
node src/reporte.js
```

**2. Reporte con 10.000 ventas generadas**

```bash
node src/reporte.js 10000
```

**3. Reporte con 100.000 ventas generadas**

```bash
node src/reporte.js 100000
```

Puedes cambiar el número para generar otra cantidad de ventas.

## ¿Qué preguntas responde?

El reporte permite consultar:

- ¿Cuánto dinero se vendió en total?
- ¿Cuántas unidades se vendieron?
- ¿Cuál fue el ticket promedio?
- ¿Cuál fue la venta individual de mayor valor?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuáles son los tres productos que más dinero generaron?
- ¿Qué clientes realizaron compras recurrentes?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué dos productos pueden formar un combo de regalo de $87.000?
- ¿Cuál es el primer cliente que puede recibir un cupón por compra única?
- ¿Cuál fue la mejor semana de ventas de septiembre?
- ¿Qué dos productos se acercan más a un presupuesto sin superarlo?

## Funcionalidades principales

| Funcionalidad | Estrategia utilizada |
|---|---|
| Indicadores generales | Recorridos y acumuladores |
| Agrupación por ciudad | Acumulación en objetos |
| Clientes recurrentes | `Set` y `Map` |
| Combo de regalo | Búsqueda de complementos con `Map` |
| Producto estrella | Mapas anidados y conteo de frecuencias |
| Primer cliente único | Conteo de frecuencias con `Map` |
| Mejor semana | Ventana deslizante |
| Presupuesto de productos | Ordenamiento y dos punteros |

## Estructura del proyecto

```text
cafe-origen-analitica/
│
├── src/
│   ├── analitica.js
│   ├── catalogo.js
│   ├── compararVersiones.js
│   ├── datos.js
│   ├── explorar.js
│   ├── generador.js
│   ├── medir.js
│   ├── medirRecurrentes.js
│   ├── medirReportes.js
│   ├── probarAnalitica.js
│   ├── reporte.js
│   ├── Reto10_S1.js
│   ├── Reto11_S1.js
│   ├── verificar.js
│   └── verificarErrores.js
│
├── bitacora.md
├── README.md
└── RENDIMIENTO.md
```

### Archivos principales

- `analitica.js`: contiene las funciones de cálculo, agrupación y optimización.
- `datos.js`: contiene las ventas reales del ejercicio.
- `catalogo.js`: contiene los productos y sus precios.
- `generador.js`: genera ventas aleatorias según la cantidad solicitada.
- `reporte.js`: integra las funciones y presenta el reporte final.
- `compararVersiones.js`: compara versiones de algoritmos.
- `medir.js`, `medirRecurrentes.js` y `medirReportes.js`: realizan mediciones de rendimiento.
- `verificar.js` y `verificarErrores.js`: ejecutan comprobaciones.
- `Reto10_S1.js` y `Reto11_S1.js`: contienen pruebas de los retos correspondientes.
- `bitacora.md`: registra el proceso de aprendizaje y resolución de los retos.
- `RENDIMIENTO.md`: documenta las complejidades y mediciones.

## Rendimiento y optimización

Durante el desarrollo se compararon soluciones de fuerza bruta con alternativas optimizadas.

Se aplicaron estructuras `Set` y `Map` para reducir búsquedas repetidas, ventana deslizante para reutilizar cálculos y dos punteros para encontrar combinaciones de productos.

Las mediciones y el análisis de complejidad se encuentran en `RENDIMIENTO.md`.

## Criterios de los datos

- Se consideran válidas las ventas con `cantidad > 0`.
- Las ciudades se normalizan para evitar duplicados por mayúsculas o espacios.
- El reporte puede ejecutarse con los datos reales o con datos generados.
- Las ventas generadas son aleatorias, por lo que sus resultados pueden cambiar entre ejecuciones.

## Versión

**Café Origen — Analítica de ventas v1.0**

Proyecto desarrollado como parte de los retos de algoritmia de la semana.