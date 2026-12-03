const janela = document.querySelector('.areaCarrosselMiniaturas');
const carrossel = document.querySelector('.innerCarrossel');
const btnEsq = document.querySelector('.slider.esquerda');
const btnDir = document.querySelector('.slider.direita');

const originais = Array.from(carrossel.children);
const total = originais.length;

// Para o carrossel parecer infinito, colocamos uma cópia de todas as peças
// antes e outra depois das originais: [cópias] [originais] [cópias]
function copiar(item) {
    const copia = item.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    copia.tabIndex = -1;
    return copia;
}
originais.forEach(item => carrossel.appendChild(copiar(item)));
originais.slice().reverse().forEach(item => carrossel.prepend(copiar(item)));

const itens = carrossel.children;
let posicaoAtual = total + 1; // começa com a 2ª peça no meio
let animando = false;

// Desloca o carrossel para que a peça da posição atual fique no centro
function posicionar(comAnimacao) {
    const item = itens[posicaoAtual];
    const deslocamento = janela.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
    carrossel.style.transition = comAnimacao ? 'transform 0.5s ease' : 'none';
    carrossel.style.transform = `translateX(${deslocamento}px)`;
}

// Quando a animação termina numa cópia, voltamos sem animação
// para a peça original equivalente (a troca não aparece na tela)
function corrigirPosicao() {
    if (posicaoAtual >= total * 2) {
        posicaoAtual -= total;
    } else if (posicaoAtual < total) {
        posicaoAtual += total;
    }
    posicionar(false);
    animando = false;
}

function moverPara(direcao) {
    if (animando) return;
    animando = true;
    posicaoAtual += direcao;
    posicionar(true);
}

carrossel.addEventListener('transitionend', evento => {
    if (evento.target === carrossel) corrigirPosicao();
});
btnDir.addEventListener('click', () => moverPara(1));
btnEsq.addEventListener('click', () => moverPara(-1));
window.addEventListener('resize', corrigirPosicao);
window.addEventListener('load', () => posicionar(false));
posicionar(false);
