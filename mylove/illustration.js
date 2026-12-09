// Each ring is painted from the outside in, so the petals overlap at the heart.
const blossoms = [
  {name: 'tulip', rings: [3, 3], length: .91, width: .57, cup: true, colors: ['#7d164e', '#ff206b', '#ffc3a7']},
  {name: 'anh đào', rings: [5, 5], length: .76, width: .58, colors: ['#a43a73', '#ff65ab', '#fff0dd']},
  {name: 'cúc', rings: [20, 16, 12], length: .86, width: .22, colors: ['#aa6e4c', '#ffd05a', '#fffcef']},
  {name: 'dâm bụt', rings: [5, 5], length: .84, width: .65, colors: ['#8e164d', '#ff294b', '#ffab80']},
  {name: 'hướng dương', rings: [18, 15], length: .85, width: .27, colors: ['#af5422', '#ffa000', '#ffe989']},
  {name: 'hồng', rings: [9, 7, 5, 3], length: .82, width: .61, colors: ['#7a144b', '#ee3c7c', '#ffadb5']}
];

// Side view: back petals establish the silhouette; the last petals cup the bud.
function paintRose(ctx) {
  ctx.save();
  ctx.translate(-5, -11);
  ctx.rotate(-.24);
  const petals = [
    ['M-65 -30 C-71 -60 -53 -73 -36 -65 C-18 -85 6 -76 12 -65 C33 -75 53 -61 49 -40 C72 -35 58 3 25 21 C-15 45 -49 10 -65 -30Z', '#ff7382', '#ba124b'],
    ['M-53 -39 C-54 -60 -32 -69 -12 -59 C4 -52 17 -56 26 -61 C19 -35 -8 -14 -37 -12Z', '#ffa18a', '#da2954'],
    ['M-23 -47 C-12 -69 18 -66 31 -52 C42 -42 33 -21 18 -14 C18 -32 4 -44 -23 -47Z', '#ff587a', '#ae1049'],
    ['M-29 -45 C-20 -56 4 -55 15 -44 C20 -37 14 -29 4 -24 C6 -34 -9 -39 -29 -45Z', '#ff9285', '#d21d53'],
    ['M-15 -44 C-3 -49 8 -42 9 -36 C4 -41 -2 -39 -6 -34Z', '#fb526c', '#940e42'],
    ['M-47 -48 C-40 -31 -13 -24 13 -30 C27 -33 36 -42 40 -51 C43 -27 30 -9 7 -2 C-17 7 -43 -14 -47 -48Z', '#ff8280', '#c21752'],
    ['M-75 -37 C-58 -47 -49 -30 -32 -19 C-16 -7 3 -8 19 -14 C15 3 -4 22 -19 26 C-42 20 -60 4 -65 -15 C-68 -26 -69 -32 -75 -37Z', '#ff998d', '#e52d55'],
    ['M-17 17 C-1 -4 25 -4 42 -26 C49 -36 55 -41 67 -39 C62 -27 68 -17 58 -1 C45 19 22 35 0 35 C-11 34 -20 27 -17 17Z', '#fd5678', '#bb104c'],
    ['M-54 -5 C-41 1 -27 20 -3 18 C16 17 28 9 39 4 C34 22 17 39 -2 41 C-24 40 -43 24 -54 -5Z', '#ff8476', '#d5224d']
  ];
  for (const [outline, light, shade] of petals) {
    const path = new Path2D(outline);
    ctx.save();
    ctx.clip(path);
    // A directional wash gives each curved surface a common light source.
    const wash = ctx.createLinearGradient(-33, -49, 23, 36);
    wash.addColorStop(0, light);
    wash.addColorStop(.64, shade);
    wash.addColorStop(1, light);
    ctx.fillStyle = wash;
    ctx.fill(path);
    ctx.strokeStyle = light;
    ctx.lineWidth = 1.5;
    ctx.stroke(path);
    ctx.restore();
  }
  ctx.fillStyle = '#54704a';
  ctx.fill(new Path2D('M-1 45 Q-14 38 -24 28 Q-12 35 -3 35 Q10 34 24 24 Q13 40 -1 45Z'));
  ctx.restore();
}

function paintFlower(canvas, month) {
  const flower = blossoms[month % blossoms.length];
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.setTransform(size / 240, 0, 0, size / 240, 0, 0);
  ctx.clearRect(0, 0, 240, 240);
  ctx.save();
  ctx.translate(120, 102);
  ctx.rotate(-.12);
  ctx.strokeStyle = '#547345';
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
  if (flower.name === 'hồng') {
    paintRose(ctx);
    ctx.restore();
    return;
  }
  for (const [layer, count] of flower.rings.entries()) {
    const length = 106 * flower.length * (.74 ** layer);
    const width = length * flower.width;
    for (let n = 0; n < count; n++) {
      ctx.save();
      const angle = flower.cup ? (n - 1) * .48 + layer * .08 : n * Math.PI * 2 / count + layer * .67;
      ctx.rotate(angle + .065 * Math.sin(n * 12.7 + layer));
      ctx.scale(.95 + .09 * Math.sin(n * 7.3), .97 + .06 * Math.cos(n * 11.2));
      if (flower.cup) ctx.translate(0, 23);
      const petal = ctx.createLinearGradient(-width * .25, 4, width * .4, -length);
      flower.colors.forEach((color, i) => petal.addColorStop([0, .64, 1][i], color));
      ctx.fillStyle = petal;
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-width * .34, -15, -width * 1.22, -length * .86, -width * .25, -length);
      if (flower.name === 'anh đào') {
        ctx.quadraticCurveTo(-width * .11, -length * 1.04, 0, -length * .90);
        ctx.quadraticCurveTo(width * .1, -length * 1.03, width * .2, -length);
      }
      ctx.bezierCurveTo(width * .6, -length * 1.12, width * 1.12, -length * .58, 0, 5);
      ctx.fill();
      ctx.save();
      ctx.clip();
      // Veins fan out from the base and disappear beneath the folded lip.
      ctx.lineWidth = .48;
      for (let vein = -6; vein <= 6; vein++) {
        const spread = vein / 7;
        ctx.strokeStyle = vein % 2 ? '#76264032' : '#fff1d942';
        ctx.beginPath();
        ctx.moveTo(spread * 2, 3);
        ctx.bezierCurveTo(spread * width * .2, -length * .28,
          spread * width * .85, -length * .67, spread * width, -length);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff4dc47';
      ctx.beginPath();
      ctx.moveTo(-width * .65, -length * .85);
      ctx.quadraticCurveTo(-width * .15, -length * 1.16, width * .51, -length * .85);
      ctx.quadraticCurveTo(width * .06, -length * .97, -width * .65, -length * .85);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }
  }
  if (flower.name === 'dâm bụt') {
    ctx.strokeStyle = '#d67160';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(18, -6, 31, -38);
    ctx.stroke();
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = i > 18 ? '#b9374f' : '#ffc24d';
      ctx.beginPath();
      ctx.arc(23 + i * .38 + 3 * Math.cos(i * 2.4), -23 - i * .65, 1.7, 0, 2 * Math.PI);
      ctx.fill();
    }
  } else if (!flower.cup) {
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
    {willow: true, x: .22, y: .31, delay: 0, hues: [35, 43, 18]},
    {willow: false, x: .79, y: .44, delay: .46, hues: [348, 20, 40]}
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
        glimmer: random() * 6, size: .7 + random() * .8, life: .56 + random() * .44, hue: burst.hues[Math.floor(random() * 3)]};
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
      const phase = motion.matches ? (burst.willow ? .65 : .49) : ((now - started) / 3600 + burst.delay) % 1;
      const x = width * burst.x;
      const y = height * burst.y;
      const radius = Math.min(width * .18, height * .37);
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
        ctx.strokeStyle = 'hsla(' + spark.hue + ',85%,40%,' + fade + ')';
        ctx.lineWidth = spark.size * (.55 + fade);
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
