## Matriz de comparación de modelos para el asistente

Se probaron los mismos tipos de preguntas con los modelos que aparecieron en OpenRouter:

- **LFM3-1.7B (free)** — Liquid AI.
- **flint (free)** — el nombre del modelo tal como apareció en la prueba; no se registró el proveedor/desarrollador.
- **DeepSeek V4.1 Flash 1017** — DeepSeek.

Los nombres se transcriben de la prueba. Conviene confirmar el identificador exacto y el proveedor de *flint* en el historial del playground antes de entregar.

### Criterios, pesos y puntajes

Los pesos priorizan la calidad y, especialmente, que el modelo encaje con el asistente del proyecto. Cada celda muestra **puntaje / aporte ponderado**. El aporte se calcula como `puntaje × peso`.

| Criterio | Peso | LFM3-1.7B | flint | DeepSeek V4.1 Flash 1017 |
|---|---:|---:|---:|---:|
| Calidad y precisión de las respuestas | 20 % | 3 / 0,60 | 2 / 0,40 | 4 / 0,80 |
| Claridad: facilidad para entenderlo | 15 % | 5 / 0,75 | 4 / 0,60 | 4 / 0,60 |
| Tiempo de respuesta observado | 10 % | 3 / 0,30 | 4 / 0,40 | 4 / 0,40 |
| Costo por API y límites de uso | 15 % | N/D | N/D | N/D |
| Privacidad y tratamiento de datos | 10 % | N/D | N/D | N/D |
| Ajuste a las preguntas del asistente | 30 % | 5 / 1,50 | 4 / 1,20 | 4 / 1,20 |
| **Total de pesos** | **100 %** |  |  |  |

**Cómo interpretar los puntajes:** son una evaluación cualitativa de las respuestas compartidas y de la experiencia de uso, no una medición exhaustiva. La prueba indica que LFM3-1.7B tardó más que los otros dos. No se registraron tiempos exactos, así que los puntajes de velocidad son aproximados y flint y DeepSeek quedan empatados.

La precisión se evaluó teniendo en cuenta errores observables en las síntesis:

- **LFM3-1.7B:** respondió de forma coherente y útil, pero confundió la velocidad del sonido: `343 m/s` no equivale a `1,2 km/s`; equivale aproximadamente a `0,343 km/s`. Por ello, su fórmula posterior para calcular la distancia también puede sobreestimarla.
- **flint:** explicó correctamente el cálculo de distancia a partir del tiempo entre relámpago y trueno, pero atribuyó a Margaret Hamilton participación en el desarrollo de FORTRAN, afirmación que requiere corrección/verificación.
- **DeepSeek:** presentó una explicación correcta del desfase entre luz y sonido, una estimación de distancia razonable y una respuesta prudente sobre derechos de autor. Sus afirmaciones legales siguen siendo generales y dependen de la jurisdicción y del contrato.

Los puntajes de claridad y ajuste reflejan también la experiencia personal: LFM3-1.7B pareció coherente, cuestionó las ideas y se sintió como el que mejor se acopla al proyecto de chatbot.

### Costo, límites y privacidad: información pendiente

No se anotaron precios exactos por API, límites de solicitudes ni condiciones de retención de datos para ninguno de los tres modelos. Aunque LFM3-1.7B y flint aparecieron marcados como *free* en el playground, eso no confirma que el uso por API sea gratuito o ilimitado; las opciones gratuitas pueden tener cuotas y restricciones. Tampoco se registró si DeepSeek aparecía con esa misma etiqueta.

Por esa falta de información, costo y privacidad se marcan **N/D** y no se les asigna un puntaje inventado. El subtotal de criterios que sí se pudieron evaluar corresponde al **75 %** del peso total:

| Modelo | Subtotal ponderado conocido | Resultado normalizado sobre los criterios evaluados |
|---|---:|---:|
| LFM3-1.7B | 3,15 de 3,75 | **4,20 / 5** |
| flint | 2,60 de 3,75 | **3,47 / 5** |
| DeepSeek V4.1 Flash 1017 | 3,00 de 3,75 | **4,00 / 5** |

El resultado normalizado se calcula dividiendo el subtotal por `0,75`, la proporción de peso con datos disponibles. Es provisional: investigar los precios y límites de API y las políticas de privacidad podría cambiar la comparación y la decisión final.

Para completar esos dos criterios, antes de conectar el chatbot se deben consultar las páginas oficiales vigentes de cada proveedor: precios y cuotas de API, política de privacidad, retención de mensajes, uso de datos para entrenamiento y opciones de exclusión. No se deben enviar datos personales o historias clínicas reales durante las pruebas.

### Elección para el asistente

**Elegiría LFM3-1.7B para continuar las pruebas del asistente**, aunque su respuesta fue más lenta. En esta comparación obtuvo el mayor resultado provisional (4,20/5) y, sobre todo, fue el que mejor se ajustó a lo que busco para el proyecto: sus respuestas me parecieron coherentes, me hacían cuestionar lo que planteaba y se sentían más adecuadas para la interacción del chatbot.

La elección no significa que sea el más preciso en todos los temas: la conversión incorrecta de velocidad del sonido es un error concreto que debe corregirse y comprobarse. Antes de usarlo con usuarios, verificaría sus respuestas, especialmente las científicas y legales, y probaría su costo, límites y tratamiento de datos con información ficticia. Si la precisión y el tiempo de respuesta resultan más importantes que el ajuste conversacional, DeepSeek sería una alternativa para comparar de nuevo.