// ===== ANO ATUAL =====
const anoAtual = new Date().getFullYear();
document.getElementById('footer-year').textContent = anoAtual;

const ANO_LANCAMENTO = 2026;
if (anoAtual === ANO_LANCAMENTO) {
  alert('GRANDE LANCAMENTO! Sapo Ninja chega ao mundo em ' + anoAtual + '!');
}

// ===== VERIFICACAO DE IDADE =====
const idadeMinima = 16;
let acessoLiberado = false;

window.addEventListener('load', () => {
  const idadeStr = prompt('Bem-vindo ao Sapo Ninja!\nInforme sua idade para continuar:');
  const idade = parseInt(idadeStr);

  const warning = document.getElementById('age-warning');
  const secrets = document.querySelectorAll('.blurred-content');

  if (!isNaN(idade) && idade >= idadeMinima) {
    alert('Acesso liberado! Bem-vindo, ninja.');
    acessoLiberado = true;
    warning.classList.add('hidden');
    secrets.forEach(el => el.classList.add('visible'));
  } else {
    alert('Acesso ao conteudo sensivel negado. Voce precisa ter pelo menos ' + idadeMinima + ' anos.');
    warning.classList.remove('hidden');
  }
});

// ===== SAUDACAO =====
function greetPlayer() {
  const input = document.getElementById('player-name');
  const msg = document.getElementById('greeting-msg');
  const nome = input.value.trim();
  if (nome) {
    msg.textContent = 'Saudacoes, ninja ' + nome + '! Que sua jornada seja gloriosa.';
  } else {
    msg.textContent = 'Digite seu nome antes de entrar, ninja!';
  }
}

document.getElementById('player-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') greetPlayer();
});

// ===== TEMA CLARO / ESCURO =====
let isLight = false;
function toggleTheme() {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  document.getElementById('theme-btn').textContent = isLight ? 'Tema Escuro' : 'Tema Claro';
}
