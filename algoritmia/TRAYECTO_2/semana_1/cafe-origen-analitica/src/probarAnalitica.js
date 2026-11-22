const ventas = require("./datos.js");
const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente
} = require("./analitica.js");

const unaVenta = [ventas[0]];
const sinVentas = [];
const { generarVentas } = require("./generador.js");

console.log("=== Arreglo completo ===");
console.log("valorVenta (primera venta):", valorVenta(ventas[0]));
console.log("totalVendido:", totalVendido(ventas));
console.log("unidadesVendidas:", unidadesVendidas(ventas));
console.log("ventaMayor:", ventaMayor(ventas));
console.log("ticketPromedio:", ticketPromedio(ventas));
console.log("ventasPorCiudad Medellín:", ventasPorCiudad(ventas, "Medellín"));

console.log("=== Una venta ===");
console.log("valorVenta:", valorVenta(unaVenta[0]));
console.log("totalVendido:", totalVendido(unaVenta));
console.log("unidadesVendidas:", unidadesVendidas(unaVenta));
console.log("ventaMayor:", ventaMayor(unaVenta));
console.log("ticketPromedio:", ticketPromedio(unaVenta));
console.log("ventasPorCiudad Medellín:", ventasPorCiudad(unaVenta, "Medellín"));

console.log("=== Arreglo vacío ===");
console.log("totalVendido:", totalVendido(sinVentas));
console.log("unidadesVendidas:", unidadesVendidas(sinVentas));
console.log("ventaMayor:", ventaMayor(sinVentas));
console.log("ticketPromedio:", ticketPromedio(sinVentas));
console.log("ventasPorCiudad Medellín:", ventasPorCiudad(sinVentas, "Medellín"));

console.log("=== Clientes recurrentes y optimizados ===");
console.log("clientesRecurrentes:", clientesRecurrentes(ventas));
console.log("clientesRecurrentesSet:", clientesRecurrentesSet(ventas));

console.log("=== Pruebas de casos borde ===");

console.log("Arreglo vacío:", clientesRecurrentesSet([]));

console.log(
    "Un solo cliente:",
    clientesRecurrentesSet([{ cliente: "C01" }])
);

console.log(
    "Sin repetidos:",
    clientesRecurrentesSet([
        { cliente: "C01" },
        { cliente: "C02" },
        { cliente: "C03" }
    ])
);

console.log(
    "Todos repetidos:",
    clientesRecurrentesSet([
        { cliente: "C01" },
        { cliente: "C01" },
        { cliente: "C02" },
        { cliente: "C02" }
    ])
);

console.log("=== Comparación de las tres versiones ===");

const original = clientesRecurrentes(ventas).sort();
const conSet = clientesRecurrentesSet(ventas).sort();
const conMap = comprasPorCliente(ventas).sort();

console.log("Original:", original);
console.log("Set:", conSet);
console.log("Map:", conMap);

console.log(
    "¿Las tres devuelven lo mismo?",
    JSON.stringify(original) === JSON.stringify(conSet) &&
    JSON.stringify(conSet) === JSON.stringify(conMap)
);

console.log("=== Comparación con 5.000 ventas ===");

const ventasGeneradas = generarVentas(5000);

const original5000 = clientesRecurrentes(ventasGeneradas).sort();
const set5000 = clientesRecurrentesSet(ventasGeneradas).sort();
const map5000 = comprasPorCliente(ventasGeneradas).sort();

console.log("Cantidad de ventas:", ventasGeneradas.length);
console.log("Clientes recurrentes (Original):", original5000.length);
console.log("Clientes recurrentes (Set):", set5000.length);
console.log("Clientes recurrentes (Map):", map5000.length);

console.log(
    "¿Las tres versiones coinciden?",
    JSON.stringify(original5000) === JSON.stringify(set5000) &&
    JSON.stringify(set5000) === JSON.stringify(map5000)
);