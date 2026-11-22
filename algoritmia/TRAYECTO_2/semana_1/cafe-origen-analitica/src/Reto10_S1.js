
const assert = require("node:assert/strict");

const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");

const {
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
} = require("./analitica.js");

// 1. Comprobar combos de regalo
console.log("\n=== COMBOS DE REGALO ===");

const combo87 = comboRegaloMap(catalogo, 87000);

assert.equal(combo87[0].precio + combo87[1].precio, 87000);
assert.equal(comboRegalo(catalogo, 87000)[0].precio +
    comboRegalo(catalogo, 87000)[1].precio, 87000);

console.log("87.000:", combo87.map(p => p.producto));

const combo61 = comboRegaloMap(catalogo, 61000);

assert.equal(combo61[0].precio + combo61[1].precio, 61000);

assert.equal(
    comboRegalo(catalogo, 61000)[0].precio +
    comboRegalo(catalogo, 61000)[1].precio,
    61000
);

console.log("61.000:", combo61.map(p => p.producto));
console.log("61.000: sin combinación OK");

assert.equal(comboRegaloMap(catalogo, 50000), null);
assert.equal(comboRegalo(catalogo, 50000), null);
console.log("50.000: sin combinación OK");

// 2. Comprobar producto estrella
console.log("\n=== PRODUCTO ESTRELLA ===");

const estrellas = productoEstrellaPorCiudad(ventas);

console.log(estrellas);

assert.deepEqual(estrellas, {
    Medellín: "Origen Huila 500 g",
    Bogotá: "Origen Nariño 250 g",
    Cali: "Prensa francesa",
    medellín: "Origen Sierra 500 g",
    Pereira: "Origen Huila 500 g",
});

console.log("Productos estrella: OK");

// 3. Comprobar primer cliente único
console.log("\n=== PRIMER CLIENTE ÚNICO ===");

const cliente = primerClienteUnico(ventas);

console.log("Primer cliente que compró una sola vez:", cliente);

assert.equal(cliente, "C04");

console.log("Primer cliente único: OK");

console.log("\n¡TODAS LAS PRUEBAS FUERON SUPERADAS!");
