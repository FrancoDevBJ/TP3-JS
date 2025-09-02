function parImpar(numero) {
  
  if (numero % 2 === 0) {
    return "El número " + numero + " es par.";
  } else {
    return "El número " + numero + " es impar.";
  }
}


let miNumero = 7;
let resultado = parImpar(miNumero);
console.log(resultado);


let otroNumero = 10;
let otroResultado = parImpar(otroNumero);
console.log(otroResultado);