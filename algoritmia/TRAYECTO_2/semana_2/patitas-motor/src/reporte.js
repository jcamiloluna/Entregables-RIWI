const RegistroClinico = require('./RegistroClinico');

const registro = new RegistroClinico();

registro.registrarAtencion('Lola (gata)', {
    fecha: '02/02',
    motivo: 'Vacunación anual',
    veterinario: 'Dra. Ríos',
    costo: 85000
});
registro.registrarAtencion('Lola (gata)', {
    fecha: '15/03',
    motivo: 'Control de peso',
    veterinario: 'Dr. Gómez',
    costo: 40000
});
registro.registrarAtencion('Lola (gata)', {
    fecha: '20/05',
    motivo: 'Limpieza dental',
    veterinario: 'Dra. Ríos',
    costo: 150000
});

registro.registrarAtencion('Toby (perro)', {
    fecha: '10/01',
    motivo: 'Consulta por cojera',
    veterinario: 'Dr. Gómez',
    costo: 60000
});
registro.registrarAtencion('Toby (perro)', {
    fecha: '12/01',
    motivo: 'Radiografía de pata',
    veterinario: 'Dr. Gómez',
    costo: 120000
});
registro.registrarAtencion('Toby (perro)', {
    fecha: '05/04',
    motivo: 'Vacunación anual',
    veterinario: 'Dra. Ríos',
    costo: 85000
});

registro.registrarAtencion('Mía (gata)', {
    fecha: '18/02',
    motivo: 'Esterilización',
    veterinario: 'Dra. Ríos',
    costo: 280000
});
registro.registrarAtencion('Mía (gata)', {
    fecha: '25/02',
    motivo: 'Control posquirúrgico',
    veterinario: 'Dra. Ríos',
    costo: 0
});

function formatearPesos(valor) {
    return '$ ' + valor.toLocaleString('es-CO');
}

console.log('===============================================');
console.log('       REPORTE HISTORIALES - PATITAS v0.1      ');
console.log('===============================================\n');

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    let costoTotal = 0;

    console.log(`Mascota: ${mascota}`);
    console.log('-----------------------------------------------');

    historial.recorrer((atencion) => {
        console.log(
            `  ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`
        );
        costoTotal += atencion.costo;
    });

    const vacunacion = historial.buscar((atencion) =>
        atencion.motivo.toLowerCase().includes('vacunación')
    );

    let textoVacunacion = 'sin registro';
    if (vacunacion !== null) {
        textoVacunacion = `${vacunacion.fecha} (${vacunacion.veterinario})`;
    }

    console.log(`Total de atenciones : ${historial.obtenerTamanio()}`);
    console.log(`Costo total         : ${formatearPesos(costoTotal)}`);
    console.log(`Última vacunación   : ${textoVacunacion}`);
    console.log();
}
