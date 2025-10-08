//Un conductor anota los litros que gasta en tres viajes. Calcula el promedio de consumo total, imprimir el promedio de consumo.

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

rl.question('Ingrese los litros gastados en el primer viaje: ', (viaje1) => {
    let viaje1num = parseFloat(viaje1);
    rl.question('Ingrese los litros gastados en el segundo viaje: ', (viaje2) => {
        let viaje2num = parseFloat(viaje2);
        rl.question('Ingrese los litros gastados en el tercer viaje: ', (viaje3) => {
            let viaje3num = parseFloat(viaje3);
            let total = viaje1num + viaje2num + viaje3num;
            let promedio = total / 3;
            console.log(`El promedio de consumo es ${promedio}litros`);
            rl.close()
        })
    })
})