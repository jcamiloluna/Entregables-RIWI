// Banco: punto de partida para las prácticas de POO.
// Ejecuta desde la terminal situada en esta carpeta: node practica-banco.js
// Guarda y vuelve a ejecutar el archivo después de cada cambio.
class Cuenta {
    saldo = 0;
    activa = true;

    constructor(titular, numeroCuenta) {
        this.titular = titular;
        this.numeroCuenta = numeroCuenta;
    }
    describir() {
        return `#${this.numeroCuenta} - ${this.titular}: ${this.saldo}`;
    }
    depositar(deposito) {
        if (deposito <= 0) {
            console.log("Error: El deposito debe ser mayor a 0");
        } else {
            this.saldo = this.saldo + deposito;
        }
    }
    retirar(monto) {
        if (monto <= 0) {
            console.log("Error: El monto a retirar debe ser mayor a 0");
        } else if (monto > this.saldo) {
            console.log("No puedes, porque lo que intentas quitar excede de tu saldo.");
        } else {
            this.saldo = this.saldo - monto;
        }
    }
}

const cuentas = [];

function crearCuenta(titular, numeroCuenta) {
    const yaExiste = cuentas.find(cuenta => cuenta.numeroCuenta === numeroCuenta);

    if (yaExiste) {
        console.log(`Error: El número de cuenta ${numeroCuenta} ya existe.`);
        return;
    }
    cuentas.push(new Cuenta(titular, numeroCuenta));
}

function buscarCuenta(numeroCuenta) {
    const cuenta = cuentas.find(cuenta => cuenta.numeroCuenta === numeroCuenta);

    if (!cuenta) {
        console.log(`Error: No existe la cuenta #${numeroCuenta}.`);
    }

    return cuenta;
}

const datosCuentas = [
    ["Ana", 101],
    ["Andres", 102],
    ["Carlos", 103],
    ["Sofia", 104],
    ["Pedro", 105],
];

for (const [titular, numeroCuenta] of datosCuentas) {
    crearCuenta(titular, numeroCuenta);
}

const cuentaAna = buscarCuenta(101);
if (cuentaAna) {
    cuentaAna.saldo = 50000;
}

buscarCuenta(101)?.depositar(10000);
buscarCuenta(101)?.retirar(0);

buscarCuenta(105)?.depositar(0);
buscarCuenta(105)?.retirar(0);

for (const cuenta of cuentas) {
    console.log(cuenta.describir());
}

// Continúa con los ejercicios de la presentación.
