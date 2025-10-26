// index.js

// Importamos el módulo 'readline', nativo de Node.js, para manejar
// la entrada (input) y salida (output) en la consola (CLI).
const readline = require('readline');

// Creamos la interfaz de lectura y escritura.
const rl = readline.createInterface({
    input: process.stdin,  // Fuente de entrada (teclado)
    output: process.stdout // Fuente de salida (consola)
});

// --- Configuración del Juego y Variables de Estado ---

// 1. Definición del Rango del Número Secreto
const minNum = 1;
const maxNum = 10;

// 2. Generación del Número Secreto (la respuesta a adivinar)
// Math.random() * (RANGO) genera un número entre 0 y RANGO.
// Math.floor(...) lo redondea hacia abajo al entero más cercano.
// Se suma minNum para asegurar que esté dentro del rango [minNum, maxNum].
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// Contador de intentos del jugador.
let intentos = 0;

// Mensaje inicial de bienvenida e instrucciones.
console.log(`\n---------------------------------`);
console.log(`¡Adivina el número! (Rango: ${minNum} a ${maxNum})`);
console.log(`---------------------------------`);


// --- Lógica Principal del Juego (Función Recursiva) ---

function preguntar() {
    // rl.question() pide una entrada al usuario y ejecuta un callback (input)
    rl.question('Escribe tu número: ', (input) => {
        // Convertimos la entrada de texto (string) a un número entero.
        const adivinanza = parseInt(input);

        // --- Manejo de Errores e Intentos ---

        if (Number.isNaN(adivinanza)) {
            // Verifica si la entrada no es un número (ej. si ingresan "hola")
            console.log('⚠️ Ingresa un número válido.');
            preguntar(); // Vuelve a llamar a la función para pedir el número de nuevo.
            return;
        }

        if (adivinanza < minNum || adivinanza > maxNum) {
            // Verifica si el número está fuera del rango permitido.
            console.log(`❌ Ingresa un número dentro del rango ${minNum} a ${maxNum}.`);
            preguntar();
            return;
        }

        // Si la entrada es válida, se incrementa el contador de intentos.
        intentos++;

        // --- Lógica de Comparación ---

        if (adivinanza < answer) {
            // La adivinanza es menor que el número secreto.
            console.log(`⬆️ Apunta más arriba (el número es mayor).`);
            preguntar(); // Continuar el juego.
        } 
        else if (adivinanza > answer) { // CORRECCIÓN: Usar '>' para la lógica de "apuntar más abajo"
            // La adivinanza es mayor que el número secreto.
            console.log(`⬇️ Apunta más abajo (el número es menor).`);
            preguntar(); // Continuar el juego.
        } 
        else {
            // La adivinanza es correcta.
            console.log(`\n🎉 ¡Correcto! Adivinaste el número ${answer}.`);
            console.log(`🏆 Lo has logrado en ${intentos} intentos.`);
            rl.close(); // Finaliza el proceso de lectura, cerrando el programa.
        }
    });
}

// Inicia el ciclo del juego llamando a la función por primera vez.
preguntar();