//Solicita al usuario el precio de tres productos, calcula el total de la compra y el IVA (13%). Imprimir el subtotal, el IVA y el total a pagar.

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

rl.question("Escribe el precio del primer producto: ", (precio1) =>{
    let precio1num = parseFloat(precio1);
    rl.question("Escribe el precio del segundo producto: ", (precio2) =>{
        let precio2num = parseFloat(precio2);
        rl.question("Escribe el precio del tercer producto: ", (precio3) =>{
            let precio3num = parseFloat(precio3);
            let subtotal = precio1num + precio2num + precio3num;
            let IVA = subtotal * 0.13;
            let total = subtotal + IVA;
            console.log(`El subtotal es $${subtotal}`);
            console.log(`El IVA es $${IVA}`);
            console.log(`El total es $${total}`);
            rl.close()
        })
    })
})