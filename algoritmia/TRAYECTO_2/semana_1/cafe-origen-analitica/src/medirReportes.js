const { spawnSync } = require("node:child_process");

const tamanos = [10000, 100000];
const versiones = [
    { nombre: "v0.1", archivo: "src/reporte_v01.js" },
    { nombre: "v1.0", archivo: "src/reporte.js" },
];

function ejecutarMedicion(archivo, cantidad) {
    const inicio = process.hrtime.bigint();

    const proceso = spawnSync(
        process.execPath,
        [archivo, String(cantidad)],
        { stdio: "ignore" }
    );

    const fin = process.hrtime.bigint();

    if (proceso.error) throw proceso.error;
    if (proceso.status !== 0) {
        throw new Error(`Falló ${archivo} con ${cantidad} ventas`);
    }

    return Number(fin - inicio) / 1e6;
}

function mediana(valores) {
    const ordenados = [...valores].sort((a, b) => a - b);
    return ordenados[Math.floor(ordenados.length / 2)];
}

const resultados = [];

for (const cantidad of tamanos) {
    for (const version of versiones) {
        // Calentamientos
        ejecutarMedicion(version.archivo, cantidad);
        ejecutarMedicion(version.archivo, cantidad);

        const tiempos = [];

        for (let i = 0; i < 5; i++) {
            tiempos.push(ejecutarMedicion(version.archivo, cantidad));
        }

        resultados.push({
            ventas: cantidad,
            version: version.nombre,
            medianaMs: Number(mediana(tiempos).toFixed(3)),
            muestrasMs: tiempos.map(t => Number(t.toFixed(3))).join(", "),
        });
    }
}

console.log("=== TIEMPO TOTAL DE LOS REPORTES ===");
console.table(resultados);
