const assert = require('node:assert/strict');
const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: '01/06', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 };
const B = { fecha: '02/06', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const C = { fecha: '03/06', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

function estadoHistorial() {
    const historial = registro.obtenerHistorial('Lola');
    if (historial === null) {
        return [];
    }
    return historial.aArreglo().map((item) => item.motivo);
}

function mostrarEstado(paso) {
    console.log(
        `${paso} -> historial: [${estadoHistorial().join(', ')}] | deshacer: ${editor.pilaDeshacer.tamanio()} | rehacer: ${editor.pilaRehacer.tamanio()}`
    );
}

editor.agregar('Lola', A);
assert.deepEqual(estadoHistorial(), ['Vacunación']);
mostrarEstado('1. agregar A   ');

editor.agregar('Lola', B);
assert.deepEqual(estadoHistorial(), ['Vacunación', 'Control de peso']);
mostrarEstado('2. agregar B   ');

editor.eliminar('Lola', (dato) => dato === A);
assert.deepEqual(estadoHistorial(), ['Control de peso']);
mostrarEstado('3. eliminar A  ');

editor.deshacer();
assert.deepEqual(estadoHistorial(), ['Vacunación', 'Control de peso']);
mostrarEstado('4. deshacer    ');

editor.deshacer();
assert.deepEqual(estadoHistorial(), ['Vacunación']);
mostrarEstado('5. deshacer    ');

editor.rehacer();
assert.deepEqual(estadoHistorial(), ['Vacunación', 'Control de peso']);
mostrarEstado('6. rehacer     ');

editor.agregar('Lola', C);
assert.deepEqual(estadoHistorial(), ['Vacunación', 'Control de peso', 'Limpieza dental']);
assert.equal(editor.pilaRehacer.tamanio(), 0);
mostrarEstado('7. agregar C   ');

const resultadoUltimoRehacer = editor.rehacer();
assert.equal(resultadoUltimoRehacer, null);
assert.deepEqual(estadoHistorial(), ['Vacunación', 'Control de peso', 'Limpieza dental']);
mostrarEstado('8. rehacer     ');

console.log('\nTodas las pruebas de Editor, deshacer y rehacer pasaron correctamente.');
