"use strict";
// Enum para géneros de películas
// Se usa para mantener categorías fijas y evitar errores al escribir
var Genero;
(function (Genero) {
    Genero["Accion"] = "Acci\u00F3n";
    Genero["Comedia"] = "Comedia";
    Genero["Drama"] = "Drama";
    Genero["Terror"] = "Terror";
})(Genero || (Genero = {}));
// Enum para países de origen
// Permite organizar de dónde proviene cada película
var Pais;
(function (Pais) {
    Pais["USA"] = "Estados Unidos";
    Pais["Espana"] = "Espa\u00F1a";
    Pais["Mexico"] = "M\u00E9xico";
    Pais["Japon"] = "Jap\u00F3n";
})(Pais || (Pais = {}));
// ===============================
// CREACIÓN DE PELÍCULAS
// ===============================
// Primera película
let pelicula1 = {
    nombre: "Avengers: Endgame",
    genero: Genero.Accion,
    pais: Pais.USA
};
// Segunda película
let pelicula2 = {
    nombre: "Spider-Man: No Way Home",
    genero: Genero.Accion,
    pais: Pais.USA
};
// Tercera película
let pelicula3 = {
    nombre: "El Laberinto del Fauno",
    genero: Genero.Drama,
    pais: Pais.Mexico
};
// Cuarta película
let pelicula4 = {
    nombre: "Parasite",
    genero: Genero.Drama,
    pais: Pais.Japon
};
// ===============================
// MOSTRAR INFORMACIÓN
// ===============================
console.log("===== LISTA DE PELÍCULAS =====");
console.log("\n--- Película 1 ---");
console.log("Nombre:", pelicula1.nombre);
console.log("Género:", pelicula1.genero);
console.log("País:", pelicula1.pais);
console.log("\n--- Película 2 ---");
console.log("Nombre:", pelicula2.nombre);
console.log("Género:", pelicula2.genero);
console.log("País:", pelicula2.pais);
console.log("\n--- Película 3 ---");
console.log("Nombre:", pelicula3.nombre);
console.log("Género:", pelicula3.genero);
console.log("País:", pelicula3.pais);
console.log("\n--- Película 4 ---");
console.log("Nombre:", pelicula4.nombre);
console.log("Género:", pelicula4.genero);
console.log("País:", pelicula4.pais);
