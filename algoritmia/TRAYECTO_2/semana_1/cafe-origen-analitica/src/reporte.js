
const datosReales = require("./datos.js");
const { generarVentas } = require("./generador.js");
const catalogo = require("./catalogo.js");

const {
    totalVendidoM,
    unidadesVendidasM,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    comboRegaloMap,
    primerClienteUnico,
    mejorSemana,
    parMasCercano,
} = require("./analitica.js");

const cantidad = process.argv[2];

let ventas;

if (cantidad === undefined) {
    ventas = datosReales;
    console.log("Datos utilizados: Día 1");
} else {
    const n = Number(cantidad);

    if (!Number.isInteger(n) || n < 0) {
        console.error("Ingresa una cantidad válida de ventas.");
        process.exit(1);
    }

    ventas = generarVentas(n);
    console.log(`Datos utilizados: ${n.toLocaleString("es-CO")} ventas generadas`);
}

function pesos(valor) {
    return `$ ${valor.toLocaleString("es-CO")}`;
}

function indicador(etiqueta, valor) {
    console.log(`${etiqueta.padEnd(28)} ${valor}`);
}

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

console.log("\n==================================================");
console.log("           REPORTE CAFÉ ORIGEN v1.0");
console.log("==================================================");

console.log("\nRESUMEN GENERAL");
console.log("--------------------------------------------------");

indicador("Total vendido:", pesos(totalVendidoM(ventas)));
indicador("Unidades vendidas:", unidadesVendidasM(ventas));
indicador("Ticket promedio:", pesos(ticketPromedio(ventas)));

const mayor = ventaMayor(ventas);

if (mayor) {
    indicador(
        "Venta más grande:",
        `${mayor.producto} — ${pesos(mayor.cantidad * mayor.precio)}`
    );
} else {
    indicador("Venta más grande:", "Sin ventas");
}

console.log("\nVENTAS POR CIUDAD");
console.log("--------------------------------------------------");

const ciudades = totalPorCiudad(ventas);

console.table(
    Object.entries(ciudades).map(([ciudad, total]) => ({
        Ciudad: ciudad,
        Total: pesos(total),
    }))
);

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.log("--------------------------------------------------");

console.table(
    topProductosPorValor(ventas, 3).map((item, i) => ({
        Puesto: i + 1,
        Producto: item.producto,
        Total: pesos(item.total),
    }))
);

console.log("\nCLIENTES RECURRENTES");
console.log("--------------------------------------------------");

const recurrentes = clientesRecurrentesSet(ventas);
console.log(recurrentes.length ? recurrentes.join(", ") : "Ninguno");

console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
console.log("--------------------------------------------------");

console.table(
    Object.entries(productoEstrellaPorCiudad(ventas)).map(
        ([ciudad, producto]) => ({ Ciudad: ciudad, Producto: producto })
    )
);

console.log("\nCOMBO DE REGALO SUGERIDO");
console.log("--------------------------------------------------");

const combo = comboRegaloMap(catalogo, 87000);

if (combo) {
    console.log(`${combo[0].producto} + ${combo[1].producto}`);
    indicador(
        "Total del combo:",
        pesos(combo[0].precio + combo[1].precio)
    );
} else {
    console.log("No existe una combinación exacta.");
}

console.log("\nCLIENTE PARA CUPÓN");
console.log("--------------------------------------------------");

indicador(
    "Primer cliente con una compra:",
    primerClienteUnico(ventas) || "No encontrado"
);

console.log("\nMEJOR SEMANA DE SEPTIEMBRE");
console.log("--------------------------------------------------");

const semana = mejorSemana(ventasDiarias, 7);

indicador("Total de la semana:", pesos(semana.total * 1000));
indicador("Día de inicio:", semana.diaInicio);

console.log("\nPAR DE PRODUCTOS POR PRESUPUESTO");
console.log("--------------------------------------------------");

const par = parMasCercano(catalogo, 100000);

if (par) {
    console.log(
        par.productos.map(p => p.producto).join(" + ")
    );
    indicador("Total:", pesos(par.total));
} else {
    console.log("No hay combinación disponible.");
}

console.log("\nRESUMEN POR DÍA");
console.log("--------------------------------------------------");

const fechas = [...new Set(ventas.map(v => v.fecha))].slice(0, 2);

for (const fecha of fechas) {
    const delDia = ventasDelDia(ventas, fecha);

    console.log(`\nFecha: ${fecha}`);
    indicador("Registros:", delDia.length);
    indicador("Total vendido:", pesos(totalVendidoM(delDia)));
    indicador("Unidades:", unidadesVendidasM(delDia));
}

console.log("\n==================================================");
console.log("             FIN DEL REPORTE v1.0");
console.log("==================================================");
