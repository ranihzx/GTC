let count = 1;
document.getElementById("radio1").checked = true;

function mostrarImagem(numero) {
    count = numero;
    document.getElementById("radio" + count).checked = true;
}

function proximaImagem() {
    mostrarImagem(count >= 4 ? 1 : count + 1);
}

let temporizador = setInterval(proximaImagem, 4000);

// Quando a pessoa clica numa bolinha, o carrossel continua a partir dali
// e o tempo é reiniciado, para a imagem não trocar logo em seguida.
for (let i = 1; i <= 4; i++) {
    document.getElementById("radio" + i).addEventListener("change", function() {
        count = i;
        clearInterval(temporizador);
        temporizador = setInterval(proximaImagem, 4000);
    });
}
