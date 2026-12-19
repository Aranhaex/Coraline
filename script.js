const toggleBtn = document.getElementById('worldToggle');
const toggleText = document.getElementById('toggleText');
const mainTitle = document.getElementById('mainTitle');
const mainDesc = document.getElementById('mainDesc');
const cardTitle = document.getElementById('cardTitle');
const body = document.body;

// Variável para controlar qual efeito está ativo
let isOtherWorld = false;

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('other-world');
  isOtherWorld = body.classList.contains('other-world');

  if (isOtherWorld) {
    toggleText.textContent = 'Voltar ao Mundo Real';
    mainTitle.textContent = 'Bem-vinda ao Lar';
    mainDesc.textContent = 'Aqui a chuva não cai, as estrelas brilham mais forte e sua Outra Mãe preparou o seu jantar favorito. Você nunca mais vai querer ir embora.';
    cardTitle.textContent = 'Os botões são pretos...';
  } else {
    toggleText.textContent = 'Entrar no Outro Mundo';
    mainTitle.textContent = 'O Palácio Cor-de-Rosa';
    mainDesc.textContent = 'Um dia chuvoso e entediante no mundo real. Nada para fazer além de contar portas e janelas... a menos que você encontre a pequena porta na sala de estar.';
    cardTitle.textContent = 'Você tem certeza?';
  }

  // Recria as partículas para o novo mundo
  initParticles();
});

/* --- ANIMAÇÃO DE FUNDO (CHUVA E VAGA-LUMES) --- */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

// Cria as gotas ou os vaga-lumes dependendo do mundo
function initParticles() {
  particles = [];
  const count = isOtherWorld ? 55 : 100; // Mais gotas de chuva, menos vaga-lumes

  for (let i = 0; i < count; i++) {
    if (isOtherWorld) {
      // Propriedades dos Vaga-lumes
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5 + 1,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: (Math.random() - 0.5) * 0.6,
        alpha: Math.random(),
        alphaSpeed: (Math.random() * 0.02) + 0.005,
        // Alterna entre azul néon e amarelo/dourado mágico
        color: Math.random() > 0.4 ? '0, 181, 216' : '246, 224, 94' 
      });
    } else {
      // Propriedades da Chuva
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 20 + 12,
        speedY: Math.random() * 8 + 10,
        opacity: Math.random() * 0.4 + 0.15
      });
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    if (isOtherWorld) {
      // Desenha os Vaga-lumes
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha += p.alphaSpeed;

      // Efeito de piscar (fade in / fade out)
      if (p.alpha <= 0 || p.alpha >= 1) {
        p.alphaSpeed = -p.alphaSpeed;
      }

      // Mantém dentro da tela
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${Math.max(0, Math.min(1, p.alpha))})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = `rgb(${p.color})`;
      ctx.fill();
      ctx.shadowBlur = 0; // Reseta para não afetar outros desenhos
    } else {
      // Desenha a Chuva
      p.y += p.speedY;
      p.x -= 1.2; // Leve inclinação pelo vento

      // Quando a gota sai da tela, volta pro topo
      if (p.y > canvas.height) {
        p.y = -p.length;
        p.x = Math.random() * canvas.width + 50;
      }

      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 2, p.y + p.length);
      ctx.strokeStyle = `rgba(74, 85, 104, ${p.opacity})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  requestAnimationFrame(animate);
}

// Inicia tudo
resizeCanvas();
initParticles();
animate();