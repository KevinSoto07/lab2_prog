//Solicitar al usuario tres precios de productos, calcula el total y aplica un 10% de descuento si supera los $50.00.

import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingrese el precio del primer producto: ', (precio1) => {
    let precio1num = parseFloat(precio1);  
    rl.question('Ingrese el precio del segundo producto: ', (precio2) => {
        let precio2num = parseFloat(precio2);
        rl.question('Ingrese el precio del tercer producto: ', (precio3) => {
            let precio3num = parseFloat(precio3);  
            let total = precio1num + precio2num + precio3num;
            if (total > 50){
                total = total * 0.9;
                console.log(`El total con el descuento aplicado es $${total}`);
            }else{
                console.log(`El total es $${total}`);
                rl.close()
            }
        })
    })
})