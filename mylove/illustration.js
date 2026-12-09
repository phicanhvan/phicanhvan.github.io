// Each ring is painted from the outside in, so the petals overlap at the heart.
const blossoms = [
  {name: 'tulip', rings: [3, 3], length: .91, width: .57, cup: true, colors: ['#7d164e', '#ed4077', '#ffc3a7']},
  {name: 'anh đào', rings: [5, 5], length: .76, width: .58, colors: ['#a43a73', '#ff91b9', '#fff0dd']},
  {name: 'cúc', rings: [20, 16, 12], length: .86, width: .22, colors: ['#aa6e4c', '#ffe4b2', '#fffcef']},
  {name: 'dâm bụt', rings: [5, 5], length: .84, width: .65, colors: ['#8e164d', '#ff486d', '#ffab80']},
  {name: 'hướng dương', rings: [18, 15], length: .85, width: .27, colors: ['#af5422', '#ffb62d', '#ffe989']},
  {name: 'hồng', rings: [9, 7, 5, 3], length: .82, width: .61, colors: ['#7a144b', '#ee3c7c', '#ffadb5']}
];

function paintFlower(canvas, month) {
  const flower = blossoms[month % blossoms.length];
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.setTransform(size / 240, 0, 0, size / 240, 0, 0);
  ctx.clearRect(0, 0, 240, 240);
  ctx.save();
  ctx.translate(120, 102);
  ctx.rotate(-.12);
  ctx.strokeStyle = '#9ac98c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.bezierCurveTo(-8, 41, 19, 86, 6, 126);
  ctx.stroke();
  for (const [x, y, angle] of [[9, 97, -1.1], [9, 82, .98]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const leaf = ctx.createLinearGradient(-15, -50, 14, 0);
    leaf.addColorStop(0, '#c3eb9e');
    leaf.addColorStop(.48, '#52ab8d');
    leaf.addColorStop(1, '#225759');
    ctx.fillStyle = leaf;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-21, -21, 0, -56);
    ctx.quadraticCurveTo(18, -27, 0, 0);
    ctx.fill();
    ctx.strokeStyle = '#e8f4b58c';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(-3, -20, 0, -51);
    ctx.stroke();
    ctx.restore();
  }
  for (const [layer, count] of flower.rings.entries()) {
    const length = 106 * flower.length * (.74 ** layer);
    const width = length * flower.width;
    for (let n = 0; n < count; n++) {
      ctx.save();
      const angle = flower.cup ? (n - 1) * .48 + layer * .08 : n * Math.PI * 2 / count + layer * .67;
      ctx.rotate(angle);
      if (flower.cup) ctx.translate(0, 23);
      const petal = ctx.createLinearGradient(-width * .25, 4, width * .4, -length);
      flower.colors.forEach((color, i) => petal.addColorStop([0, .64, 1][i], color));
      ctx.fillStyle = petal;
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-width * .34, -15, -width * 1.22, -length * .86, -width * .25, -length);
      ctx.bezierCurveTo(width * .6, -length * 1.12, width * 1.12, -length * .58, 0, 5);
      ctx.fill();
      ctx.strokeStyle = '#ffedcd6e';
      ctx.lineWidth = .85;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.quadraticCurveTo(width * .22, -length * .44, -width * .14, -length * .84);
      ctx.strokeStyle = '#fff0d93b';
      ctx.stroke();
      ctx.restore();
    }
  }
  if (!flower.cup) {
    const radius = flower.name === 'hướng dương' ? 22 : 10;
    for (let i = 0; i < 100; i++) {
      const angle = i * 2.39996;
      const r = radius * Math.sqrt(i / 100);
      ctx.fillStyle = i % 3 === 0 ? '#ffdc89' : '#a76833';
      ctx.beginPath();
      ctx.arc(Math.cos(angle) * r, Math.sin(angle) * r, 1.65, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function createFireworks(canvas, dialog) {
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bursts = [
    {x: .22, y: .42, delay: .17, hues: [18, 40, 332]},
    {x: .79, y: .40, delay: .65, hues: [182, 265, 310]},
    {x: .55, y: .26, delay: .92, hues: [45, 346, 283], small: true}
  ];
  const sparks = Array.from({length: 76}, (_, i) => ({
    angle: i * 2.39996,
    speed: .48 + .52 * Math.sqrt((i * 43 % 79) / 79),
    tint: i % 3
  }));
  let frame = 0;
  let width, height, started;
  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    for (const burst of bursts) {
      const phase = motion.matches ? .42 : ((now - started) / 3200 + burst.delay) % 1;
      const radius = Math.min(width * .38, height * .8) * (burst.small ? .52 : 1);
      const reach = t => 1 - (1 - t) ** 2.8;
      const tip = reach(phase) * radius;
      const tail = reach(Math.max(0, phase - .115)) * radius;
      const fall = phase * phase * radius * .53;
      ctx.globalAlpha = Math.min(1, phase * 14, (1 - phase) * 2);
      for (const spark of sparks) {
        const dx = Math.cos(spark.angle) * spark.speed;
        const dy = Math.sin(spark.angle) * spark.speed * Math.min(1, height * .54 / radius);
        const x = burst.x * width, y = burst.y * height;
        const endX = x + dx * tip, endY = y + dy * tip + fall;
        const hue = burst.hues[spark.tint];
        ctx.beginPath();
        ctx.moveTo(x + dx * tail, y + dy * tail + fall * .8);
        ctx.quadraticCurveTo(x + dx * (tip + tail) / 2, y + dy * (tip + tail) / 2 + fall * .82, endX, endY);
        ctx.strokeStyle = 'hsla(' + hue + ',100%,70%,.83)';
        ctx.lineWidth = spark.tint === 0 ? 1.7 : 1;
        ctx.stroke();
        ctx.fillStyle = 'hsl(' + hue + ',100%,87%)';
        ctx.beginPath();
        ctx.arc(endX, endY, .75 + spark.speed, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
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
