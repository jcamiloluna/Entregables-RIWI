
const { performance } = require("node:perf_hooks");
const assert = require("node:assert/strict");

const {
    mejorSemanaBruta,
    mejorSemana,
} = require("./analitica.js");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

// Comprobar septiembre
console.log("=== SEPTIEMBRE ===");

const fuerzaBruta = mejorSemanaBruta(ventasDiarias, 7);
const optimizada = mejorSemana(ventasDiarias, 7);

console.log("Fuerza bruta:", fuerzaBruta);
console.log("Ventana deslizante:", optimizada);

assert.deepEqual(fuerzaBruta, optimizada);

// Comprobar las 3 primeras ventanas
console.log("\n=== PRIMERAS TRES VENTANAS ===");

for (let i = 0; i < 3; i++) {
    const total = ventasDiarias
        .slice(i, i + 7)
        .reduce((suma, dia) => suma + dia, 0);

    console.log(`Ventana ${i + 1}: ${total}`);
}

// Generar 100.000 días aleatorios
const diasAleatorios = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000) + 1
);

console.log("\n=== 100.000 DÍAS ===");

function medir(funcion, datos, k) {
    const inicio = performance.now();
    const resultado = funcion(datos, k);
    const fin = performance.now();

    return {
        resultado,
        tiempo: Number((fin - inicio).toFixed(3))
    };
}

const pruebaBruta = medir(mejorSemanaBruta, diasAleatorios, 7);
const pruebaOptimizada = medir(mejorSemana, diasAleatorios, 7);

assert.deepEqual(
    pruebaBruta.resultado,
    pruebaOptimizada.resultado
);

console.log("Fuerza bruta:", pruebaBruta);
console.log("Optimizada:", pruebaOptimizada);
console.log("¡Ambas versiones coinciden!");

const { parMasCercano } = require("./analitica.js");
const catalogo = require("./catalogo.js");

console.log("\n=== PRESUPUESTO ===");

const resultado = parMasCercano(catalogo, 87000);

console.log(resultado);

assert.ok(resultado.total <= 87000);
assert.equal(resultado.productos.length, 2);

console.log("¡Dos productos encontrados correctamente!");

console.log("\n=== OTROS PRESUPUESTOS ===");

for (const presupuesto of [100000, 140000, 40000]) {
    const resultado = parMasCercano(catalogo, presupuesto);

    console.log(`Presupuesto: ${presupuesto}`, resultado);
}

