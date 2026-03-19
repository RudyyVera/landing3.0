const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
let globalOpacity = 0; 

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 2; // Tamaño entre 2 y 4 px
        this.speedY = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.y -= this.speedY;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = `rgba(230, 0, 18, ${globalOpacity * Math.random()})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 100; i++) particlesArray.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let scrollVal = window.scrollY;
    globalOpacity = Math.min(scrollVal / 500, 0.6); 
    particlesArray.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

window.addEventListener('scroll', () => {
    const bg = document.querySelector('.parallax-bg');
    // Parallax que acompaña el scroll hasta el final de la imagen
    const hero = document.querySelector('.hero');
    const heroHeight = hero.offsetHeight;
    const scrollY = window.scrollY;
    // Desplazamiento proporcional al scroll, hasta que termina la imagen
    let offset = 0;
    if (scrollY < heroHeight) {
        offset = scrollY * 0.5; // Parallax más notorio
    } else {
        offset = heroHeight * 0.5;
    }
    bg.style.transform = `translate3d(0, ${offset}px, 0)`;
});

init();
animate();