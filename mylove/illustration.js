function createFireworks(canvas, dialog) {
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bursts = [
    {willow: true, x: .25, y: .39, delay: 0, hues: [338, 16, 44, 303]},
    {willow: false, x: .75, y: .46, delay: .46, hues: [190, 227, 278, 322]}
  ];
  let seed = 7265;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (const burst of bursts) {
    burst.sparks = Array.from({length: 84}, () => {
      const angle = random() * Math.PI * 2;
      const depth = random() * 2 - 1;
      const speed = Math.sqrt(1 - depth * depth) * (.8 + .2 * random());
      return {dx: Math.cos(angle) * speed, dy: Math.sin(angle) * speed,
        glimmer: random() * 6, size: .7 + random() * .8, life: .56 + random() * .44, hue: burst.hues[Math.floor(random() * burst.hues.length)]};
    });
  }
  let frame = 0;
  let width, height, started;
  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    for (const burst of bursts) {
      const gravity = burst.willow ? 1.95 : .58;
      const trail = burst.willow ? .078 : .024;
      const phase = motion.matches ? (burst.willow ? .65 : .49) : ((now - started) / (burst.willow ? 4200 : 3450) + burst.delay) % 1;
      const x = width * burst.x;
      const y = height * burst.y;
      const radius = Math.min(width * .29, height * .61);
      if (phase < .27) {
        const t = phase / .27;
        const rise = u => y + (height - y) * (1 - u) ** 1.5;
        ctx.strokeStyle = '#bf763e';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x - 9 * (1 - t), rise(t));
        ctx.lineTo(x - 9 * (1.06 - t), rise(Math.max(0, t - .06)));
        ctx.stroke();
        continue;
      }
      const age = (phase - .27) / .73;
      for (const spark of burst.sparks) {
        if (age >= spark.life) continue;
        const fade = 1 - age / spark.life;
        const glow = fade * (.83 + .17 * Math.sin(age * 31 + spark.glimmer));
        let tipX, tipY;
        ctx.beginPath();
        for (let j = 0; j <= 3; j++) {
          const t = Math.max(0, age - (3 - j) * trail);
          const travel = 1 - Math.exp(-4 * t);
          const px = x + radius * (spark.dx * travel + .07 * t * t);
          const py = y + radius * (spark.dy * travel + gravity * t * t);
          tipX = px;
          tipY = py;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const tailAge = Math.max(0, age - 3 * trail);
        const reach = 1 - Math.exp(-4 * tailAge);
        const tailX = x + radius * (spark.dx * reach + .07 * tailAge ** 2);
        const tailY = y + radius * (spark.dy * reach + gravity * tailAge ** 2);
        const light = ctx.createLinearGradient(tailX, tailY, tipX, tipY);
        light.addColorStop(0, 'transparent');
        light.addColorStop(.65, 'hsla(' + spark.hue + ',100%,49%,' + fade * .95 + ')');
        light.addColorStop(1, 'hsla(' + spark.hue + ',100%,61%,' + glow + ')');
        ctx.strokeStyle = light;
        ctx.lineWidth = spark.size * (.85 + fade);
        ctx.stroke();
        // Hot cores stay bright while the older material breaks into falling embers.
        ctx.fillStyle = 'rgba(255,244,200,' + glow + ')';
        ctx.beginPath();
        ctx.arc(tipX, tipY, spark.size * (.4 + glow), 0, 2 * Math.PI);
        ctx.fill();
        for (let k = 1; k <= 3; k++) {
          const past = age - k * .031;
          if (past <= 0) break;
          const reach = 1 - Math.exp(-4 * past);
          const ex = x + radius * (spark.dx * reach + .07 * past * past);
          const ey = y + radius * (spark.dy * reach + gravity * past * past + .002 * k * k);
          ctx.fillStyle = 'rgba(194,104,35,' + glow / (k + 1) + ')';
          ctx.fillRect(ex, ey, spark.size, spark.size);
        }
      }
      if (age < .065) {
        ctx.fillStyle = 'rgba(255,218,141,' + (1 - age / .065) + ')';
        ctx.beginPath();
        ctx.arc(x, y, 2 + 50 * age, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (!motion.matches && dialog.open && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (!dialog.open || document.hidden) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    started = performance.now();
    draw(started);
  }
  dialog.addEventListener('close', () => cancelAnimationFrame(frame));
  new ResizeObserver(refresh).observe(canvas);
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  return refresh;
}
