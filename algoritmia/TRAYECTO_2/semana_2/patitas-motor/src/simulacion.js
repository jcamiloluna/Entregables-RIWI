const Recepcion = require('./Recepcion');
const RegistroClinico = require('./RegistroClinico');
const Editor = require('./Editor');

function formatearMinutos(totalMinutos) {
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return `${horas}:${String(minutos).padStart(2, '0')}`;
}

const llegadas = [
    { hora: '8:00', minuto: 480, mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas', tutor: 'Tutor Toby', costo: 45000 },
    { hora: '8:05', minuto: 485, mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel', tutor: 'Tutor Max', costo: 60000 },
    { hora: '8:10', minuto: 490, mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', tutor: 'Tutor Luna', costo: 150000 },
    { hora: '8:20', minuto: 500, mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas', tutor: 'Tutor Simón', costo: 25000 },
    { hora: '8:25', minuto: 505, mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', tutor: 'Tutor Kira', costo: 120000 },
    { hora: '8:40', minuto: 520, mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación', tutor: 'Tutor Nala', costo: 40000 },
    { hora: '9:00', minuto: 540, mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', tutor: 'Tutor Rocky', costo: 180000 }
];

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

console.log('=== Verificación de sala vacía ===');
const intentoVacio = recepcion.llamarSiguiente();
if (intentoVacio === null) {
    console.log('Sala vacía: no hay pacientes esperando en este momento.\n');
}

const reporteAtencion = [];
let indiceLlegada = 0;
let minutoActual = 480;
let consultorioLibreEn = 480;
let sumaEsperaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaEsperaGenerales = 0;
let cantidadGenerales = 0;

while (indiceLlegada < llegadas.length || recepcion.hayPendientes()) {
    while (indiceLlegada < llegadas.length && llegadas[indiceLlegada].minuto === minutoActual) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    if (minutoActual >= consultorioLibreEn && recepcion.hayPendientes()) {
        const paciente = recepcion.llamarSiguiente();
        const espera = minutoActual - paciente.minuto;

        reporteAtencion.push({
            mascota: paciente.mascota,
            tipo: paciente.tipo,
            llegada: paciente.hora,
            atencion: formatearMinutos(minutoActual),
            esperaMin: espera
        });

        if (paciente.tipo === 'Urgencia') {
            sumaEsperaUrgencias += espera;
            cantidadUrgencias++;
        } else {
            sumaEsperaGenerales += espera;
            cantidadGenerales++;
        }

        const atencion = {
            fecha: 'Sábado',
            motivo: paciente.motivo,
            veterinario: 'Turno Mañana',
            costo: paciente.costo
        };

        if (paciente.mascota === 'Nala') {
            console.log('=== Corrección con Editor (deshacer error de digitación) ===');
            editor.agregar('Toby', atencion);
            console.log('Error detectado: se registró la desparasitación de Nala en el historial de Toby.');
            editor.deshacer();
            console.log('Se ejecutó deshacer() sobre Toby y se registró correctamente en Nala.\n');
            editor.agregar('Nala', atencion);
        } else {
            editor.agregar(paciente.mascota, atencion);
        }

        consultorioLibreEn = minutoActual + 20;
    }

    minutoActual++;
}

console.log('=== REPORTE DE ATENCIÓN - MAÑANA DEL SÁBADO (PATITAS v0.2) ===');
console.table(reporteAtencion);

const promedioUrgencias = sumaEsperaUrgencias / cantidadUrgencias;
const promedioGenerales = sumaEsperaGenerales / cantidadGenerales;

console.log(`Espera promedio Urgencias : ${promedioUrgencias.toFixed(2)} min`);
console.log(`Espera promedio Generales : ${promedioGenerales.toFixed(2)} min`);

console.log('\n=== HISTORIALES ACTUALIZADOS ===');
for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(`- ${mascota} (${historial.obtenerTamanio()} atención/es):`);
    historial.recorrer((item) => {
        console.log(`    ${item.fecha} | ${item.motivo} | $ ${item.costo.toLocaleString('es-CO')}`);
    });
}
