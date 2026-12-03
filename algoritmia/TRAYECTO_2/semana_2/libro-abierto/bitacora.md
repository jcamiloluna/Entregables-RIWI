# Bitácora de cierre — Libro Abierto v1.0

## MiniReto 9: Merge Sort

Implementé Merge Sort recursivo y estable. Al dividir el arreglo en mitades y mezclar las partes ordenadas, mantiene O(n log n) en el mejor, promedio y peor caso. Se reutiliza para preparar los índices del catálogo.

## MiniReto 10: Quick Sort y el pivote

Implementé Quick Sort con partición en el lugar sobre una copia, índices y pivote de mediana de tres. El laboratorio comprueba el orden del resultado y compara sus tiempos con los algoritmos básicos y Merge Sort. La bitácora de trabajo con la traza de Lomuto y el experimento del pivote está en `../patitas-motor/bitacora.md`.

Quick Sort suele costar O(n log n), pero puede llegar a O(n²) con particiones desbalanceadas. La mediana de tres reduce el riesgo en entradas ya ordenadas, aunque no garantiza eliminar todos los peores casos. No es estable.

## MiniReto 11: Los más prestados y el autocompletar

El ranking Top 10 ordena una copia con Merge Sort por préstamos descendentes. El catálogo ordenado por título permite encontrar el límite inferior del prefijo en O(log n) y recorrer solo las coincidencias hasta el máximo solicitado. Se normalizan mayúsculas y tildes; los casos sin resultados y prefijo vacío también están contemplados.

## MiniReto 12: Lanzamiento e integración

`src/catalogo.js` integra consultas por título, autor e ISBN, Top 10, sugerencias por prefijo y una exhibición ordenada por año. La consulta ISBN usa búsqueda binaria sobre el índice Merge Sort; título y autor usan búsqueda lineal porque pueden devolver varios libros.

`src/laboratorio.js` mide Bubble Sort, Selection Sort, Insertion Sort, Merge Sort y Quick Sort con 1.000 y 10.000 libros; Merge Sort y Quick Sort también se prueban con 100.000. Cada salida se valida antes de informar que la corrida fue correcta. Los conjuntos son deterministas para que las comparaciones entre algoritmos sean reproducibles.

En una ejecución de referencia con Node.js 22, sobre entradas mezcladas determinísticamente, obtuve estos tiempos:

| Algoritmo | 1.000 libros | 10.000 libros | 100.000 libros |
|---|---:|---:|---:|
| Bubble Sort | 9,364 ms | 680,728 ms | No ejecutado |
| Selection Sort | 8,046 ms | 718,337 ms | No ejecutado |
| Insertion Sort | 5,586 ms | 201,471 ms | No ejecutado |
| Merge Sort | 1,732 ms | 5,715 ms | 80,554 ms |
| Quick Sort (mediana de tres) | 1,704 ms | 4,577 ms | 43,018 ms |

En todos los tamaños ejecutados los cinco algoritmos devolvieron datos ordenados. Los básicos se limitan a 10.000 para evitar que sus tiempos cuadráticos hagan demasiado lenta la demostración. Las cifras son una muestra del equipo, no una garantía de tiempo.

El README explica la ejecución, las complejidades, la estabilidad y las decisiones técnicas. La demostración completa se inicia con `node src/catalogo.js`; el laboratorio, con `node src/laboratorio.js`.
