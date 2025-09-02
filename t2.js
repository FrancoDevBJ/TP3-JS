//T2
let ciudades = [];
let ciudad = prompt("Ingrese el nombre de una ciudad (Cancelar para finalizar)")

while(ciudad !== null){
    ciudades.push(ciudad)
    ciudad = prompt("Ingrese el nombre de otra ciudad (cancelar para finalizar)");
}

console.log(ciudades);

document.write(`<p>La cantidad de ciudades ingresadas es: ${ciudades.length}</p>`);

document.write(`<p>El elemento en la primera posición es: ${ciudades[0]}</p>`)
document.write(`<p>El elemento en la tercera posición es: ${ciudades[2]}</p>`)
document.write(`<p>El elemento en la última posición es: ${ciudades[ciudades.length - 1]}</p>`)

ciudades.map(ciudad => document.write(`<p>Ciudad: ${ciudad}</p>`));

ciudades.push("Paris");

document.write("<p>Se agregó Paris</p>");
ciudades.map(ciudad => document.write(`<p>Ciudad: ${ciudad}</p>`));

document.write(`<p>El elemento en la segunda posición es: ${ciudades[1]}</p>`);

ciudades.splice(1,1,"Barcelona");

document.write("<p>Se agregó Barcelona en la segunda posición</p>");
ciudades.map(ciudad => document.write(`<p>Ciudad: ${ciudad}</p>`));
