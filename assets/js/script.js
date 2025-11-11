// Scroll progress bar
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById('scroll-bar').style.width = scrollPercent + '%';
});

// Fade-in and slide animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in, .fade-slide-left, .fade-slide-right').forEach(el => observer.observe(el));

// Simple particle background
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w, h, particles = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 40; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3
  });
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(37,99,235,0.3)';
  particles.forEach(p => {
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > w) p.dx *= -1;
    if (p.y < 0 || p.y > h) p.dy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();
// Auto-scroll for "Impact Across Your Teams" carousel
const track = document.querySelector('.carousel-track');
let scrollDir = 1;

function autoScroll() {
  if (!track) return;
  if (track.matches(':hover')) return requestAnimationFrame(autoScroll); // pause on hover

  track.scrollLeft += scrollDir;
  if (track.scrollLeft + track.clientWidth >= track.scrollWidth || track.scrollLeft <= 0) {
    scrollDir *= -1; // reverse direction
  }
  requestAnimationFrame(autoScroll);
}
autoScroll();

