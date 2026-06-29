var numeroSecreto = 54;
var numero;
var diferencia;

for (var intento = 1; intento <= 8; intento++) {

    numero = parseInt(prompt("Intento " + intento + " de 8.\nIngrese un número entre 1 y 100:"));

    if (numero == numeroSecreto) {
        alert("¡Felicitaciones! Adivinaste el número secreto.");
        break;
    }

    diferencia = Math.abs(numero - numeroSecreto);

    if (diferencia < 10) {
        alert("¡Caliente!");
    } else {
        alert("Frío");
    }

    if (intento == 8) {
        alert("Se acabaron los intentos. El número secreto era " + numeroSecreto);
    }
}