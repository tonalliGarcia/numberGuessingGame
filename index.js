const minNum = 1;
const maxNum = 10;
const answer = Math.floor(Math.random()*(maxNum-minNum+1)) + minNum;
console.log("La respuesta es el número: " + answer);

let intentos=0;
let adivinanza;
let juegoEnCurso = true;

while(juegoEnCurso){
    adivinanza = window.prompt(`Adivina el número entre ${minNum} y ${maxNum}`);
    //Aqui el intento es un String
    console.log(typeof adivinanza, adivinanza);
    //Aqui el intento es un Number
    adivinanza = Number(adivinanza);
    console.log(typeof adivinanza, adivinanza);
    if (isNaN(adivinanza)) {
        window.alert(`Ingrese un número entre ${minNum} y ${maxNum}`);
    }
    else if(adivinanza < minNum || adivinanza > maxNum){
        window.alert(`Ingrese un número valido`);
    }
    else{
        //aqui ya nos aseguramos que se trata de números dentro del rango
        //aqui comienzan a correr los intentos del juego.
        intentos++;
        if (adivinanza < answer) {
            window.alert(`Muy abajo, intentalo de nuevo`);
        }
        else if(adivinanza > answer){
            window.alert(`Muy alto, intentalo de nuevo`);
        }
        else{
            window.alert(`Respuesta correcta :D (${adivinanza}) y solo te ha tomado ${intentos} intentos`);
            juegoEnCurso=false;
        }
    }
}