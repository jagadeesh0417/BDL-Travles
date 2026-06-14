export function fireConfetti() {
  if (typeof window === 'undefined') return;

  const defaults = {
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#D97706', '#F59E0B', '#FFFFFF', '#FDE68A'],
  };

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles: Array<{
    x: number; y: number; vx: number; vy: number;
    size: number; color: string; rotation: number;
    rotationSpeed: number; opacity: number;
  }> = [];

  for (let i = 0; i < defaults.particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: canvas.height * defaults.origin.y,
      vx: (Math.random() - 0.5) * 10,
      vy: -Math.random() * 12 - 3,
      size: Math.random() * 8 + 4,
      color: defaults.colors[Math.floor(Math.random() * defaults.colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    });
  }

  let frames = 0;
  const maxFrames = 120;

  function animate() {
    if (!ctx || frames >= maxFrames) {
      if (canvas.parentNode) document.body.removeChild(canvas);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frames++;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2;
      p.rotation += p.rotationSpeed;
      p.opacity = Math.max(0, 1 - frames / maxFrames);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
}
