// Adapted from Amaro's particulas3.zip (18/12/2026).
// Keep the original field, palette, steering, and organic deformation.
export function mountParticleField(canvas, { isDark = false } = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { sin, cos, exp, min, max } = Math;
  const mix = (a, b, t) => a + (b - a) * t;
  const clamp = (x, lo, hi) => max(lo, min(hi, x));

  // Unidades de desenho para uma janela de referência de 1200 × 780.
  const spacing = 37;
  const points = [];
  let width = 0, height = 0, unit = 1, radius = 1;
  let time = 0, previous = 0, frame = 0;
  let disposed = false;

  // Gradiente contínuo. A mesma região do campo compartilha uma cor.
  const stops = [
    [0.00,  44, 100, 237],
    [0.20,  44, 100, 237],
    [0.405, 113,  90, 184],
    [0.56, 189,  77, 121],
    [0.73, 248,  65,  68],
    [0.82, 253, 118,  41],
    [0.96, 255, 207,   3],
    [1.00, 255, 207,   3]
  ];
  const palette = Array.from({ length: 256 }, (_, i) => {
    const f = i / 255;
    const j = max(1, stops.findIndex(s => s[0] >= f));
    const a = stops[j - 1], b = stops[j];
    const u = (f - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map(c => mix(a[c], b[c], u));
  });
  // Nos extremos do halo o pigmento escurece até virar um ponto de grafite.
  const ink = Array.from({ length: 16 }, (_, level) =>
    palette.map(rgb => 'rgb(' + rgb.map(c =>
      Math.round(mix(isDark ? 111 : 37, c, 0.12 + 0.88 * level / 15))
    ).join(',') + ')')
  );

  // A semente mantém as mesmas partículas ao redimensionar a página.
  function hash(i, j, k) {
    let n = Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791);
    n = Math.imul(n ^ n >>> 16, 0x7feb352d);
    n = Math.imul(n ^ n >>> 15, 0x846ca68b);
    return ((n ^ n >>> 16) >>> 0) / 4294967296;
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (width <= 0 || height <= 0) return;
    const pixelRatio = min(window.devicePixelRatio || 1, 2.5, Math.sqrt(6000000 / (width * height)));
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    ctx.lineCap = 'round';

    const proportion = clamp(0.315 + 0.18 * (1.2 - width / height), 0.315, 0.405);
    radius = min(width * proportion, height * 0.475);
    unit = max(0.58, radius / 365, Math.sqrt(width * height / 2000000));
    const cols = Math.ceil(width / (2 * unit * spacing)) + 3;
    const rows = Math.ceil(height / (2 * unit * spacing)) + 3;
    points.length = 0;
    for (let j = -rows; j <= rows; j++) {
      for (let i = -cols; i <= cols; i++) {
        points.push({
          x: spacing * (i + 0.5 * (j & 1) + (hash(i, j, 1) - 0.5) * 0.56),
          y: spacing * (j + (hash(i, j, 2) - 0.5) * 0.56),
          size: 0.84 + 0.32 * hash(i, j, 3),
          phase: hash(i, j, 4) * 2 * Math.PI,
          rate: 1.15 + 1.3 * hash(i, j, 6),
          sway: 0.55 + hash(i, j, 7),
          depth: hash(i, j, 5)
        });
      }
    }
    draw();
  }

  // A primeira etapa reage à mudança de direção. O centro visível leva
  // mais tempo para chegar lá. Tempos em segundos, independentes dos FPS.
  const steeringTime = 0.084;
  const target = { x: 0, y: 0, active: false };
  const follow = { x: 0, y: 0, weight: 0, activity: 0, turn: 0 };
  const center = { x: 0, y: 0, vx: 0, vy: 0, speed: 0, rest: 1 };
  const tightness = () => follow.turn * max(0, 1 - 1.72 * center.speed);
  function move(event) {
    if (!event.isPrimary || reduced.matches) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const y = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
    target.x = x * (1 + 0.22 * (1 - 4*x*x));
    target.y = y * (1 + 0.18 * (1 - 4*y*y));
    target.active = true;
  }
  // Ao sair com o mouse, a animação continua perto da última posição.
  // No toque, o fim do gesto libera o foco para voltar a flutuar.
  function release(event) {
    if (event.isPrimary && event.pointerType !== 'mouse') target.active = false;
  }
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', move, { passive: true });
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  function update(dt) {
    time += dt;
    const k = target.active ? 1 : 0;
    const a = 1 - exp(-dt / (k ? steeringTime : 0.38));
    // Uma varredura contínua arrasta menos o halo que um salto isolado.
    const mx = (target.x - follow.x) * width;
    const my = (target.y - follow.y) * height;
    const travel = Math.hypot(mx, my);
    const activity = k * min(1, travel / max(1, radius * 0.09));
    follow.activity = mix(follow.activity, activity, 1 - exp(-dt / 0.59));
    // Em uma curva, o gesto recente e o deslocamento acumulado deixam
    // de apontar na mesma direção. Suavizamos essa diferença por alguns quadros.
    const hx = (follow.x - center.x) * width;
    const hy = (follow.y - center.y) * height;
    const turn = k * Math.abs(mx * hy - my * hx)
      / max(1, Math.hypot(travel, radius * 0.03) * Math.hypot(hx, hy, radius * 0.15));
    follow.turn = mix(follow.turn, turn, 1 - exp(-dt / 0.36));
    // Uma curva fechada muda a direção do gesto sem afastar muito o
    // ponteiro do centro. Nesse caso, amortecemos mais o deslocamento.
    const response = 0.765 + 0.375 * follow.activity ** 2 + 0.23 * follow.turn + 0.92 * tightness();
    const b = 1 - exp(-dt / response);
    follow.weight = mix(follow.weight, k, b);
    follow.x = mix(follow.x, k * target.x, a);
    follow.y = mix(follow.y, k * target.y, a);
    center.x = mix(center.x, follow.x, b);
    center.y = mix(center.y, follow.y, b);
    center.vx = (follow.x - center.x) / response;
    center.vy = (follow.y - center.y) / response;
    // Suaviza a variação do raio, inclusive quando o mouse inverte o sentido.
    const distance = Math.hypot((follow.x - center.x) * width, (follow.y - center.y) * height);
    center.speed = mix(center.speed, min(1, distance / max(radius * 1.35, 1)), 1 - exp(-dt / 0.29));
    const motion = clamp(1.3 * center.speed + follow.activity, 0, 1);
    center.rest = mix(center.rest, 1 - motion * motion * (3 - 2 * motion), 1 - exp(-dt / 0.35));
  }

  function draw() {
    if (!width || !height) return;
    const t = time;
    ctx.fillStyle = isDark ? '#090b10' : '#fff';
    ctx.fillRect(0, 0, width, height);
    const w = width / unit, h = height / unit;
    const r = radius / unit;

    // O halo deriva em dois eixos independentes. A onda mais lenta muda o
    // percurso e as mais curtas arredondam as curvas sem formar uma órbita.
    const rest = center.rest;
    const drift = (1 - 0.54 * center.speed) * r;
    const wide = 1 - follow.weight;
    const driftX = (0.228 + 0.143 * wide) * sin(0.413*t + 0.64*sin(0.28*t))
             + (0.142 + 0.046 * wide) * sin(0.827*t + 1.32)
             + 0.081 * sin(1.443*t - 1.64) + 0.034 * cos(2.317*t);
    const driftY = 0.163 * sin(0.351*t + 0.90)
             + 0.128 * sin(0.759*t - 0.85 + 0.50*sin(0.44*t))
             + 0.075 * cos(1.637*t + 0.33) + 0.031 * sin(2.547*t);
    const anchor = 1 - rest * 0.117;
    const cx = center.x * w * anchor + drift * driftX;
    const cy = center.y * h * anchor + drift * driftY * (1 - 0.22 * wide);
    // A orientação dos traços antecipa um pouco a passagem da onda.
    const aimX = 0.835 * cx + center.vx * w * 0.03;
    const aimY = 0.78 * cy + center.vy * h * 0.065;
    // Uma expansão principal e uma ondulação menor, três vezes mais rápida,
    // completam o mesmo ciclo em cerca de 6,3 segundos.
    const beat = t - 0.76;
    const amplitude = 0.166 + 0.032 * wide + 0.027 * min(1, Math.abs(center.x * w / r));
    const pulse = r * (1.045 + 0.042 * rest + amplitude * cos(beat) + 0.108 * cos(3*beat - 1.31));
    const band = r * (0.311 + 0.029 * sin(1.13*t) + 0.021 * cos(2.46*t));
    const oval = 1 + 0.078 * sin(1.21*t) + 0.046 * cos(0.67*t);
    const forcePeak = 0.046 * rest * r;
    const strength = (0.177 - 0.053 * rest) * r;
    const commonX = rest * 6 * sin(1.31*t);
    const commonY = rest * 6 * cos(1.07*t + 0.5);
    const strokeScale = 1 + rest * (0.023 - 0.20 * (pulse / r - 1.06));
    const fade = reduced.matches ? 1 : min(1, 0.24 + t / 0.85);
    const tiltScale = 0.116 * (1 - 0.18 * tightness());

    for (const p of points) {
      // As ondas amplas movem a vizinhança. Cada ponto também descreve uma
      // pequena elipse com fase e frequência próprias, sem saltos aleatórios.
      const u = p.x, v = p.y;
      const phase = p.phase + t * p.rate;
      const x = u + commonX + 19 * sin(0.005*u + 0.003*v + 0.97*t)
                  + 12 * cos(0.004*u - 0.009*v - 1.38*t)
                  +  4 * sin(0.018*v + 2.36*t) + p.sway * cos(phase);
      const y = v + commonY + 17 * cos(0.006*v - 0.004*u + 1.12*t)
                  + 12 * sin(0.008*u + 0.006*v - 1.49*t)
                  +  5 * cos(0.015*u - 2.21*t) + 0.84 * p.sway * sin(phase);

      // A faixa visível e a força têm perfis diferentes. A força atinge
      // o pico mais longe do foco, prolongando o recuo na passagem do mouse.
      const dx = x - cx, dy = y - cy;
      const d = Math.sqrt(dx*dx + dy*dy);
      const angle = Math.atan2(dy, dx);
      // Ondas em sentidos opostos deformam o contorno sem girá-lo em bloco.
      const offset = r * (0.019 * sin(3*angle + 1.13*t) + 0.019 * sin(3*angle - 0.74*t + 1.8)
        + 0.026 * cos(4*angle - 1.34*t) + 0.023 * cos(5*angle + 0.87*t)
        + 0.017 * sin(6*angle - 1.63*t));
      const dist = Math.sqrt(dx*dx / oval + dy*dy * oval);
      const edge = pulse + offset;
      const localBand = band * (1 + 0.128 * sin(angle + 0.83*t)
        + 0.14 * cos(2*angle - 0.94*t) + 0.080 * sin(3*angle + 1.19*t));
      const q = (dist - edge + (0.15 - 0.023 * rest)*r) / localBand;
      const energy = exp(-q*q);
      const radial = dist - edge + forcePeak;
      const qForce = radial / ((radial < 0 ? 0.40 + 0.04 * rest : 0.265 - 0.04 * rest) * r);
      const push = strength * exp(-qForce*qForce) / max(d, 0.12*r);
      const displacedX = x + dx * push;
      const displacedY = y + dy * push;
      const px = width / 2 + unit * displacedX;
      const py = height / 2 + unit * displacedY;
      if (px < -8 || py < -8 || px > width + 8 || py > height + 8) continue;

      // Além da borda, só uma parte dos pontos continua visível.
      const visibility = clamp(1.28 + 1.45 * p.depth - max(0, q) * 1.05, 0, 1);
      const opacity = max(visibility, clamp((p.depth - 0.53) * 8, 0, 1));
      if (opacity === 0) continue;
      ctx.globalAlpha = fade * opacity;
      const color = 0.413 + 0.228 * sin(0.0049*x - 0.0024*y + 0.65*t)
                          + 0.156 * sin(0.0031*x + 0.0065*y - 1.45*t + 0.6)
                          + 0.218 * cos(0.0052*x + 0.0035*y + 2.30*t)
                          + 0.133 * cos(0.0082*x - 0.0057*y - 3.45*t)
                          + 0.074 * sin(0.0010*x - 0.0080*y + 4.60*t);
      const level = min(15, Math.round(32 * Math.sqrt(energy)));
      // A inclinação local oscila mais depressa que a posição do traço.
      const tilt = tiltScale * (
          sin(0.032*u + 0.007*v + 1.20*t)
        + sin(0.013*u - 0.031*v - 2.90*t)
        + cos(0.025*u + 0.026*v - 4.20*t)
        + cos(0.027*u - 0.011*v + 5.70*t)
        + sin(0.004*u + 0.029*v + 0.63*t)
      ) + 0.075 * sin(phase * 1.8);
      const theta = Math.atan2(displacedY - aimY, displacedX - aimX) + tilt;
      const size = unit * p.size * strokeScale;
      const half = size * (0.028 + 1.29 * energy);
      const sx = cos(theta) * half, sy = sin(theta) * half;
      ctx.strokeStyle = ink[level][clamp(Math.round(color * 255), 0, 255)];
      ctx.lineWidth = size * (0.60 + 1.30 * energy);
      ctx.beginPath();
      ctx.moveTo(px - sx, py - sy);
      ctx.lineTo(px + sx, py + sy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    if (disposed || reduced.matches || document.hidden) return;
    const dt = previous ? min((now - previous) / 1000, 0.08) : 0;
    previous = now;
    update(dt);
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!disposed && !reduced.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  // The canvas is decorative and never consumes page clicks, touch scrolling
  // or keyboard shortcuts. ResizeObserver follows the framed layout.
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
  observer?.observe(canvas);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', sync);
  function onMotionChange() {
    target.active = false;
    draw();
    sync();
  }
  reduced.addEventListener('change', onMotionChange);
  resize();
  sync();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', move);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', release);
    document.removeEventListener('visibilitychange', sync);
    reduced.removeEventListener('change', onMotionChange);
  };
}
