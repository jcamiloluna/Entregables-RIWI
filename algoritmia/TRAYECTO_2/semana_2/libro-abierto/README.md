# Libro Abierto v1.0

## Descripción

Catálogo de demostración para una red de bibliotecas. Permite buscar libros por título y autor, consultar ISBN con búsqueda binaria, ver los diez títulos más prestados, obtener sugerencias por prefijo y consultar una exhibición ordenada cronológicamente.

El proyecto está escrito en JavaScript básico para Node.js y no requiere dependencias externas.

## Ejecución

Desde esta carpeta:

```bash
node src/catalogo.js
```

El comando muestra las consultas por título, autor e ISBN, el Top 10, tres ejemplos de autocompletar y los libros de la exhibición por año.

Para ejecutar el laboratorio de rendimiento:

```bash
node src/laboratorio.js
```

El laboratorio usa conjuntos deterministas de 1.000, 10.000 y 100.000 libros. Los algoritmos cuadráticos se ejecutan hasta 10.000; Merge Sort y Quick Sort también se prueban con 100.000. Cada resultado se valida comprobando que quedó ordenado.

### Medición de referencia

Una ejecución con Node.js 22 en este equipo produjo los siguientes tiempos. Los datos se mezclan de forma determinista antes de ordenar; los tiempos son orientativos y pueden variar según el equipo.

| Algoritmo | 1.000 libros | 10.000 libros | 100.000 libros |
|---|---:|---:|---:|
| Bubble Sort | 9,364 ms | 680,728 ms | No se ejecuta |
| Selection Sort | 8,046 ms | 718,337 ms | No se ejecuta |
| Insertion Sort | 5,586 ms | 201,471 ms | No se ejecuta |
| Merge Sort | 1,732 ms | 5,715 ms | 80,554 ms |
| Quick Sort (mediana de tres) | 1,704 ms | 4,577 ms | 43,018 ms |

En esta muestra, Merge Sort y Quick Sort escalaron mucho mejor al crecer el catálogo. Las mediciones no sustituyen el análisis Big O y cada corrida vuelve a medir para que se pueda observar el comportamiento en el equipo local.

Pruebas de funcionalidad:

```bash
node pruebas/catalogoPrueba.js
```

## Algoritmos y uso en el catálogo

| Algoritmo | Mejor caso | Promedio | Peor caso | Estabilidad | Uso en Libro Abierto |
|---|---:|---:|---:|---|---|
| Bubble Sort optimizado | O(n) | O(n²) | O(n²) | Estable | Referencia didáctica del laboratorio; no se usa para preparar el catálogo |
| Selection Sort | O(n²) | O(n²) | O(n²) | No estable | Referencia didáctica del laboratorio |
| Insertion Sort | O(n) | O(n²) | O(n²) | Estable | Referencia didáctica del laboratorio |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | Estable | Índices por ISBN y título, Top 10 y exhibición |
| Quick Sort con mediana de tres | O(n log n) | O(n log n) | O(n²) | No estable | Alternativa de bajo uso de memoria, evaluada en el laboratorio |

Merge Sort necesita O(n) memoria auxiliar para combinar las mitades. Quick Sort particiona una copia en el lugar y usa O(log n) de pila normalmente; la mediana de tres reduce el riesgo de particiones muy desbalanceadas, pero no elimina el peor caso O(n²).

## Decisiones técnicas

1. **Elegir la búsqueda según la consulta:** título y autor se buscan de forma lineal porque pueden coincidir varios registros; el ISBN es único, así que se usa búsqueda binaria sobre una copia ordenada. Mantener el índice listo cuesta O(n log n) al cargar y cada consulta por ISBN cuesta O(log n).
2. **Ordenar de forma predecible y estable:** se usa Merge Sort para preparar las copias por ISBN y título. El ordenamiento cuesta O(n log n), conserva el orden de elementos empatados y deja el arreglo original intacto.
3. **Usar ordenamiento parcial solo cuando convenga:** el Top 10 se obtiene ordenando por préstamos con Merge Sort. Para un k pequeño frente a un catálogo enorme, una selección parcial O(k·n) puede ser una alternativa; si k crece, el ordenamiento completo O(n log n) suele ser mejor. Quick Sort con mediana de tres queda como alternativa cuando se prioriza reducir memoria auxiliar, teniendo presente su peor caso.

## Estructura

```text
libro-abierto/
├── README.md
├── bitacora.md
├── pruebas/
│   └── catalogoPrueba.js
└── src/
    ├── algoritmos.js
    ├── catalogo.js
    ├── datos.js
    └── laboratorio.js
```
