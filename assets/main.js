// Mobil menü
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Yıl
document.getElementById('year').textContent = new Date().getFullYear();

// Hero arka planı: perspektifli yol ve şerit çizgileri, LiDAR benzeri noktalar
const canvas = document.getElementById('road');
const ctx = canvas.getContext('2d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let w, h, offset = 0, points = [];

function resize() {
  const dpr = window.devicePixelRatio || 1;
  w = canvas.clientWidth; h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  points = Array.from({ length: 90 }, () => ({
    a: Math.random() * Math.PI * 2,
    r: 60 + Math.random() * Math.max(w, h) * 0.45,
    s: 0.4 + Math.random() * 1.2
  }));
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  const vx = w * 0.7, vy = h * 0.42;   // kaçış noktası
  const lanes = [-1.5, -0.5, 0.5, 1.5];

  // Yol kenarları
  ctx.strokeStyle = 'rgba(14,165,233,0.35)';
  ctx.lineWidth = 1.5;
  lanes.forEach(l => {
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    ctx.lineTo(vx + l * w * 0.45, h);
    ctx.stroke();
  });

  // Hareket eden şerit çizgileri
  ctx.strokeStyle = 'rgba(34,211,238,0.8)';
  for (let i = 0; i < 14; i++) {
    const t1 = ((i / 14) + offset) % 1;
    const t2 = t1 + 0.025;
    const p1 = t1 * t1, p2 = Math.min(t2 * t2, 1);
    [0].forEach(l => {
      ctx.lineWidth = 1 + p1 * 4;
      ctx.beginPath();
      ctx.moveTo(vx + l * w * 0.45 * p1, vy + (h - vy) * p1);
      ctx.lineTo(vx + l * w * 0.45 * p2, vy + (h - vy) * p2);
      ctx.stroke();
    });
    [-1, 1].forEach(l => {
      ctx.lineWidth = 1 + p1 * 3;
      ctx.beginPath();
      ctx.moveTo(vx + l * w * 0.45 * p1, vy + (h - vy) * p1);
      ctx.lineTo(vx + l * w * 0.45 * p2, vy + (h - vy) * p2);
      ctx.stroke();
    });
  }

  // LiDAR noktaları
  points.forEach(p => {
    const x = vx + Math.cos(p.a + offset * p.s) * p.r;
    const y = vy + Math.sin(p.a + offset * p.s) * p.r * 0.35;
    ctx.fillStyle = 'rgba(34,211,238,0.5)';
    ctx.fillRect(x, y, 2, 2);
  });

  offset = (offset + 0.0025) % 1;
  if (!reduce) requestAnimationFrame(draw);
}

window.addEventListener('resize', () => { resize(); if (reduce) draw(); });
resize();
draw();
