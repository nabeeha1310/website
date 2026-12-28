// 1. Moving network on the home page
const canvas = document.getElementById('net');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const dots = Array.from({length: 45}, () => ({x: Math.random(), y: Math.random(), dx: (Math.random() - .5) / 2500, dy: (Math.random() - .5) / 2500}));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw() {
    const w = canvas.width = canvas.clientWidth, h = canvas.height = canvas.clientHeight;
    ctx.fillStyle = ctx.strokeStyle = '#7ff5ea';
    for (const a of dots) {
      a.x += a.dx; a.y += a.dy;
      if (a.x < 0 || a.x > 1) a.dx *= -1;
      if (a.y < 0 || a.y > 1) a.dy *= -1;
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(a.x * w, a.y * h, 2.5, 0, 7); ctx.fill();
      for (const b of dots) {
        const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
        if (d < 120) {
          ctx.globalAlpha = 1 - d / 120;
          ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
        }
      }
    }
    if (!still) requestAnimationFrame(draw);
  }
  draw();
}

// 2. Tap a photo to see it large
const box = document.createElement('dialog');
box.innerHTML = '<img alt="">';
document.body.append(box);
box.onclick = () => box.close();
document.querySelectorAll('.g img').forEach(img => img.onclick = () => {
  box.firstChild.src = img.src;
  box.firstChild.alt = img.alt;
  box.showModal();
});
