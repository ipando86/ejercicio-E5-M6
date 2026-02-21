const express = require('express');

const app = express();

// 1. Importa Yargs
const yargs = require('yargs');

// 2. Define el comando 'crear'
yargs.command({
    command: 'crear',
    describe: 'Crea una nueva tarea',
    
    // 3. Configura la Opción --titulo
    builder: {
        titulo: {
            describe: 'El título de la tarea',
            demandOption: true, // Hace que la opción sea obligatoria
            type: 'string'      // Especifica que el valor debe ser texto
        }
    },
    
    // 4. Implementa el handler con try/catch
    handler: (argv) => {
        try {
            // Lógica feliz: Asumimos que todo va bien
            console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
            
        } catch (error) {
            // Manejo de errores: Captura errores inesperados de ejecución
            console.error('Ha ocurrido un error inesperado.', error.message);
        }
    }
})
// 5. Finaliza la Configuración para procesar los argumentos
.parse();


app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});