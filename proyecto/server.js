// Importo express porque me permite crear un servidor web de forma sencilla
const express = require('express');

// Importo path para poder manejar rutas de archivos correctamente
const path = require('path');

// Creo la aplicación del servidor
const app = express();

// Indico que la carpeta "views" contiene archivos estáticos como HTML
app.use(express.static('views'));

// Esta ruta se ejecuta cuando el usuario entra a la página principal
app.get('/', (req, res) => {

    // Aquí envío el archivo HTML del formulario
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Esta ruta recibe el dato que el usuario escribió
app.get('/resultado', (req, res) => {

    // Capturo el valor enviado desde el formulario
    const animal = req.query.animal;

    // Devuelvo una respuesta mostrando el animal ingresado
    res.send(`
        <h1>Tu animal favorito es: ${animal}</h1>
        <a href="/">Volver</a>
    `);
});

// Inicio el servidor en el puerto 3000
app.listen(3000, () => {

    // Mensaje para confirmar que el servidor está activo
    console.log('Servidor corriendo en http://localhost:3000');
});