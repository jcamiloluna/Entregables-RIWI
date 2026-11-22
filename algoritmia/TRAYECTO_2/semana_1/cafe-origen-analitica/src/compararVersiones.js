
const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador.js");

const {
    totalVendido,
    totalVendidoM,
    ventaMayor,
    totalPorCiudad,
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
} = require("./analitica.js");

const tamanos = [1000, 10000, 100000];

function medir(funcion) {
    const inicio = performance.now();
    funcion();
    return Number((performance.now() - inicio).toFixed(3));
}

const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const contador = { visitas: 0, comparaciones: 0 };

    const tiempoOriginal = medir(() => totalVendido(ventas));
    const tiempoOptimizado = medir(() => totalVendidoM(ventas));

    totalVendidoInstrumentado(ventas, contador);

    resultados.push({
        ventas: n,
        originalMs: tiempoOriginal,
        optimizadoMs: tiempoOptimizado,
        visitas: contador.visitas,
        comparaciones: contador.comparaciones,
    });
}

console.log("\n=== COMPARACIÓN v0.1 vs v1.0 ===");
console.table(resultados);
