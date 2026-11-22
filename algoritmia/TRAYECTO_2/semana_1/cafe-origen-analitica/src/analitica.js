function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function unidadesVendidas(ventas) {
    let totalUnidades = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            totalUnidades += venta.cantidad;
        }
    }

    return totalUnidades;
}

function ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
                mayor = venta;
            }
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let cantidadVentasValidas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            cantidadVentasValidas++;
        }
    }

    if (cantidadVentasValidas === 0) {
        return 0;
    }

    return total / cantidadVentasValidas;
}

function ventasPorCiudad(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada && venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM(ventas) {
    return ventas
        .filter((venta) => venta.cantidad > 0)
        .reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventas
        .filter((venta) => venta.cantidad > 0)
        .reduce((total, venta) => total + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .filter((venta) => {
            const ciudadVenta = venta.ciudad.trim().toLowerCase();
            return ciudadVenta === ciudadBuscada && venta.cantidad > 0;
        })
        .reduce((total, venta) => total + valorVenta(venta), 0);
}

function totalPorCiudad(ventas) {
    return ventas
        .filter((venta) => venta.cantidad > 0)
        .reduce((totales, venta) => {
            const ciudad = venta.ciudad.trim().toLowerCase();
            totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
            return totales;
        }, {});
}

function unidadesPorProducto(ventas) {
    return ventas
        .filter((venta) => venta.cantidad > 0)
        .reduce((unidades, venta) => {
            const producto = venta.producto;
            unidades[producto] = (unidades[producto] || 0) + venta.cantidad;
            return unidades;
        }, {});
}

function topProductosPorValor(ventas, k) {
    const totalesPorProducto = ventas
        .filter((venta) => venta.cantidad > 0)
        .reduce((totales, venta) => {
            const producto = venta.producto;
            totales[producto] =
                (totales[producto] || 0) + valorVenta(venta);

            return totales;
        }, {});

    return Object.entries(totalesPorProducto)
        .map(([producto, total]) => ({ producto, total }))
        .sort((a, b) => b.total - a.total)
        .slice(0, k);
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter((venta) => venta.fecha === fecha);
}

function totalVendidoInstrumentado(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.visitas++;

        contador.comparaciones++;
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function ventaMayorInstrumentada(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.visitas++;

        contador.comparaciones++;
        if (venta.cantidad > 0) {
            contador.comparaciones++;

            if (mayor === null) {
                mayor = venta;
            } else {
                contador.comparaciones++;

                if (valorVenta(venta) > valorVenta(mayor)) {
                    mayor = venta;
                }
            }
        }
    }

    return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador) {
    const totales = {};

    for (const venta of ventas) {
        contador.visitas++;

        contador.comparaciones++;
        if (venta.cantidad > 0) {
            const ciudad = venta.ciudad.trim().toLowerCase();

            contador.comparaciones++;
            if (!Object.prototype.hasOwnProperty.call(totales, ciudad)) {
                totales[ciudad] = 0;
            }

            totales[ciudad] += valorVenta(venta);
        }
    }

    return totales;
}

function primeraVenta(ventas) {
    return ventas[0];
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .map((venta) => ({
            ...venta,
            ciudad: venta.ciudad.trim().toLowerCase(),
        }))
        .filter(
            (venta) =>
                venta.ciudad === ciudadBuscada && venta.cantidad > 0
        )
        .map((venta) => venta.cantidad * venta.precio)
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada && venta.cantidad > 0) {
            total += venta.cantidad * venta.precio;
        }
    }

    return total;
}

function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;

        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto];
        }

        vistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const frecuencias = new Map();

    // Primer recorrido: contar productos por ciudad
    for (const venta of ventas) {
        const ciudad = venta.ciudad;
        const producto = venta.producto;

        if (!frecuencias.has(ciudad)) {
            frecuencias.set(ciudad, new Map());
        }

        const productos = frecuencias.get(ciudad);

        productos.set(
            producto,
            (productos.get(producto) || 0) + 1
        );
    }

    // Buscar el producto más vendido de cada ciudad
    const resultado = {};

    for (const [ciudad, productos] of frecuencias) {
        let productoEstrella = null;
        let mayorFrecuencia = 0;

        for (const [producto, cantidad] of productos) {
            if (cantidad > mayorFrecuencia) {
                mayorFrecuencia = cantidad;
                productoEstrella = producto;
            }
        }

        resultado[ciudad] = productoEstrella;
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const frecuencias = new Map();

    // Primer recorrido: contar compras por cliente
    for (const venta of ventas) {
        const cliente = venta.cliente;

        frecuencias.set(
            cliente,
            (frecuencias.get(cliente) || 0) + 1
        );
    }

    // Segundo recorrido: encontrar el primero que compró una sola vez
    for (const venta of ventas) {
        if (frecuencias.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    let mejorTotal = 0;
    let mejorInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            mejorInicio = i;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };
}

function mejorSemana(dias, k) {
    let total = 0;

    // Calcular la primera ventana
    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mejorTotal = total;
    let mejorInicio = 0;

    // Deslizar la ventana
    for (let i = k; i < dias.length; i++) {
        total += dias[i] - dias[i - k];

        if (total > mejorTotal) {
            mejorTotal = total;
            mejorInicio = i - k + 1;
        }
    }

    return {
        total: mejorTotal,
        diaInicio: mejorInicio + 1
    };
}


function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort(
        (a, b) => a.precio - b.precio
    );

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorPar = null;
    let mejorTotal = 0;

    while (izquierda < derecha) {
        const total =
            ordenados[izquierda].precio +
            ordenados[derecha].precio;

        if (total <= presupuesto) {
            if (total > mejorTotal) {
                mejorTotal = total;
                mejorPar = [
                    ordenados[izquierda],
                    ordenados[derecha]
                ];
            }

            izquierda++;
        } else {
            derecha--;
        }
    }

    if (mejorPar === null) {
        return null;
    }

    return {
        productos: mejorPar,
        total: mejorTotal
    };
}


module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
    primeraVenta,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};