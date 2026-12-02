// The landing artwork shares one chrome palette and Bayer dot grid.
(() => {
  const button = document.querySelector('.globe');
  if (!button) return;
  const canvas = button.querySelector('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const covers = [
    { id: 'globe', label: 'globe rotation', duration: 26000, phase: .6 },
    { id: 'ghost', label: 'ghost animation', duration: 8600, phase: .2 },
    { id: 'heart', label: 'heart rotation', duration: 16000, phase: .18 },
  ];
  const cover = covers.find(option => option.id === document.documentElement.dataset.cover) || covers[0];
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
  const CHROME = ['#fff', '#9a9da3', '#f4f5f7', '#55585e', '#d6d8dc'], STOPS = [0, .3, .5, .72, 1];
  const TURN = Math.PI * 2, STEP = Math.PI / 7;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const relief = document.createElement('canvas');
  const reliefCtx = relief.getContext('2d', { willReadFrequently: true });
  const ghost = new Path2D('M92 186C92 163 103 151 121 137C137 124 148 121 170 117C194 111 202 111 228 117C249 121 263 125 279 138C297 152 308 165 308 186V260C308 272 299 281 287 281C277 281 272 275 267 269C261 262 248 261 241 269C236 276 232 280 225 280C218 280 214 277 209 271C203 263 193 263 186 271C181 277 177 280 171 280C164 280 160 277 155 271C149 261 136 261 129 270C124 277 119 281 112 281C101 281 92 273 92 260Z');

  // Trace the silver Soma app icon's outline and main facets. Mirror the half-mesh
  // across both axes to give the face a back and a beveled side during the turn.
  const heartNodes = [
    [160, 105, 0], [143, 81, 0], [121, 64, 0], [96, 59, 0], [74, 69, 0], [59, 94, 0],
    [56, 122, 0], [69, 152, 0], [99, 188, 0], [130, 221, 0], [160, 248, 0],
    [104, 87, 30], [129, 123, 46], [86, 126, 35], [103, 158, 42], [126, 183, 34],
    [160, 124, 49], [160, 175, 52], [160, 211, 26],
  ];
  const heartTriangles = [
    [0, 1, 11], [1, 2, 11], [2, 3, 11], [3, 4, 11], [4, 5, 11], [5, 6, 13], [5, 13, 11],
    [6, 7, 13], [7, 8, 14], [7, 14, 13], [8, 9, 15], [8, 15, 14], [9, 10, 18], [9, 18, 15],
    [11, 0, 12], [0, 16, 12], [11, 12, 13], [13, 12, 14], [12, 16, 17], [12, 17, 14], [14, 17, 15], [15, 17, 18],
  ];
  const facets = cover.id === 'heart' ? heartTriangles.flatMap((triangle, index) =>
    [-1, 1].flatMap(side => [-1, 1].map(face => {
      const corners = triangle.map(i => {
        const [x, y, z] = heartNodes[i];
        return [(x - 160) * side, y - 154, z * face];
      });
      const [a, b, c] = corners;
      const winding = Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
      return { corners, direction: winding * face, tint: (index % 5 - 2) * 7 };
    })),
  ) : [];
  let points = [], size = 0, cells = 0, cell = 0, radius = 0;
  let phase = cover.phase, last = null, frame = 0, paused = reduce.matches, visible = true;
  const grid = a => Math.abs(((a / STEP % 1 + 1.5) % 1) - .5);

  function dot(x, y) {
    ctx.moveTo(x + radius, y);
    ctx.arc(x, y, radius, 0, TURN);
  }

  function drawGlobe() {
    const c = Math.cos(phase), s = Math.sin(phase);
    for (const p of points) {
      const lon = Math.atan2(p.nx * c - p.z * s, p.nx * s + p.z * c);
      const tone = Math.max(p.shade, grid(lon) < p.lw ? .95 : 0) * p.fade;
      if (tone > p.t) dot(p.x, p.y);
    }
  }

  function drawGhost(ink) {
    const scale = cells / 256, drift = Math.sin(phase);
    ink.save();
    ink.translate(cells / 2 + drift * cells * .034, cells / 2 + Math.cos(phase * 2) * cells * .037);
    ink.rotate(drift * .07);
    ink.scale(scale * (1 + drift * .034), scale * (1 - drift * .028));
    ink.translate(-200, -197);
    const light = ink.createRadialGradient(145, 147, 2, 185, 183, 134);
    light.addColorStop(0, '#fff');
    light.addColorStop(.58, '#d6d6d6');
    light.addColorStop(1, '#929292');
    ink.fillStyle = light;
    ink.fill(ghost);
    const blink = Math.max(0, Math.cos(phase + 2.4)) ** 100;
    const eyeHeight = 11 - 7 * blink;
    ink.globalCompositeOperation = 'destination-out';
    ink.beginPath();
    for (const x of [131, 244]) ink.roundRect(x, 230 - eyeHeight / 2, 24, eyeHeight, eyeHeight / 2);
    ink.fillStyle = '#000';
    ink.fill();
    ink.restore();
  }

  function drawHeart(ink) {
    const yaw = phase, cos = Math.cos(yaw), sin = Math.sin(yaw);
    const pitch = .10 + .11 * Math.sin(yaw), tilt = .10 * Math.sin(yaw * 2);
    const pitchCos = Math.cos(pitch), pitchSin = Math.sin(pitch);
    const tiltCos = Math.cos(tilt), tiltSin = Math.sin(tilt);
    const scale = cells / 235;
    function project([x, y, z]) {
      const across = x * cos + z * sin, depth = z * cos - x * sin;
      const down = y * pitchCos - depth * pitchSin;
      return [across * tiltCos - down * tiltSin, across * tiltSin + down * tiltCos, y * pitchSin + depth * pitchCos];
    }
    const visibleFaces = [];
    for (const { corners, direction, tint } of facets) {
      const [a, b, c] = corners.map(project);
      const x = b.map((v, i) => v - a[i]), y = c.map((v, i) => v - a[i]);
      const nx = (x[1] * y[2] - x[2] * y[1]) * direction;
      const ny = (x[2] * y[0] - x[0] * y[2]) * direction;
      const nz = (x[0] * y[1] - x[1] * y[0]) * direction;
      if (nz <= 0) continue;
      const light = (-.43 * nx - .54 * ny + .72 * nz) / Math.hypot(nx, ny, nz);
      const tone = Math.round(Math.min(251, Math.max(92, 136 + 106 * light + tint)));
      visibleFaces.push({ a, b, c, tone, depth: a[2] + b[2] + c[2] });
    }
    visibleFaces.sort((a, b) => a.depth - b.depth);
    ink.lineJoin = 'round';
    ink.lineWidth = .58;
    for (const { a, b, c, tone } of visibleFaces) {
      ink.beginPath();
      ink.moveTo(cells / 2 + a[0] * scale, cells / 2 + a[1] * scale);
      ink.lineTo(cells / 2 + b[0] * scale, cells / 2 + b[1] * scale);
      ink.lineTo(cells / 2 + c[0] * scale, cells / 2 + c[1] * scale);
      ink.closePath();
      ink.fillStyle = ink.strokeStyle = `rgb(${tone},${tone},${tone})`;
      ink.stroke();
      ink.fill();
    }
  }

  function drawRelief() {
    reliefCtx.clearRect(0, 0, cells, cells);
    if (cover.id === 'ghost') drawGhost(reliefCtx);
    else drawHeart(reliefCtx);
    const rgba = reliefCtx.getImageData(0, 0, cells, cells).data;
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const p = (r * cells + c) * 4;
        const tone = rgba[p] * rgba[p + 3] / 65025;
        if (tone > BAYER[(r & 3) * 4 + (c & 3)]) dot((c + .5) * cell, (r + .5) * cell);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    if (cover.id === 'globe') drawGlobe();
    else drawRelief();
    ctx.fill();
  }

  function resize() {
    size = button.clientWidth;
    if (!size) return;
    const scale = Math.min(devicePixelRatio || 1, 3);
    canvas.width = canvas.height = Math.round(size * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const g = ctx.createLinearGradient(.15 * size, .1 * size, .85 * size, .9 * size);
    CHROME.forEach((col, i) => g.addColorStop(STOPS[i], i === 3 && cover.id !== 'globe' ? '#9a9da3' : col));
    ctx.fillStyle = g;
    cells = Math.max(12, Math.floor(size / 3.2));
    cell = size / cells;
    radius = (cell - Math.max(.6, cell * .18)) / 2;
    if (cover.id !== 'globe') {
      relief.width = relief.height = cells;
      draw();
      return;
    }
    points = [];
    for (let r = 0; r < cells; r++) {
      const ny = ((r + .5) * 2 / cells - 1) * 1.04;
      if (Math.abs(ny) > 1) continue;
      const lat = Math.asin(ny), parallel = grid(lat) < .11, lw = .132 / Math.max(.25, Math.cos(lat)), fade = 1 - (ny + 1) * .275;
      for (let col = 0; col < cells; col++) {
        const nx = ((col + .5) * 2 / cells - 1) * 1.04, q = nx * nx + ny * ny;
        if (q > 1) continue;
        const z = Math.sqrt(1 - q), light = Math.max(0, -.45 * nx - .55 * ny + .7 * z);
        points.push({ x: (col + .5) * cell, y: (r + .5) * cell, nx, z, lw, fade,
          shade: Math.max(light * .55, parallel ? .95 : 0, q > .93 ? .9 : 0), t: BAYER[(r & 3) * 4 + (col & 3)] });
      }
    }
    draw();
  }

  function tick(now) {
    frame = 0;
    last ??= now;
    const elapsed = now - last;
    if (elapsed >= 32) {
      phase = (phase - elapsed * TURN / cover.duration) % TURN;
      last = now;
      draw();
    }
    schedule();
  }
  function schedule() {
    if (!frame && !paused && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function halt() { cancelAnimationFrame(frame); frame = 0; last = null; }
  function setPaused(next) {
    paused = next;
    button.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} ${cover.label}`);
    if (paused) halt();
    else schedule();
  }

  button.addEventListener('click', () => setPaused(!paused));
  reduce.addEventListener('change', event => setPaused(event.matches));
  document.addEventListener('visibilitychange', () => { halt(); schedule(); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; halt(); schedule(); }).observe(button);
  new ResizeObserver(resize).observe(button);
  resize();
  setPaused(paused);
})();
