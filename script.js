import { perguntas, tiposRespostas } from './perguntas.js';

const telaMissao = document.querySelector('.tela-missao');
const btnEntrar = document.querySelector('.btn-entrar');

const telaInicial = document.querySelector('.tela-inicial');
const btnIniciar = document.querySelector('.btn-iniciar');

const caixaPerguntas = document.querySelector('.caixa-perguntas');
const caixaAlternativas = document.querySelector('.caixa-alternativas');

const caixaResultado = document.querySelector('.caixa-resultado');
const textoResultado = document.querySelector('.texto-resultado');
const graficoCanvas = document.getElementById('graficoDashboard');
const btnNovamente = document.querySelector('.btn-novamente');

const confeteCanvas = document.getElementById('confete');
const ctxConfete = confeteCanvas.getContext('2d');

let larguraConfete, alturaConfete;
let confetes = [];

let indiceAtual = 0;
let pontuacoes = { eticas: 0, desafiadoras: 0 };
let respostasSelecionadas = [];

btnEntrar.addEventListener('click', () => {
  telaMissao.classList.remove('mostrar');
  telaInicial.classList.add('mostrar');
  telaInicial.classList.add('fade-in');
});

btnIniciar.addEventListener('click', () => {
  telaInicial.classList.remove('mostrar');
  telaInicial.classList.remove('fade-in');
  iniciaJogo();
});

btnNovamente.addEventListener('click', () => {
  location.reload();
});

function iniciaJogo() {
  indiceAtual = 0;
  pontuacoes = { eticas: 0, desafiadoras: 0 };
  respostasSelecionadas = [];

  caixaResultado.classList.remove('mostrar');
  caixaPerguntas.classList.add('mostrar');
  caixaPerguntas.classList.add('fade-in');
  caixaAlternativas.classList.add('mostrar');
  caixaAlternativas.classList.add('fade-in');

  mostrarPergunta(indiceAtual);
}

function mostrarPergunta(index) {
  caixaPerguntas.textContent = perguntas[index].pergunta;
  caixaPerguntas.classList.add('fade-in');

  caixaAlternativas.innerHTML = '';

  perguntas[index].opcoes.forEach((opcao, i) => {
    const botao = document.createElement('button');
    botao.textContent = opcao;
    botao.setAttribute('data-index', i);
    botao.addEventListener('click', () => selecionarResposta(i));
    caixaAlternativas.appendChild(botao);
  });
}

function selecionarResposta(opcaoSelecionada) {
  respostasSelecionadas.push(opcaoSelecionada);

  // Atualizar pontuação com base no tipo de resposta
  const tipo = tiposRespostas[indiceAtual * 2 + opcaoSelecionada];
  if (tipo === 0) pontuacoes.eticas++;
  else pontuacoes.desafiadoras++;

  indiceAtual++;

  if (indiceAtual < perguntas.length) {
    mostrarPergunta(indiceAtual);
  } else {
    mostrarResultado();
  }
}

// Resultado final com dashboard e confete animado
function mostrarResultado() {
  caixaPerguntas.classList.remove('mostrar', 'fade-in');
  caixaAlternativas.classList.remove('mostrar', 'fade-in');

  // Mostrar resultado
  caixaResultado.classList.add('mostrar');
  caixaResultado.classList.add('fade-in');

  const { eticas, desafiadoras } = pontuacoes;

  // Texto resultado com análise detalhada estilo jogo
  let textoFinal = '';

  if (eticas > desafiadoras) {
    textoFinal = `
      Julya escolheu o caminho da ética e responsabilidade.  
      As decisões ponderadas mantiveram o equilíbrio entre tecnologia e humanidade.  
      A IA ajudou, mas não dominou. O futuro parece promissor.  
    `;
  } else if (desafiadoras > eticas) {
    textoFinal = `
      Julya abraçou as decisões mais ousadas e desafiadoras.  
      Riscos enormes foram tomados, abrindo portas para um futuro incerto.  
      A linha entre controle e caos ficou tênue.  
      A humanidade enfrentará novas batalhas.  
    `;
  } else {
    textoFinal = `
      Julya caminhou pelo equilíbrio perfeito entre ética e ousadia.  
      Suas escolhas moldaram um futuro repleto de desafios e esperança.  
      A IA e a humanidade coexistem em um delicado jogo de poder.  
    `;
  }

  textoResultado.innerHTML = textoFinal.trim().replace(/\n/g, '<br>');

  gerarGrafico();

  iniciarConfete();

  // Para animar confete por 10s
  setTimeout(() => {
    confeteCanvas.style.display = 'none';
  }, 10000);
}

// === CONFETE EM ESTRELA ===

class Confete {
  constructor(x, y, tamanho, cor, velocidade) {
    this.x = x;
    this.y = y;
    this.tamanho = tamanho;
    this.cor = cor;
    this.velocidade = velocidade;
    this.angulo = Math.random() * 360;
    this.velAngulo = (Math.random() - 0.5) * 0.05;
  }

  atualizar() {
    this.y += this.velocidade;
    this.angulo += this.velAngulo;
    if (this.y > alturaConfete) this.y = 0;
  }

  desenhar(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angulo);
    ctx.fillStyle = this.cor;

    // Desenhar estrela pixel style
    const size = this.tamanho;
    ctx.beginPath();

    // 5 pontas da estrela
    for (let i = 0; i < 5; i++) {
      ctx.lineTo(
        Math.cos((18 + i * 72) / 180 * Math.PI) * size,
        -Math.sin((18 + i * 72) / 180 * Math.PI) * size
      );
      ctx.lineTo(
        Math.cos((54 + i * 72) / 180 * Math.PI) * size / 2,
        -Math.sin((54 + i * 72) / 180 * Math.PI) * size / 2
      );
    }
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}

function iniciarConfete() {
  confeteCanvas.style.display = 'block';
  larguraConfete = confeteCanvas.width = window.innerWidth;
  alturaConfete = confeteCanvas.height = window.innerHeight;

  confetes = [];
  const cores = ['#927de0', '#7c8ae4', '#5d3fd3', '#3447ab', '#9ca2ef'];

  for (let i = 0; i < 120; i++) {
    confetes.push(
      new Confete(
        Math.random() * larguraConfete,
        Math.random() * alturaConfete,
        9 + Math.random() * 5,
        cores[Math.floor(Math.random() * cores.length)],
        1 + Math.random() * 1.5
      )
    );
  }

  animarConfete();
}

function animarConfete() {
  ctxConfete.clearRect(0, 0, larguraConfete, alturaConfete);

  confetes.forEach((c) => {
    c.atualizar();
    c.desenhar(ctxConfete);
  });

  requestAnimationFrame(animarConfete);
}

// === GRÁFICO DASHBOARD ===

function gerarGrafico() {
  if (!graficoCanvas) return;

  const ctx = graficoCanvas.getContext('2d');

  const dados = {
    labels: ['Escolhas Éticas', 'Decisões Desafiadoras'],
    datasets: [
      {
        label: 'Número de respostas',
        data: [pontuacoes.eticas, pontuacoes.desafiadoras],
        backgroundColor: ['#927de0', '#5d3fd3'],
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#1a1e50',
        hoverBackgroundColor: ['#bbbeef', '#7c8ae4'],
      },
    ],
  };

  new Chart(ctx, {
    type: 'bar',
    data: dados,
    options: {
      responsive: true,
      animation: { duration: 1200 },
      scales: {
        y: {
          beginAtZero: true,
          stepSize: 1,
          max: perguntas.length,
          grid: { color: '#3447ab' },
          ticks: { color: '#bbbeef', font: { family: "'Press Start 2P'" } },
        },
        x: {
          grid: { display: false },
          ticks: { color: '#bbbeef', font: { family: "'Press Start 2P'" } },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: '#5d3fd3',
          titleFont: { family: "'Press Start 2P'", size: 14 },
          bodyFont: { family: "'Press Start 2P'", size: 12 },
          cornerRadius: 10,
          padding: 10,
        },
      },
    },
  });
}

// Ajusta canvas confete ao redimensionar janela
window.addEventListener('resize', () => {
  larguraConfete = confeteCanvas.width = window.innerWidth;
  alturaConfete = confeteCanvas.height = window.innerHeight;
});

