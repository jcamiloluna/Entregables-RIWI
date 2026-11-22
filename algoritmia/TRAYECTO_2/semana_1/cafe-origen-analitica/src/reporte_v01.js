const datosReales = require("./datos.js");
const { generarVentas } = require("./generador.js");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
} = require("./analitica.js");

const cantidad = process.argv[2];
const ventas = cantidad === undefined
    ? datosReales
    : generarVentas(Number(cantidad));

function pesos(valor) {
    return `$ ${valor.toLocaleString("es-CO")}`;
}

console.log("REPORTE CAFÉ ORIGEN v0.1");
console.log("Total vendido:", pesos(totalVendido(ventas)));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Ticket promedio:", pesos(ticketPromedio(ventas)));

const mayor = ventaMayor(ventas);
console.log(
    "Venta mayor:",
    mayor ? `${mayor.producto} — ${pesos(mayor.cantidad * mayor.precio)}` : "Sin ventas"
);

console.log("Ventas por ciudad:", totalPorCiudad(ventas));
console.log("Unidades por producto:", unidadesPorProducto(ventas));
console.log("Top 3 productos:", topProductosPorValor(ventas, 3));

const fechas = [...new Set(ventas.map(v => v.fecha))].slice(0, 2);

for (const fecha of fechas) {
    const delDia = ventasDelDia(ventas, fecha);
    console.log("Resumen del día:", fecha, {
        registros: delDia.length,
        unidades: unidadesVendidas(delDia),
        total: totalVendido(delDia),
        ticket: ticketPromedio(delDia),
    });
}
