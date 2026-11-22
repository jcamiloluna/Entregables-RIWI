const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador.js");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
} = require("./analitica.js");

const tamanos = [1000, 10000, 100000];
const resultados = [];

function medirTiempo(funcion, ventas) {
    const inicio = performance.now();

    const recurrentes = funcion(ventas);

    const fin = performance.now();

    return {
        cantidad: recurrentes.length,
        tiempoMs: Number((fin - inicio).toFixed(3)),
    };
}

for (const n of tamanos) {
    const ventas = generarVentas(n);

    const resultado = {
        ventas: n,
    };

    if (n <= 10000) {
        const original = medirTiempo(clientesRecurrentes, ventas);
        resultado.originalMs = original.tiempoMs;
    } else {
        resultado.originalMs = "No medida";
    }

    const set = medirTiempo(clientesRecurrentesSet, ventas);
    resultado.setMs = set.tiempoMs;

    const map = medirTiempo(comprasPorCliente, ventas);
    resultado.mapMs = map.tiempoMs;

    resultados.push(resultado);
}

console.log("=== Comparación de rendimiento ===");
console.table(resultados);