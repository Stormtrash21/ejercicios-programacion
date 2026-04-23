"use strict";

/*
    Importo express porque me permite crear un servidor web de forma sencilla
    y manejar rutas HTTP sin necesidad de configuraciones complejas.
*/
const express = require('express');

/*
    Importo path para manejar rutas de archivos correctamente,
    evitando errores dependiendo del sistema operativo.
*/
const path = require('path');

/*
    Creo la aplicación del servidor con express.
    Aquí es donde configuro todas las rutas y funcionalidades.
*/
const app = express();

/*
    Indico que la carpeta "views" contiene archivos estáticos.
    Esto permite acceder a HTML, CSS o imágenes directamente.
*/
app.use(express.static('views'));

/*
    Ruta principal del proyecto.
    Aquí se carga el formulario inicial del ejercicio.
*/
app.get('/', (req, res) => {

    // Envío el archivo HTML principal del formulario
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

/*
    Ruta que recibe los datos enviados desde el formulario.
    Aquí se procesa el animal ingresado por el usuario.
*/
app.get('/resultado', (req, res) => {

    // Capturo el dato enviado desde el input del formulario
    const animal = req.query.animal;

    /*
        Respuesta HTML mejorada con diseño visual.
        Aquí muestro el resultado de forma más estética.
    */
    res.send(`
        <html>
        <head>
            <title>Resultado</title>

            <style>
                body {
                    font-family: Arial;
                    background: linear-gradient(135deg, #74ebd5, #acb6e5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }

                .card {
                    background: white;
                    padding: 40px;
                    border-radius: 15px;
                    box-shadow: 0px 10px 25px rgba(0,0,0,0.2);
                    text-align: center;
                    width: 350px;
                }

                h1 {
                    color: #333;
                }

                h2 {
                    color: #4facfe;
                    font-size: 28px;
                }

                a {
                    display: inline-block;
                    margin-top: 20px;
                    text-decoration: none;
                    background: #4facfe;
                    color: white;
                    padding: 10px 20px;
                    border-radius: 25px;
                    transition: 0.3s;
                }

                a:hover {
                    background: #00c6ff;
                    transform: scale(1.05);
                }
            </style>

        </head>

        <body>

            <div class="card">

                <!-- Título del resultado -->
                <h1>🐾 Resultado</h1>

                <!-- Muestro el animal ingresado por el usuario -->
                <h2>${animal}</h2>

                <!-- Botón para volver al formulario -->
                <a href="/">⬅ Volver</a>

            </div>

        </body>
        </html>
    `);
});

/*
    Inicio el servidor en el puerto 3000.
    Esto permite que la aplicación sea accesible desde el navegador.
*/
app.listen(3000, () => {

    console.log('Servidor corriendo en http://localhost:3000');
});