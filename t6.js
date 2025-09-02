let ladoA = +prompt("Ingresa el valor del lado A:");
let ladoB = +prompt("Ingresa el valor del lado B:");

function calcularPerimetro(ladoA, ladoB) {
    return 2 * (ladoA + ladoB);
}

let perimetro = calcularPerimetro(ladoA, ladoB);

document.write(`El perímetro del rectángulo es: ${perimetro}`);


