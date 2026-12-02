// The home page's background: fireflies in Lumik's orange, drifting and pulsing slowly, a little parallax on scroll.
// Canvas 2D with one pre-drawn glow sprite, so a frame is a few dozen drawImage calls. `animate` false draws one still frame.
// ponytail: a full-viewport redraw every frame; fine for ~40 sprites, past a few hundred it would want dirty rects.

interface Fly { x: number; y: number; z: number; size: number; vx: number; vy: number; phase: number }

export function startFireflies(canvas: HTMLCanvasElement, animate: boolean) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const light = matchMedia('(prefers-color-scheme: light)');

  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const s = sprite.getContext('2d')!;
  const glow = s.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, 'rgb(255 236 200 / 1)');
  glow.addColorStop(0.12, 'rgb(255 170 80 / 0.9)');
  glow.addColorStop(0.4, 'rgb(255 138 31 / 0.25)');
  glow.addColorStop(1, 'rgb(255 138 31 / 0)');
  s.fillStyle = glow;
  s.fillRect(0, 0, 64, 64);

  const count = innerWidth < 640 ? 16 : 36;
  const flies: Fly[] = Array.from({ length: count }, () => ({
    x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7,
    size: 10 + Math.random() * 22,
    vx: (Math.random() - 0.5) * 0.000012, vy: -0.000004 - Math.random() * 0.00001,
    phase: Math.random() * Math.PI * 2,
  }));

  let width = 0, height = 0, ratio = 1;
  const resize = () => {
    ratio = Math.min(devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  let last = performance.now();
  const draw = (now: number) => {
    const dt = Math.min(now - last, 50);
    last = now;
    context.clearRect(0, 0, width, height);
    const strength = light.matches ? 0.55 : 0.85;
    for (const fly of flies) {
      fly.x = (fly.x + fly.vx * dt + 1) % 1;
      fly.y = (fly.y + fly.vy * dt + 1) % 1;
      // Nearer flies (larger z) move more with the page: a light parallax.
      const y = (((fly.y * height - scrollY * fly.z * 0.12) % height) + height) % height;
      const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0011 + fly.phase));
      const size = fly.size * fly.z;
      context.globalAlpha = pulse * strength * fly.z;
      context.drawImage(sprite, fly.x * width - size / 2, y - size / 2, size, size);
    }
    if (animate) requestAnimationFrame(draw);
  };

  resize();
  addEventListener('resize', () => { resize(); if (!animate) draw(performance.now()); });
  if (animate) requestAnimationFrame(draw);
  else draw(performance.now());
}
