const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let particles = [];
let started = false;

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedY = Math.random() * 0.5 + 0.1;
        this.opacity = Math.random();
    }
    update() { this.y -= this.speedY; if (this.y < 0) this.reset(); }
    draw() { ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
}

for (let i = 0; i < 50; i++) particles.push(new Particle());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();

function createBalloon() {
    const container = document.getElementById('balloon-container');
    const b = document.createElement('div');
    b.className = 'balloon';
    b.innerHTML = '❤️';
    b.style.left = Math.random() * 90 + 'vw';
    container.appendChild(b);
    setTimeout(() => b.remove(), 5000);
}

function startSurprise() {
    if (started) return;
    started = true;
    
    document.getElementById('click-hint').style.display = 'none';
    const audio = document.getElementById('birthday-sound');
    audio.play().catch(e => console.log("Music blocked or not found"));

    const cards = document.querySelectorAll('.photo-card');
    cards.forEach((card, i) => {
        setTimeout(() => card.classList.add('show'), i * 400);
    });

    const cakeStart = 2000;
    setTimeout(() => {
        document.getElementById('l1').classList.add('show');
        setInterval(createBalloon, 600);
    }, cakeStart);
    setTimeout(() => document.getElementById('l2').classList.add('show'), cakeStart + 700);
    setTimeout(() => document.getElementById('l3').classList.add('show'), cakeStart + 1400);
    setTimeout(() => document.getElementById('candle').classList.add('show'), cakeStart + 2100);
    setTimeout(() => document.getElementById('flame').style.opacity = '1', cakeStart + 2700);
    setTimeout(() => document.getElementById('birthday-message').classList.add('show'), cakeStart + 3500);
    setTimeout(() => document.getElementById('footer').classList.add('show'), cakeStart + 4500);
}

window.addEventListener('click', startSurprise);
window.addEventListener('touchstart', startSurprise);