//Solicita tres cantidades en dolares y conviértalas a euros usando un tipo de cambio fijo (1 USD = 0.92 EUR), imprimir el total en dólares y el equivalente en euros.

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

rl.question("Ingresa la primer cantidad: ", (cantidad1) => {
    let cantidad1num = parseFloat(cantidad1);
    rl.question("Ingresa la segunda cantidad: ", (cantidad2) =>{
        let cantidad2num = parseFloat(cantidad2);
        rl.question("Ingresa la tercer cantidad: ", (cantidad3) =>{
            let cantidad3num = parseFloat(cantidad3);
            let EUR1 = cantidad1num * 0.92;
            let EUR2 = cantidad2num * 0.92;
            let EUR3 = cantidad3num * 0.92;
            console.log(`La primer cantidad en USD es $${cantidad1} y en EUR es ${EUR1}`);
            console.log(`La segunda cantidad en USD es $${cantidad2} y en EUR es ${EUR2}`);
            console.log(`La primer cantidad en USD es $${cantidad3} y en EUR es ${EUR3}`);
            rl.close();
        })
    })
})