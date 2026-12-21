const $ = id => document.getElementById(id);
const audio = $('cancion'), musica = $('musica');
const azar = (a, b) => a + Math.random() * (b - a);

function confeti() {
  const colores = ['#ff4fd8', '#2ee6f6', '#ffe14d', '#fff'];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement('i');
    const lado = i % 2 ? 1 : -1;
    p.className = 'confeti';
    p.style.cssText = `background:${colores[i % 4]};top:${azar(40, 80)}%;${lado < 0 ? 'left' : 'right'}:-12px`;
    document.body.append(p);
    const x = -lado * azar(40, innerWidth * 0.7);
    p.animate([
      { transform: 'translate(0,0)' },
      { transform: `translate(${x}px,${-azar(150, 450)}px) rotate(${azar(180, 720)}deg)`, offset: 0.4 },
      { transform: `translate(${x * 1.3}px,300px) rotate(900deg)`, opacity: 0 }
    ], { duration: azar(1800, 3200), easing: 'ease-out', fill: 'forwards' }).onfinish = () => p.remove();
  }
}

document.querySelectorAll('section .deco').forEach(el => el.dataset.anim = 'pop');
const nombre = document.querySelector('.nombre');
nombre.innerHTML = [...nombre.textContent].map(l => `<span>${l}</span>`).join('');
document.querySelectorAll('[data-anim]').forEach(el => [...el.children].forEach((h, i) => h.style.setProperty('--i', i)));

function crear(etiqueta, clase, estilo) {
  const el = document.createElement(etiqueta);
  el.className = clase;
  el.style.cssText = estilo;
  $('fondo').append(el);
  return el;
}
for (let i = 0; i < 24; i++) crear('i', 'chispa', `left:${azar(0, 100)}%;top:${azar(0, 100)}%;animation-delay:${-azar(0, 3)}s`);
['corazon', 'brillo', 'neon', 'cromo'].forEach((n, i) => {
  crear('img', 'sube', `left:${i * 26 + 6}%;animation-delay:${-azar(0, 12)}s`).src = `assets/st-${n}.png`;
});

const observador = new IntersectionObserver(lista => lista.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('on');
  observador.unobserve(e.target);
  if (e.target.id === 'si' || e.target.closest('.estrella, .confirmar h3')) confeti();
}), { threshold: 0.2, rootMargin: '0px 0px -22% 0px' });

// Al llegar al final, muestra lo que ya no puede subir más
addEventListener('scroll', () => {
  if (!document.documentElement.classList.contains('js')) return;
  if (innerHeight + scrollY < document.documentElement.scrollHeight - 4) return;
  document.querySelectorAll('[data-anim]:not(.on)').forEach(el => el.classList.add('on'));
}, { passive: true });

$('abrir').onclick = () => {
  audio.play().then(() => musica.hidden = false).catch(() => {
    musica.hidden = false;
    musica.textContent = 'Poner música';
  });
  $('entrada').classList.add('fuera');
  document.documentElement.classList.add('js');
  document.querySelectorAll('[data-anim]').forEach(el => {
    if (el.closest('.escenario')) setTimeout(() => el.classList.add('on'), 300);
    else observador.observe(el);
  });
  confeti();
  setTimeout(confeti, 700);
  setTimeout(confeti, 1500);
};

musica.onclick = () => {
  if (audio.paused) audio.play(); else audio.pause();
};
audio.onplay = () => musica.textContent = 'Pausar música';
audio.onpause = () => musica.textContent = 'Poner música';
$('si').addEventListener('click', confeti);

document.querySelector('.eq').innerHTML = Array.from({ length: 14 }, () =>
  `<i style="animation-duration:${azar(0.3, 0.9)}s"></i>`).join('');

const fiesta = new Date('2026-12-27T14:00:00-04:00');
function reloj() {
  const r = Math.max(0, Math.floor((fiesta - Date.now()) / 1000));
  $('d').textContent = Math.floor(r / 86400);
  $('h').textContent = Math.floor(r / 3600) % 24;
  $('m').textContent = Math.floor(r / 60) % 60;
  $('s').textContent = r % 60;
  if (!r) $('titulo-cuenta').textContent = '¡Llegó el gran día!';
}
reloj();
setInterval(reloj, 1000);