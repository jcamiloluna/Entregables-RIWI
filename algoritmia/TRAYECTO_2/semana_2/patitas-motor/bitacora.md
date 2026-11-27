## MiniReto 1: nodos enlazados

Cada nodo guarda una atención en `dato` y una referencia al siguiente nodo en `siguiente`. La variable `cabeza` guarda la referencia al primer nodo.

```text
cabeza
  |
  v
[Vacunación | siguiente] ---> [Control de peso | siguiente] ---> [Limpieza dental | null]
```

El recorrido empieza en `cabeza` y avanza siguiendo `siguiente`. Cuando `actual` llega a `null`, no hay más nodos y el ciclo termina.

El costo total del historial es:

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