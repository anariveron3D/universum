const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
function dibujarEstrellas() {
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
ctx.clearRect(0, 0, canvas.width, canvas.height);
for (let i = 0; i < 260; i++) {
const x = Math.random() * canvas.width;
const y = Math.random() * canvas.height;
const r = Math.random() * 1.2;ctx.fillStyle = `rgba(255, 250, 240, ${Math.random() * 0.8 + 0.2})`;
ctx.beginPath();
ctx.arc(x, y, r, 0, Math.PI * 2);
ctx.fill();
}
}
dibujarEstrellas();
window.addEventListener('resize', dibujarEstrellas);
const portada = document.getElementById('portada');
const universo = document.getElementById('universo');
const music = document.getElementById('bg-music');
const btnComenzar = document.getElementById('btn-comenzar');
function iniciarExperiencia() {
if (!portada.classList.contains('activa')) return;
portada.classList.remove('activa');
universo.classList.add('activa');
music.play().catch(() => {});
}
document.addEventListener('keydown', (e) => {
if (e.key === 'Enter') iniciarExperiencia();
});
btnComenzar.addEventListener('click', iniciarExperiencia);
const playPauseBtn = document.getElementById('play-pause-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
function formatTime(sec) {
if (!Number.isFinite(sec)) return '0:00';
const m = Math.floor(sec / 60);
const s = Math.floor(sec % 60);
return `${m}:${s < 10 ? '0' : ''}${s}`;
}
playPauseBtn.addEventListener('click', () => {
if (music.paused) {
music.play().catch(() => {});
playPauseBtn.textContent = '♫';
} else {
music.pause();
playPauseBtn.textContent = '▸';}
});
music.addEventListener('loadedmetadata', () => {
durationEl.textContent = formatTime(music.duration);
});
music.addEventListener('timeupdate', () => {
if (!music.duration) return;
progressBar.value = (music.currentTime / music.duration) * 100;
currentTimeEl.textContent = formatTime(music.currentTime);
});
progressBar.addEventListener('input', () => {
if (!music.duration) return;
music.currentTime = (progressBar.value / 100) * music.duration;
});
const fechaInicio = new Date('2025-10-17T00:00:00');
const hoy = new Date();
const dias = Math.max(0, Math.floor((hoy - fechaInicio) / (1000 * 60 * 60 * 24)));
document.getElementById('dias-juntos').textContent = dias;
function getMoonIllumination(date) {
const synodic = 29.53058867;
const ref = new Date('2000-01-06T18:14:00Z');
const diffDays = (date - ref) / 86400000;
const phase = (((diffDays % synodic) + synodic) % synodic) / synodic;
const illum = Math.round(((1 - Math.cos(phase * 2 * Math.PI)) / 2) * 100);
let name = 'Luna llena';
if (phase < 0.06 || phase > 0.94) name = 'Luna nueva';
else if (phase < 0.44) name = 'Luna creciente';
else if (phase > 0.56) name = 'Luna menguante';
return { name, illum };
}
const moonData = getMoonIllumination(new Date());
document.getElementById('phase-cuba').textContent = moonData.name;
document.getElementById('illum-cuba').textContent = `Iluminación: ${moonData.illum}%`;
document.getElementById('phase-spain').textContent = moonData.name;
document.getElementById('illum-spain').textContent = `Iluminación: ${moonData.illum}%`;
const modal = document.getElementById('letter-modal');
document.getElementById('open-letter-btn').addEventListener('click', () => {
modal.classList.add('abierto');});
document.getElementById('close-letter-btn').addEventListener('click', () => {
modal.classList.remove('abierto');
});
modal.addEventListener('click', (e) => {
if (e.target === modal) modal.classList.remove('abierto');
});