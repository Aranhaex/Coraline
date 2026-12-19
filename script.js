
const CONFIG = {
  whatsappNumber: '5561991518924', // DDI + DDD + número (apenas dígitos)
  when: 'A combinar',
  where: 'Parkshopping',
  deal: 'eu pago o lanche, você leva a sua companhia e o tarot 🌹👑.',
  yesMessage: 'Eu abri a pequena porta! Topo o encontro sim 😊',
  altMessage: 'Sem problemas! A chave continua guardada — me manda o lugar que ficar melhor pra você. 🗝️'
};

/* --- ELEMENTOS DA PÁGINA --- */
const toggleBtn = document.getElementById('worldToggle');
const toggleText = document.getElementById('toggleText');
const mainTitle = document.getElementById('mainTitle');
const mainDesc = document.getElementById('mainDesc');
const cardTitle = document.getElementById('cardTitle');
const body = document.body;

const openInviteBtn = document.getElementById('openInviteBtn');
const invitePanel = document.getElementById('invitePanel');
const yesLink = document.getElementById('yesLink');
const altBtn = document.getElementById('altBtn');
const inviteFeedback = document.getElementById('inviteFeedback');

// Preenche os detalhes do convite
document.getElementById('inviteWhen').textContent = CONFIG.when;
document.getElementById('inviteWhere').textContent = CONFIG.where;
document.getElementById('inviteDeal').textContent = CONFIG.deal;
yesLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.yesMessage)}`;

let isOtherWorld = false;

function setWorld(otherWorld) {
  isOtherWorld = otherWorld;
  body.classList.toggle('other-world', isOtherWorld);

  if (isOtherWorld) {
    toggleText.textContent = 'Voltar ao Mundo Real';
    mainTitle.textContent = 'Bem-vinda ao Lar';
    mainDesc.textContent = 'Aqui a chuva não cai, as estrelas brilham mais forte e um convite especial estava te esperando do outro lado da porta.';
    cardTitle.textContent = 'Os botões são pretos...';
  } else {
    toggleText.textContent = 'Entrar no Outro Mundo';
    mainTitle.textContent = 'O Palácio Cor-de-Rosa';
    mainDesc.textContent = 'Um dia chuvoso e entediante no mundo real. Nada para fazer além de contar portas e janelas... a menos que você encontre a pequena porta na sala de estar.';
    cardTitle.textContent = 'Você tem certeza?';
  }

  initParticles();
}

toggleBtn.addEventListener('click', () => {
  setWorld(!isOtherWorld);
});

// Abre/fecha o convite e leva ela para o Outro Mundo
openInviteBtn.addEventListener('click', () => {
  const isOpening = invitePanel.hidden;
  invitePanel.hidden = !isOpening;
  openInviteBtn.textContent = isOpening ? '🚪 Fechar a porta' : '🚪 Abrir a pequena porta';

  if (isOpening && !isOtherWorld) {
    setWorld(true);
  }
});

// Mensagem ao clicar em "Outro lugar?"
altBtn.addEventListener('click', () => {
  inviteFeedback.textContent = CONFIG.altMessage;
});

// Feedback ao clicar em "Com certeza"
yesLink.addEventListener('click', () => {
  inviteFeedback.textContent = 'Abrindo a mensagem... o gato preto aprovou! 🐈‍⬛';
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

function initParticles() {
  particles = [];
  const count = isOtherWorld ? 55 : 100;

  for (let i = 0; i < count; i++) {
    if (isOtherWorld) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5 + 1,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: (Math.random() - 0.5) * 0.6,
        alpha: Math.random(),
        alphaSpeed: (Math.random() * 0.02) + 0.005,
        color: Math.random() > 0.4 ? '0, 181, 216' : '246, 224, 94'
      });
    } else {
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

  for (const p of particles) {
    if (isOtherWorld) {
      p.x += p.speedX;
      p.y += p.speedY;
      p.alpha += p.alphaSpeed;

      if (p.alpha <= 0 || p.alpha >= 1) {
        p.alphaSpeed = -p.alphaSpeed;
      }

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
      ctx.shadowBlur = 0;
    } else {
      p.y += p.speedY;
      p.x -= 1.2;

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

resizeCanvas();
initParticles();
animate();