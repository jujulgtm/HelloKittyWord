const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const tabuleiro = document.querySelector('.game-board');
const telaInicio = document.querySelector('.tela-inicio');
const telaFim = document.querySelector('.tela-fim');
const botaoJogar = document.querySelector('#jogar');
const botaoReiniciar = document.querySelector('#reiniciar');
const botaoVoltar = document.querySelector('#voltar-inicio');
const botaoPular = document.querySelector('#pular');

let jogando = false;
let loop;

const jump = () => {
    if (!jogando || mario.classList.contains('jump')) return;
    mario.classList.add('jump');
};

// Libera o próximo pulo assim que a animação termina.
mario.addEventListener('animationend', () => mario.classList.remove('jump'));

function ajustarLargura() {
    tabuleiro.style.setProperty('--largura-tabuleiro', `${tabuleiro.clientWidth}px`);
}
ajustarLargura();
window.addEventListener('resize', ajustarLargura);

// Restaura as imagens e animações para uma nova partida.
function prepararJogo() {
    jogando = false;
    cancelAnimationFrame(loop);
    tabuleiro.classList.add('aguardando');
    mario.classList.remove('jump', 'perdeu');
    mario.removeAttribute('style');
    mario.src = 'assets/sprites/mario.webp';
    pipe.removeAttribute('style');
    telaFim.hidden = true;
    botaoPular.hidden = true;
}

function iniciarJogo() {
    if (jogando) return;
    prepararJogo();
    telaInicio.hidden = true;
    // O navegador aplica o estado parado antes de reiniciar a animação.
    void pipe.offsetWidth;
    tabuleiro.classList.remove('aguardando');
    jogando = true;
    botaoPular.hidden = false;
    tabuleiro.focus({ preventScroll: true });
    ajustarLargura();
    loop = requestAnimationFrame(verificarColisao);
}

// As medidas reais acompanham o tamanho dos sprites em qualquer tela.
function verificarColisao() {
    if (!jogando) return;
    const personagem = mario.getBoundingClientRect();
    const obstaculo = pipe.getBoundingClientRect();
    const margem = personagem.width * 0.15;
    const bateu = personagem.right - margem > obstaculo.left + obstaculo.width * 0.08 &&
        personagem.left + margem < obstaculo.right - obstaculo.width * 0.08 &&
        personagem.bottom - personagem.height * 0.08 > obstaculo.top &&
        personagem.top < obstaculo.bottom;

    if (bateu) {
        const area = tabuleiro.getBoundingClientRect();
        const posicao = obstaculo.left - area.left;
        const altura = area.top + tabuleiro.clientHeight - personagem.bottom;
        pipe.style.animation = 'none';
        pipe.style.left = `${posicao}px`;
        pipe.style.right = 'auto';
        mario.style.animation = 'none';
        mario.style.bottom = `${altura}px`;
        mario.src = 'assets/sprites/game-over.png';
        mario.classList.add('perdeu');
        jogando = false;
        cancelAnimationFrame(loop);
        tabuleiro.classList.add('aguardando');
        botaoPular.hidden = true;
        telaFim.hidden = false;
        botaoReiniciar.focus({ preventScroll: true });
    } else {
        loop = requestAnimationFrame(verificarColisao);
    }
}

function voltarInicio() {
    prepararJogo();
    telaInicio.hidden = false;
    botaoJogar.focus({ preventScroll: true });
}

botaoJogar.addEventListener('click', iniciarJogo);
botaoReiniciar.addEventListener('click', iniciarJogo);
botaoVoltar.addEventListener('click', voltarInicio);
botaoPular.addEventListener('pointerdown', jump);
// O clique por teclado ou tecnologia assistiva também funciona.
botaoPular.addEventListener('click', (evento) => {
    if (evento.detail === 0) jump();
});
// Um toque na área do jogo também faz a personagem pular.
tabuleiro.addEventListener('pointerdown', jump);
document.addEventListener('keydown', (evento) => {
    if (jogando && (evento.code === 'Space' || evento.code === 'ArrowUp')) {
        evento.preventDefault();
        jump();
    }
});
