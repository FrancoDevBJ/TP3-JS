function cadena(palabras) {
    if (palabras === palabras.toUpperCase()){
        return "La cadena está formada solo por mayúsculas.";
    } else if (palabras === palabras.toLowerCase()) {
        return "La cadena está formada solo por minúsculas."
    } else {
        return "La cadena está formada por un mezcla de mayúsculas y minúsculas."
    }
}

let texto1 = "HOLA";
console.log(cadena(texto1));

let texto2 = "hola";
console.log(cadena(texto2));

let texto3 = "Hola Mundo";
console.log(cadena(texto3));